// AETHER DUEL — arenas.js (distinct arenas: geometry, layout, props, light,
// particles and sound-kind per arena — NOT palette swaps of one deck)
//
//   const arena = AD.buildArena('sunset', THREE);
//   scene.add(arena.group);
//   scene.fog = new THREE.Fog(arena.fog.color, arena.fog.near, arena.fog.far);
//   // per frame: arena.update(tSeconds)
//   // unit placement: arena.lanes[l].slots.player[s] / .slots.opponent[s]
//   // crystal HP label + glow: arena.setCrystalHP(lane, 'player'|'opponent', hp, maxHp)
//   // teardown: arena.dispose()  (removes group from parent, frees GPU resources)
//
// Readability contract (identical in EVERY arena, never themed away):
//   lanes x = -4.9 (API) / 0 (ES) / +4.9 (BADAI), lane colours fixed
//   opponent slots z = -3.1, -1.05 ; player slots z = +1.35, +3.55
//   opponent crystals z = -6.55 (large) ; player crystals z = +6.15 (small)
//   floor top y = 0.13, lane strip top y = 0.27
//   floor props only at |x| >= 7.4 (lane strips end at |x| = 6.85), behind
//   z <= -8.6, or as backdrop z <= -13 — nothing blocks lanes/slots/crystals.
//   Every pillar/prop stands on a plinth sunk INTO the floor with a baked
//   radial contact-shadow (AO) disc, so nothing reads as floating.
//
// Arena ids: sunset, olympus, sea, underworld, volcano (core five) plus the
// Phase-1 mythology arenas norse, egyptian, japanese, hindu, chinese,
// aztec-maya, celtic, mesopotamian, slavic, polynesian. Aliases asgard/nil/
// sakura (mythology-arenas.js) resolve to norse/egyptian/japanese. Each id
// has its own deck silhouette, floor pattern, pillar form, prop set,
// backdrop, lighting rig values and particle behaviour; audio.js
// startAmbience(id) mirrors the same ids with a distinct soundscape.
(function () {
'use strict';

var LANES = [
  { id: 'api',   name: 'API',   x: -4.9, col: 0xff6a26, css: '#ff8a3c' },
  { id: 'es',    name: 'ES',    x: 0,    col: 0x3ec6e0, css: '#6fe3ff' },
  { id: 'badai', name: 'BADAI', x: 4.9,  col: 0x9fb4cc, css: '#c3d2e4' }
];
var FLOOR_Y = 0.13, STRIP_Y = 0.27;
var SLOT_Z = { opponent: [-3.1, -1.05], player: [1.35, 3.55] };
var CRYSTAL_Z = { opponent: -6.55, player: 6.15 };
var ALIASES = {
  asgard: 'norse', nil: 'egyptian', sakura: 'japanese',
  aztec: 'aztec-maya', maya: 'aztec-maya', aztecmaya: 'aztec-maya',
  egypt: 'egyptian', japan: 'japanese', china: 'chinese', india: 'hindu'
};

// ---------------------------------------------------------------- palettes
// Field shape stays compatible with mythology-arenas.js palette objects;
// deck/floor/pillar/particles/glyphs drive the distinct construction.
function pal(o) { return o; }
var ARENAS = {
  sunset: pal({
    id: 'sunset', name: 'Batu Melayang Senja', unlock: 'Arena awal',
    deck: 'broken-ring', floor: 'blocks', pillar: 'fluted', floating: true,
    particles: { mode: 'drift', color: 0xffd9a8, size: 0.13, count: 170 },
    glyphs: '✦☀☾✧◆✦☀☾✧◆✦☀☾✧◆✦☀☾✧◆✦☀☾✧',
    sky: { low: [0.26, 0.15, 0.10], mid: [0.66, 0.34, 0.22], top: [1.0, 0.62, 0.32],
           sunDir: [-0.55, 0.20, -0.81], sunCol: [1.0, 0.62, 0.32] },
    fog: { color: 0x6b4232, near: 48, far: 135 },
    hemi: [0xffc9a3, 0x3a281c, 1.05], sun: [0xff9a4e, 3.1, -26, 15, -30], fill: [0x9db8ff, 0.55],
    stone: { h: 28, s: 10, l: 40 }, marble: '#5c4a3e', rock: { h: 26, s: 11, l: 31 },
    trim: 0xc9973f, trimEmissive: 0x4a2c05, rune: '255,205,120',
    heart: 0xffb45e, heartEmissive: 0xd97a1e, flame: 0xff6a1a, flameLight: 0xff8a3c,
    clouds: 0xf0c8c0, cloudOpacity: 0.5, cloudCount: 46, pillarH: 1.0
  }),
  olympus: pal({
    id: 'olympus', name: 'Kuil Langit Olympus', unlock: 'Menang melawan kubu Olympus',
    deck: 'terrace', floor: 'marble', pillar: 'marble', floating: true,
    particles: { mode: 'drift', color: 0xfff0c8, size: 0.11, count: 130 },
    glyphs: 'ΩαβγδεζηθικλμνξπρστυφχψωΩα',
    sky: { low: [0.52, 0.60, 0.82], mid: [0.78, 0.85, 0.98], top: [1.0, 0.92, 0.76],
           sunDir: [-0.45, 0.42, -0.79], sunCol: [1.0, 0.88, 0.62] },
    fog: { color: 0xa8c4e8, near: 52, far: 145 },
    hemi: [0xfff2d9, 0x5a6a9a, 1.15], sun: [0xffe8b8, 3.2, -20, 26, -24], fill: [0xbcd4ff, 0.6],
    stone: { h: 42, s: 15, l: 50 }, marble: '#8a90a8', rock: { h: 36, s: 14, l: 44 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,224,150',
    heart: 0xffd98a, heartEmissive: 0xd99a2e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xffffff, cloudOpacity: 0.7, cloudCount: 58, pillarH: 1.18
  }),
  sea: pal({
    id: 'sea', name: 'Laut Dalam', unlock: 'Menang melawan kubu Laut',
    deck: 'round', floor: 'sand', pillar: 'ruin', floating: false,
    particles: { mode: 'rise', color: 0xbfeaff, size: 0.2, count: 240 },
    glyphs: '≈∿≈∿≈∿≈∿≈∿≈∿≈∿≈∿≈∿≈∿≈∿≈∿≈∿',
    sky: { low: [0.02, 0.10, 0.20], mid: [0.05, 0.28, 0.42], top: [0.35, 0.70, 0.85],
           sunDir: [-0.30, 0.75, -0.59], sunCol: [0.55, 0.85, 0.95] },
    fog: { color: 0x0a3550, near: 34, far: 112 },
    hemi: [0x9fd8e8, 0x0a2438, 0.95], sun: [0xbfeaff, 2.5, -14, 30, -18], fill: [0x3d8bb8, 0.5],
    stone: { h: 192, s: 12, l: 38 }, marble: '#2c4a58', rock: { h: 198, s: 22, l: 26 },
    trim: 0x9a7a3f, trimEmissive: 0x2e2005, rune: '140,230,255',
    heart: 0x54d8ff, heartEmissive: 0x1a8fd8, flame: 0x3fd8c8, flameLight: 0x3fd8c8,
    clouds: 0x9fd8e8, cloudOpacity: 0.22, cloudCount: 16, pillarH: 0.94
  }),
  underworld: pal({
    id: 'underworld', name: 'Dunia Bawah Styx', unlock: 'Menang melawan kubu Dunia Bawah',
    deck: 'octagon', floor: 'basalt', pillar: 'gate', floating: false, stars: true,
    particles: { mode: 'swirl', color: 0x8affc0, size: 0.17, count: 210 },
    glyphs: '☠✦☾✧☠✦☾✧☠✦☾✧☠✦☾✧☠✦☾✧☠✦☾✧',
    sky: { low: [0.03, 0.05, 0.05], mid: [0.08, 0.14, 0.12], top: [0.20, 0.34, 0.26],
           sunDir: [0.5, 0.55, -0.67], sunCol: [0.55, 0.75, 0.62] },
    fog: { color: 0x0c1410, near: 30, far: 104 },
    hemi: [0x8ab89a, 0x0a0f0a, 0.8], sun: [0xaac8b8, 1.7, 18, 24, -26], fill: [0x4a6a58, 0.45],
    stone: { h: 140, s: 9, l: 30 }, marble: '#26302c', rock: { h: 150, s: 12, l: 22 },
    trim: 0x8a743f, trimEmissive: 0x2a1e05, rune: '150,255,190',
    heart: 0x6fe8a8, heartEmissive: 0x1fa85e, flame: 0x4fe88a, flameLight: 0x4fe88a,
    clouds: 0x5a7a66, cloudOpacity: 0.38, cloudCount: 26, pillarH: 1.05
  }),
  volcano: pal({
    id: 'volcano', name: 'Vulkanik Obsidian', unlock: 'Menang melawan boss fusion Kael',
    deck: 'crater', floor: 'basalt', pillar: 'obsidian', floating: false,
    particles: { mode: 'ember', color: 0xffa63c, size: 0.16, count: 240 },
    glyphs: '▲◆▲◆▲◆▲◆▲◆▲◆▲◆▲◆▲◆▲◆▲◆▲◆',
    sky: { low: [0.10, 0.05, 0.08], mid: [0.38, 0.16, 0.18], top: [1.0, 0.45, 0.16],
           sunDir: [-0.6, 0.16, -0.78], sunCol: [1.0, 0.45, 0.18] },
    fog: { color: 0x3a1c20, near: 40, far: 124 },
    hemi: [0xffb088, 0x2a0e0c, 0.9], sun: [0xff7a3c, 2.8, -26, 14, -28], fill: [0x8a5a6a, 0.45],
    stone: { h: 14, s: 9, l: 28 }, marble: '#2e2226', rock: { h: 10, s: 16, l: 20 },
    trim: 0xb87a2e, trimEmissive: 0x4a1e02, rune: '255,150,80',
    heart: 0xff7a2e, heartEmissive: 0xd84a08, flame: 0xff5a0e, flameLight: 0xff6a1e,
    clouds: 0x8a5a52, cloudOpacity: 0.5, cloudCount: 30, pillarH: 1.0
  }),
  norse: pal({
    id: 'norse', name: 'Asgard Bifrost', unlock: 'Menang melawan kubu Norse',
    deck: 'round', floor: 'blocks', pillar: 'wood', floating: true, stars: true,
    particles: { mode: 'fall', color: 0xffffff, size: 0.14, count: 220 },
    glyphs: 'ᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟᚦᚢᚱ',
    sky: { low: [0.10, 0.16, 0.34], mid: [0.30, 0.46, 0.72], top: [0.75, 0.88, 1.0],
           sunDir: [0.4, 0.5, -0.76], sunCol: [0.8, 0.9, 1.0] },
    fog: { color: 0x46648c, near: 44, far: 130 },
    hemi: [0xd8ecff, 0x2a3648, 1.0], sun: [0xe8f4ff, 2.9, 18, 26, -26], fill: [0x8ab8e8, 0.5],
    stone: { h: 210, s: 10, l: 42 }, marble: '#5a6a7e', rock: { h: 210, s: 14, l: 30 },
    trim: 0xb8c8d8, trimEmissive: 0x1c2c3c, rune: '170,220,255',
    heart: 0x7ad8ff, heartEmissive: 0x2e8fd8, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xe8f2ff, cloudOpacity: 0.55, cloudCount: 40, pillarH: 1.05
  }),
  egyptian: pal({
    id: 'egyptian', name: 'Tepi Nil', unlock: 'Menang melawan kubu Mesir',
    deck: 'square', floor: 'sand', pillar: 'sandstone', floating: false,
    particles: { mode: 'drift', color: 0xffe0a8, size: 0.12, count: 150 },
    glyphs: '☀☥◆☀☥◆☀☥◆☀☥◆☀☥◆☀☥◆☀☥◆☀☥◆',
    sky: { low: [0.55, 0.38, 0.22], mid: [0.92, 0.68, 0.38], top: [0.55, 0.78, 0.98],
           sunDir: [0.55, 0.62, -0.56], sunCol: [1.0, 0.85, 0.55] },
    fog: { color: 0xd8a868, near: 50, far: 140 },
    hemi: [0xfff0d0, 0x6a4a28, 1.1], sun: [0xffe0a8, 3.3, 24, 30, -22], fill: [0xffd9a8, 0.5],
    stone: { h: 38, s: 32, l: 52 }, marble: '#a8845a', rock: { h: 34, s: 30, l: 40 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,214,120',
    heart: 0xffc84e, heartEmissive: 0xd88a08, flame: 0xff8a2e, flameLight: 0xffa63c,
    clouds: 0xffe8c8, cloudOpacity: 0.32, cloudCount: 18, pillarH: 1.1
  }),
  japanese: pal({
    id: 'japanese', name: 'Gerbang Sakura', unlock: 'Menang melawan kubu Jepang',
    deck: 'round', floor: 'gravel', pillar: 'redwood', floating: false,
    particles: { mode: 'fall', color: 0xffc8dc, size: 0.16, count: 200 },
    glyphs: '✿❀✿❀✿❀✿❀✿❀✿❀✿❀✿❀✿❀✿❀✿❀✿❀',
    sky: { low: [0.42, 0.34, 0.52], mid: [0.85, 0.62, 0.66], top: [0.62, 0.80, 0.98],
           sunDir: [-0.5, 0.38, -0.78], sunCol: [1.0, 0.78, 0.72] },
    fog: { color: 0xb898b0, near: 46, far: 132 },
    hemi: [0xffe8ee, 0x3c3048, 1.05], sun: [0xffd9c8, 3.0, -22, 24, -26], fill: [0xb8c8ff, 0.5],
    stone: { h: 260, s: 8, l: 44 }, marble: '#6a6078', rock: { h: 250, s: 10, l: 32 },
    trim: 0xc23a2e, trimEmissive: 0x4a0e08, rune: '255,190,205',
    heart: 0xff9ec4, heartEmissive: 0xd84a7e, flame: 0xffb45e, flameLight: 0xffc87a,
    clouds: 0xffe0e8, cloudOpacity: 0.45, cloudCount: 34, pillarH: 1.0
  }),
  hindu: pal({
    id: 'hindu', name: 'Kuil Sungai Suci', unlock: 'Menang melawan kubu Hindu',
    deck: 'octagon', floor: 'marble', pillar: 'carved', floating: false,
    particles: { mode: 'drift', color: 0xffd98a, size: 0.12, count: 150 },
    glyphs: '✦☀✿✦☀✿✦☀✿✦☀✿✦☀✿✦☀✿✦☀✿✦☀',
    sky: { low: [0.36, 0.22, 0.30], mid: [0.88, 0.52, 0.30], top: [0.98, 0.80, 0.48],
           sunDir: [0.3, 0.34, -0.89], sunCol: [1.0, 0.72, 0.38] },
    fog: { color: 0x9a5c48, near: 46, far: 132 },
    hemi: [0xffe0b8, 0x40302a, 1.05], sun: [0xffc87a, 3.1, 14, 22, -30], fill: [0x9ac8b8, 0.45],
    stone: { h: 30, s: 22, l: 46 }, marble: '#8a6a58', rock: { h: 28, s: 20, l: 34 },
    trim: 0xd98a2e, trimEmissive: 0x5a2e05, rune: '255,205,130',
    heart: 0xffb45e, heartEmissive: 0xd86a08, flame: 0xff8a2e, flameLight: 0xffa63c,
    clouds: 0xffd9b8, cloudOpacity: 0.42, cloudCount: 30, pillarH: 1.08
  }),
  chinese: pal({
    id: 'chinese', name: 'Puncak Awan Giok', unlock: 'Menang melawan kubu Tiongkok',
    deck: 'round', floor: 'marble', pillar: 'redwood', floating: true,
    particles: { mode: 'drift', color: 0xd8ffe8, size: 0.12, count: 140 },
    glyphs: '☁✦☁✦☁✦☁✦☁✦☁✦☁✦☁✦☁✦☁✦☁✦☁✦',
    sky: { low: [0.24, 0.42, 0.46], mid: [0.62, 0.84, 0.80], top: [0.92, 0.98, 0.92],
           sunDir: [-0.4, 0.55, -0.73], sunCol: [1.0, 0.95, 0.78] },
    fog: { color: 0x8ab8a8, near: 44, far: 130 },
    hemi: [0xe8fff2, 0x2c4438, 1.05], sun: [0xfff2d0, 3.0, -18, 28, -24], fill: [0xa8e0c8, 0.5],
    stone: { h: 160, s: 10, l: 44 }, marble: '#5e7a6e', rock: { h: 160, s: 14, l: 30 },
    trim: 0xc23a2e, trimEmissive: 0x4a0e08, rune: '190,255,215',
    heart: 0x6fe8b8, heartEmissive: 0x1fa85e, flame: 0xff6a3c, flameLight: 0xff8a5e,
    clouds: 0xffffff, cloudOpacity: 0.6, cloudCount: 52, pillarH: 1.05
  }),
  'aztec-maya': pal({
    id: 'aztec-maya', name: 'Piramida Kalender', unlock: 'Menang melawan kubu Aztec-Maya',
    deck: 'stepped-square', floor: 'blocks', pillar: 'sandstone', floating: false,
    particles: { mode: 'drift', color: 0xc8ffb8, size: 0.12, count: 150 },
    glyphs: '☀◆☾◆☀◆☾◆☀◆☾◆☀◆☾◆☀◆☾◆☀◆☾◆',
    sky: { low: [0.16, 0.30, 0.24], mid: [0.72, 0.55, 0.30], top: [0.98, 0.72, 0.38],
           sunDir: [0.5, 0.42, -0.76], sunCol: [1.0, 0.78, 0.42] },
    fog: { color: 0x6a7a52, near: 44, far: 128 },
    hemi: [0xffe8b8, 0x2c3c28, 1.05], sun: [0xffd98a, 3.1, 22, 26, -26], fill: [0x8ac88a, 0.45],
    stone: { h: 44, s: 16, l: 44 }, marble: '#7a7258', rock: { h: 90, s: 14, l: 30 },
    trim: 0x2e9a7a, trimEmissive: 0x083c2a, rune: '170,255,200',
    heart: 0x3fd8a8, heartEmissive: 0x0e8a5e, flame: 0xff8a2e, flameLight: 0xffa63c,
    clouds: 0xe8f0d0, cloudOpacity: 0.4, cloudCount: 28, pillarH: 1.0
  }),
  celtic: pal({
    id: 'celtic', name: 'Lingkaran Batu Kabut', unlock: 'Menang melawan kubu Celtic',
    deck: 'round', floor: 'grass', pillar: 'standing', floating: false, stars: true,
    particles: { mode: 'drift', color: 0xd8ffe8, size: 0.13, count: 180 },
    glyphs: '☘✦☾✦☘✦☾✦☘✦☾✦☘✦☾✦☘✦☾✦☘✦☾✦',
    sky: { low: [0.14, 0.26, 0.26], mid: [0.42, 0.62, 0.58], top: [0.78, 0.90, 0.84],
           sunDir: [-0.35, 0.45, -0.82], sunCol: [0.9, 1.0, 0.9] },
    fog: { color: 0x5c7a6e, near: 36, far: 116 },
    hemi: [0xd8f0e0, 0x24382c, 0.95], sun: [0xe8ffd8, 2.6, -16, 26, -28], fill: [0x8ab8a0, 0.5],
    stone: { h: 130, s: 8, l: 40 }, marble: '#54665a', rock: { h: 130, s: 12, l: 28 },
    trim: 0x8ab86a, trimEmissive: 0x243c14, rune: '190,255,200',
    heart: 0x8affb8, heartEmissive: 0x2ea85e, flame: 0xffb45e, flameLight: 0xffc87a,
    clouds: 0xd8e8dc, cloudOpacity: 0.55, cloudCount: 44, pillarH: 0.95
  }),
  mesopotamian: pal({
    id: 'mesopotamian', name: 'Ziggurat Lapis', unlock: 'Menang melawan kubu Mesopotamia',
    deck: 'square', floor: 'brick', pillar: 'sandstone', floating: false,
    particles: { mode: 'drift', color: 0xffe0b8, size: 0.12, count: 140 },
    glyphs: '✦☀✦☀✦☀✦☀✦☀✦☀✦☀✦☀✦☀✦☀✦☀✦☀',
    sky: { low: [0.30, 0.24, 0.42], mid: [0.78, 0.55, 0.42], top: [0.98, 0.80, 0.55],
           sunDir: [0.45, 0.5, -0.74], sunCol: [1.0, 0.82, 0.55] },
    fog: { color: 0xa8785c, near: 48, far: 134 },
    hemi: [0xffe8c8, 0x40344a, 1.05], sun: [0xffd9a8, 3.1, 20, 28, -26], fill: [0x8a9ad8, 0.45],
    stone: { h: 32, s: 26, l: 46 }, marble: '#8a6a52', rock: { h: 30, s: 22, l: 34 },
    trim: 0x2e4a9a, trimEmissive: 0x0a1c4a, rune: '170,200,255',
    heart: 0x5e8aff, heartEmissive: 0x2e4ad8, flame: 0xff8a2e, flameLight: 0xffa63c,
    clouds: 0xffe0c8, cloudOpacity: 0.36, cloudCount: 24, pillarH: 1.05
  }),
  slavic: pal({
    id: 'slavic', name: 'Hutan Pinus Beku', unlock: 'Menang melawan kubu Slavia',
    deck: 'round', floor: 'ice', pillar: 'wood', floating: false, stars: true,
    particles: { mode: 'fall', color: 0xffffff, size: 0.15, count: 230 },
    glyphs: '❄✦❄✦❄✦❄✦❄✦❄✦❄✦❄✦❄✦❄✦❄✦❄✦',
    sky: { low: [0.16, 0.22, 0.40], mid: [0.48, 0.62, 0.84], top: [0.88, 0.94, 1.0],
           sunDir: [-0.45, 0.4, -0.8], sunCol: [0.95, 0.95, 1.0] },
    fog: { color: 0x7a94b8, near: 40, far: 122 },
    hemi: [0xe8f2ff, 0x2c3648, 1.0], sun: [0xf0f6ff, 2.8, -20, 24, -28], fill: [0xa8c4e8, 0.5],
    stone: { h: 215, s: 10, l: 46 }, marble: '#6a7c94', rock: { h: 215, s: 12, l: 32 },
    trim: 0xc23a2e, trimEmissive: 0x4a0e08, rune: '200,230,255',
    heart: 0xffb45e, heartEmissive: 0xd86a08, flame: 0xff8a2e, flameLight: 0xffa63c,
    clouds: 0xeef4ff, cloudOpacity: 0.5, cloudCount: 36, pillarH: 1.0
  }),
  polynesian: pal({
    id: 'polynesian', name: 'Laguna Bintang', unlock: 'Menang melawan kubu Polinesia',
    deck: 'lagoon', floor: 'sand', pillar: 'carved', floating: false,
    particles: { mode: 'drift', color: 0xfff0c8, size: 0.12, count: 150 },
    glyphs: '✦≈✦≈✦≈✦≈✦≈✦≈✦≈✦≈✦≈✦≈✦≈✦≈✦≈',
    sky: { low: [0.10, 0.34, 0.48], mid: [0.42, 0.78, 0.86], top: [0.98, 0.86, 0.62],
           sunDir: [0.5, 0.36, -0.79], sunCol: [1.0, 0.85, 0.55] },
    fog: { color: 0x6ab8c4, near: 48, far: 138 },
    hemi: [0xe8fbff, 0x1c443c, 1.1], sun: [0xfff0c8, 3.2, 24, 24, -28], fill: [0x8ae0d8, 0.55],
    stone: { h: 170, s: 12, l: 42 }, marble: '#7a8a7e', rock: { h: 170, s: 16, l: 28 },
    trim: 0xd98a4e, trimEmissive: 0x4a2a08, rune: '190,255,240',
    heart: 0x3fe8d8, heartEmissive: 0x0e9a8a, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xffffff, cloudOpacity: 0.5, cloudCount: 40, pillarH: 0.95
  })
};
var ARENA_IDS = Object.keys(ARENAS);
var ARENA_LIST = ARENA_IDS.map(function (id) {
  var a = ARENAS[id];
  return { id: a.id, name: a.name, unlock: a.unlock };
});

function makeRng(seed) {
  var s = seed >>> 0 || 1;
  return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
}
function hashId(id) {
  var h = 11;
  for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 2147483647;
  return h;
}
function resolveArenaId(name) {
  var id = String(name || 'sunset').toLowerCase();
  return ALIASES[id] || id;
}

function buildArena(name, THREE) {
  var canon = resolveArenaId(name);
  // Own palettes win over externally-merged ones (mythology-arenas.js) so the
  // distinct construction below always runs; unknown ids fall back to sunset.
  var P = ARENAS[canon] || ARENAS[name] || ARENAS.sunset;
  if (!P.deck) P = Object.assign({}, ARENAS.sunset, P, { id: P.id || canon });
  var rnd = makeRng(hashId(P.id));
  var group = new THREE.Group();
  group.name = 'arena-' + P.id;
  var anim = {
    halos: [], flames: [], crystals: [], heart: null,
    bob: [], sway: [], spin: [], drift: [], flicker: [],
    particles: null, flow: null, caustics: [], whale: null, fish: null
  };

  // ------------------------------------------------------------ textures
  function cnv(w, h, fn) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    fn(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
    return t;
  }
  function speckle(g, w, h, n, cols, aMax, sMax) {
    for (var i = 0; i < n; i++) {
      g.fillStyle = cols[(rnd() * cols.length) | 0];
      g.globalAlpha = rnd() * aMax;
      var s = 1 + rnd() * sMax; g.fillRect(rnd() * w, rnd() * h, s, s);
    }
    g.globalAlpha = 1;
  }
  function hsl(c, dl) {
    return 'hsl(' + c.h + ',' + c.s + '%,' + Math.max(4, c.l + (dl || 0)) + '%)';
  }
  // Floor pattern per arena family — surface construction, not just tint.
  var floorTex = cnv(1024, 1024, function (g, w, h) {
    var st = P.stone, pat = P.floor, r, x, i;
    g.fillStyle = hsl(st, -8); g.fillRect(0, 0, w, h);
    if (pat === 'blocks' || pat === 'brick' || pat === 'sandstone') {
      var rows = pat === 'brick' ? 12 : 6, bw = pat === 'brick' ? 86 : 128;
      for (r = 0; r < rows; r++) {
        var y = r * h / rows, off = (r % 2) * bw / 2;
        for (x = -1; x < w / bw + 1; x++) {
          var bx = x * bw + off;
          g.fillStyle = 'hsl(' + (st.h + rnd() * 16 - 8) + ',' + (st.s + rnd() * 7) + '%,' +
            (st.l - 5 + rnd() * 13) + '%)';
          g.fillRect(bx + 3, y + 3, bw - 6, h / rows - 6);
          g.fillStyle = 'rgba(255,240,220,.10)'; g.fillRect(bx + 3, y + 3, bw - 6, 5);
          g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(bx + 3, y + h / rows - 8, bw - 6, 5);
        }
      }
    } else if (pat === 'marble') {
      g.fillStyle = P.marble; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 4;
      for (i = 0; i <= 4; i++) {
        g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.stroke();
        g.beginPath(); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke();
      }
      for (i = 0; i < 90; i++) {
        g.strokeStyle = 'rgba(235,230,245,' + (0.06 + rnd() * 0.16) + ')';
        g.lineWidth = 0.8 + rnd() * 2.4; g.beginPath();
        var vx = rnd() * w, vy = 0; g.moveTo(vx, vy);
        while (vy < h) { vy += 26 + rnd() * 40; vx += rnd() * 44 - 22; g.lineTo(vx, vy); }
        g.stroke();
      }
    } else if (pat === 'sand' || pat === 'gravel') {
      g.fillStyle = hsl(st, 6); g.fillRect(0, 0, w, h);
      for (i = 0; i < 46; i++) { // wind ripples / raked gravel arcs
        g.strokeStyle = 'rgba(0,0,0,' + (0.08 + rnd() * 0.12) + ')';
        g.lineWidth = 2 + rnd() * 3; g.beginPath();
        if (pat === 'gravel') g.arc(w / 2, h / 2, 18 + i * 8, 0, 7);
        else { var ry = rnd() * h; g.moveTo(0, ry);
          g.bezierCurveTo(w * 0.3, ry - 22, w * 0.7, ry + 22, w, ry - 8); }
        g.stroke();
      }
      speckle(g, w, h, 9000, ['#00000022', '#ffffff33', hsl(st, -14), hsl(st, 16)], 0.5, 2.4);
    } else if (pat === 'basalt') {
      for (i = 0; i < 150; i++) { // polygonal basalt plates
        var px = rnd() * w, py = rnd() * h, pr = 22 + rnd() * 46;
        g.fillStyle = 'hsl(' + (st.h + rnd() * 14 - 7) + ',' + st.s + '%,' +
          (st.l - 6 + rnd() * 14) + '%)';
        g.beginPath();
        for (var k = 0; k < 6; k++) {
          var a = k / 6 * Math.PI * 2 + rnd() * 0.3;
          var lx = px + Math.cos(a) * pr, ly = py + Math.sin(a) * pr;
          if (k === 0) g.moveTo(lx, ly); else g.lineTo(lx, ly);
        }
        g.closePath(); g.fill();
        g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2; g.stroke();
      }
    } else if (pat === 'grass') {
      g.fillStyle = 'hsl(120,26%,26%)'; g.fillRect(0, 0, w, h);
      speckle(g, w, h, 11000, ['#2e5c34', '#4a8a4a', '#6ab86a', '#1e4024'], 0.7, 3);
      g.strokeStyle = 'rgba(220,230,200,.35)'; g.lineWidth = 3; // worn stone path ring
      g.beginPath(); g.arc(w / 2, h / 2, 190, 0, 7); g.stroke();
    } else if (pat === 'ice') {
      g.fillStyle = 'hsl(205,38%,72%)'; g.fillRect(0, 0, w, h);
      for (i = 0; i < 60; i++) {
        g.strokeStyle = 'rgba(255,255,255,' + (0.25 + rnd() * 0.4) + ')';
        g.lineWidth = 1 + rnd() * 2; g.beginPath();
        var ix = rnd() * w, iy = rnd() * h; g.moveTo(ix, iy);
        for (var j = 0; j < 4; j++) { ix += rnd() * 90 - 45; iy += rnd() * 60 - 30; g.lineTo(ix, iy); }
        g.stroke();
      }
      speckle(g, w, h, 3500, ['#ffffff', '#b8d8f0', '#8ab8dc'], 0.5, 3);
    }
    speckle(g, w, h, 3200, ['#1c141c', '#9a8a90', '#d8bca0'], 0.22, 3);
    g.strokeStyle = 'rgba(10,6,12,.5)'; g.lineWidth = 1.4; // weathering cracks
    for (i = 0; i < 18; i++) {
      g.beginPath(); var cx = rnd() * w, cy = rnd() * h; g.moveTo(cx, cy);
      for (var m = 0; m < 5; m++) { cx += rnd() * 46 - 23; cy += rnd() * 30 - 6; g.lineTo(cx, cy); }
      g.stroke();
    }
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  var stoneTex = cnv(1024, 1024, function (g, w, h) {
    var st = P.stone;
    g.fillStyle = hsl(st, -8); g.fillRect(0, 0, w, h);
    for (var r = 0; r < 6; r++) {
      var y = r * h / 6, off = (r % 2) * 64;
      for (var x = -1; x < 5; x++) {
        g.fillStyle = 'hsl(' + (st.h + rnd() * 16 - 8) + ',' + (st.s + rnd() * 7) + '%,' +
          (st.l - 5 + rnd() * 13) + '%)';
        g.fillRect(x * 128 + off + 3, y + 3, 122, h / 6 - 6);
        g.fillStyle = 'rgba(255,240,220,.10)'; g.fillRect(x * 128 + off + 3, y + 3, 122, 5);
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x * 128 + off + 3, y + h / 6 - 8, 122, 5);
      }
    }
    speckle(g, w, h, 4200, ['#1c141c', '#9a8a90', '#d8bca0'], 0.28, 3);
  });
  stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
  var rockTex = cnv(512, 512, function (g, w, h) {
    var rk = P.rock;
    g.fillStyle = hsl(rk, 0); g.fillRect(0, 0, w, h);
    for (var i = 0; i < 130; i++) {
      var x = rnd() * w, y = rnd() * h, r = 18 + rnd() * 72;
      var gr = g.createRadialGradient(x, y, 2, x, y, r);
      gr.addColorStop(0, 'hsla(' + (rk.h + rnd() * 24 - 12) + ',' + rk.s + '%,' +
        (rk.l - 5 + rnd() * 19) + '%,.55)');
      gr.addColorStop(1, 'hsla(' + rk.h + ',' + rk.s + '%,' + rk.l + '%,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    speckle(g, w, h, 6000, ['#160e16', '#8a6e7c', '#c09a80'], 0.3, 3.4);
  });
  rockTex.wrapS = rockTex.wrapT = THREE.RepeatWrapping;
  // Neutral cloud texture (lit crown, shaded belly, flatter base) — the
  // arena palette tint (P.clouds) supplies the colour, so sunset clouds are
  // cream-pink and underworld mist green-grey from the same drawing.
  var cloudRng = makeRng(hashId(P.id + '-cloudtex')); // own stream: no prop reshuffle
  var cloudTex = cnv(256, 160, function (g, w, h) {
    g.clearRect(0, 0, w, h);
    var puffs = [];
    for (var i = 0; i < 40; i++) {
      var x = 34 + cloudRng() * (w - 68);
      var lift = 1 - Math.abs(x - w / 2) / (w / 2); // taller in the middle
      puffs.push({ x: x, y: 96 - lift * 34 - cloudRng() * 16, r: 15 + cloudRng() * 34 });
    }
    puffs.forEach(function (p) { // shaded belly first, offset down
      var gr = g.createRadialGradient(p.x, p.y + p.r * 0.3, 2, p.x, p.y + p.r * 0.3, p.r);
      gr.addColorStop(0, 'rgba(138,144,160,.44)');
      gr.addColorStop(0.65, 'rgba(138,144,160,.22)');
      gr.addColorStop(1, 'rgba(148,154,168,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y + p.r * 0.3, p.r, 0, 7); g.fill();
    });
    puffs.forEach(function (p) { // lit crown
      var gr = g.createRadialGradient(p.x, p.y - p.r * 0.35, 2, p.x, p.y, p.r);
      gr.addColorStop(0, 'rgba(255,255,255,.58)');
      gr.addColorStop(0.6, 'rgba(238,240,244,.30)');
      gr.addColorStop(1, 'rgba(238,240,244,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
    });
  });
  var aoTex = cnv(256, 256, function (g, w, h) {
    var gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    gr.addColorStop(0, 'rgba(0,0,0,.62)');
    gr.addColorStop(0.55, 'rgba(0,0,0,.38)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  var dotTex = cnv(64, 64, function (g) {
    var gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.4, 'rgba(255,255,255,.55)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  });
  var glyphTex = cnv(1024, 1024, function (g) {
    g.clearRect(0, 0, 1024, 1024);
    g.strokeStyle = 'rgba(' + P.rune + ',.9)';
    [492, 452, 330].forEach(function (r, i) {
      g.lineWidth = i === 1 ? 3 : 6;
      g.beginPath(); g.arc(512, 512, r, 0, 7); g.stroke();
    });
    g.fillStyle = 'rgba(' + P.rune + ',.95)';
    g.font = 'bold 44px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle';
    var runes = P.glyphs || '✦☀☾✧';
    for (var i = 0; i < runes.length; i++) {
      var a = i / runes.length * Math.PI * 2;
      g.save();
      g.translate(512 + Math.cos(a) * 472, 512 + Math.sin(a) * 472);
      g.rotate(a + Math.PI / 2); g.fillText(runes[i], 0, 0); g.restore();
    }
  });

  // ------------------------------------------------------------ materials
  var matCache = {};
  function std(color, rough, metal, emissive, ei, flat, opacity) {
    var key = [color, rough, metal, emissive, ei, flat, opacity].join('|');
    if (!matCache[key]) {
      matCache[key] = new THREE.MeshStandardMaterial({
        color: color, roughness: rough == null ? 0.9 : rough,
        metalness: metal || 0, emissive: emissive || 0x000000,
        emissiveIntensity: ei || 0, flatShading: !!flat,
        transparent: opacity != null && opacity < 1, opacity: opacity == null ? 1 : opacity
      });
    }
    return matCache[key];
  }
  function glow(color, opacity) { // additive translucent (rays, lava, water sheen)
    var key = 'glow|' + color + '|' + opacity;
    if (!matCache[key]) {
      matCache[key] = new THREE.MeshBasicMaterial({
        color: color, transparent: true, opacity: opacity,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
      });
    }
    return matCache[key];
  }
  var stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.94 });
  var floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: P.floor === 'ice' ? 0.35 : 0.8 });
  var rockMat = new THREE.MeshStandardMaterial({ map: rockTex, roughness: 1, flatShading: true });
  var trimMat = new THREE.MeshStandardMaterial({
    color: P.trim, roughness: 0.34, metalness: 0.7,
    emissive: P.trimEmissive, emissiveIntensity: 0.35
  });
  var aoMat = new THREE.MeshBasicMaterial({
    map: aoTex, transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2
  });

  // ------------------------------------------------------------ geo helpers
  var geoCache = {};
  function geo(key, make) { return geoCache[key] || (geoCache[key] = make()); }
  function add(parent, geometry, mat, x, y, z, shadow) {
    var m = new THREE.Mesh(geometry, mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (shadow !== false) { m.castShadow = true; m.receiveShadow = true; }
    (parent || group).add(m);
    return m;
  }
  function box(parent, w, h, d, mat, x, y, z) {
    return add(parent, geo('b' + w + ',' + h + ',' + d, function () {
      return new THREE.BoxGeometry(w, h, d);
    }), mat, x, y, z);
  }
  function cyl(parent, rt, rb, h, seg, mat, x, y, z) {
    return add(parent, geo('c' + rt + ',' + rb + ',' + h + ',' + seg, function () {
      return new THREE.CylinderGeometry(rt, rb, h, seg);
    }), mat, x, y, z);
  }
  function cone(parent, r, h, seg, mat, x, y, z) {
    return add(parent, geo('k' + r + ',' + h + ',' + seg, function () {
      return new THREE.ConeGeometry(r, h, seg);
    }), mat, x, y, z);
  }
  function sph(parent, r, mat, x, y, z, seg) {
    return add(parent, geo('s' + r + ',' + (seg || 14), function () {
      return new THREE.SphereGeometry(r, seg || 14, Math.max(8, (seg || 14) - 4));
    }), mat, x, y, z);
  }
  function torus(parent, r, tube, mat, x, y, z, arc) {
    return add(parent, geo('t' + r + ',' + tube + ',' + (arc || 0), function () {
      return new THREE.TorusGeometry(r, tube, 8, 40, arc || Math.PI * 2);
    }), mat, x, y, z);
  }
  function aoDisc(x, z, radius, y) {
    var m = add(group, geo('ao' + radius, function () {
      return new THREE.CircleGeometry(radius, 28);
    }), aoMat, x, y == null ? FLOOR_Y + 0.015 : y, z, false);
    m.rotation.x = -Math.PI / 2; m.renderOrder = 1;
    return m;
  }
  // Two-step plinth sunk 0.14 into the floor; returns top y. THE grounding rule.
  function plinth(parent, x, z, w, mat) {
    box(parent, w, 0.42, w, mat || stoneMat, x, FLOOR_Y - 0.14 + 0.21, z);
    box(parent, w * 0.82, 0.30, w * 0.82, mat || stoneMat, x, 0.41 + 0.15, z);
    return 0.71;
  }
  function bob(mesh, amp, speed, phase) {
    anim.bob.push({ mesh: mesh, baseY: mesh.position.y, amp: amp || 0.2,
      speed: speed || 0.8, phase: phase || rnd() * 6.28 });
  }
  function sway(mesh, amp, speed) {
    anim.sway.push({ mesh: mesh, base: mesh.rotation.z, amp: amp || 0.06,
      speed: speed || 1.1, phase: rnd() * 6.28 });
  }

  // ------------------------------------------------------------ sky + lights
  var sky = new THREE.Mesh(
    new THREE.SphereGeometry(190, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        cLow: { value: new THREE.Vector3().fromArray(P.sky.low) },
        cMid: { value: new THREE.Vector3().fromArray(P.sky.mid) },
        cTop: { value: new THREE.Vector3().fromArray(P.sky.top) },
        sunDir: { value: new THREE.Vector3().fromArray(P.sky.sunDir).normalize() },
        sunCol: { value: new THREE.Vector3().fromArray(P.sky.sunCol) }
      },
      vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec3 vP;uniform vec3 cLow,cMid,cTop,sunDir,sunCol;' +
        'void main(){float t=clamp(.97-normalize(vP).y*4.2,0.,1.);' +
        'vec3 c=t<.42?mix(cLow,cMid,t/.42):mix(cMid,cTop,(t-.42)/.58);' +
        'float g=max(dot(normalize(vP),sunDir),0.);' +
        'c+=sunCol*pow(g,26.)*.55+sunCol*pow(g,240.)*1.6;' +
        'gl_FragColor=vec4(c,1.);}'
    })
  );
  group.add(sky);
  // Visible sun/moon disc low on the horizon (sunset/volcano read instantly).
  var sunDirV = new THREE.Vector3().fromArray(P.sky.sunDir).normalize();
  if (sunDirV.y < 0.45) {
    var disc = add(group, geo('sundisc', function () { return new THREE.CircleGeometry(7, 32); }),
      new THREE.MeshBasicMaterial({ color: new THREE.Color().fromArray(P.sky.sunCol), fog: false }),
      sunDirV.x * 150, Math.max(4, sunDirV.y * 150), sunDirV.z * 150, false);
    disc.lookAt(0, 6, 0);
    var halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: dotTex, color: new THREE.Color().fromArray(P.sky.sunCol),
      transparent: true, opacity: 0.34, depthWrite: false, fog: false
    }));
    halo.position.copy(disc.position); halo.scale.set(64, 64, 1); group.add(halo);
  }
  if (P.stars) {
    var sCount = 420, sPos = new Float32Array(sCount * 3);
    for (var si2 = 0; si2 < sCount; si2++) {
      var sa2 = rnd() * Math.PI * 2, se = 0.12 + rnd() * 1.25;
      sPos[si2 * 3] = Math.cos(sa2) * Math.cos(se) * 170;
      sPos[si2 * 3 + 1] = Math.sin(se) * 170;
      sPos[si2 * 3 + 2] = Math.sin(sa2) * Math.cos(se) * 170 - 20;
    }
    var sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    group.add(new THREE.Points(sGeo, new THREE.PointsMaterial({
      map: dotTex, color: 0xd8ecff, size: 1.5, sizeAttenuation: false,
      transparent: true, opacity: 0.85, depthWrite: false, fog: false
    })));
  }
  var lights = new THREE.Group(); lights.name = 'arena-lights';
  lights.add(new THREE.HemisphereLight(P.hemi[0], P.hemi[1], P.hemi[2]));
  var sun = new THREE.DirectionalLight(P.sun[0], P.sun[1]);
  sun.position.set(P.sun[2], P.sun[3], P.sun[4]);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -20; sun.shadow.camera.right = 20;
  sun.shadow.camera.top = 20; sun.shadow.camera.bottom = -20;
  sun.shadow.camera.near = 4; sun.shadow.camera.far = 110;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  lights.add(sun);
  var fill = new THREE.DirectionalLight(P.fill[0], P.fill[1]);
  fill.position.set(18, 20, 24);
  lights.add(fill);
  group.add(lights);

  // Drifting cloud / mist / smoke sprites (density + height per arena).
  var cloudMat = new THREE.SpriteMaterial({
    map: cloudTex, color: P.clouds, transparent: true,
    opacity: P.cloudOpacity, depthWrite: false, fog: false
  });
  var cloudBaseY = P.floating ? -10.5 : (P.id === 'sea' ? 16 : -6);
  for (var ci = 0; ci < Math.ceil((P.cloudCount || 30) * 0.65); ci++) {
    var sp = new THREE.Sprite(cloudMat);
    var ca = rnd() * Math.PI * 2, cr = 22 + rnd() * 58;
    sp.position.set(Math.cos(ca) * cr, cloudBaseY - rnd() * 8 + (P.id === 'sea' ? rnd() * 6 : 0),
      Math.sin(ca) * cr * 0.72 - 22);
    var cs = 24 + rnd() * 36; sp.scale.set(cs, cs * 0.4, 1);
    group.add(sp);
    anim.drift.push({ mesh: sp, baseX: sp.position.x, range: 14 + rnd() * 18,
      speed: 0.008 + rnd() * 0.014, phase: rnd() * 6.28 });
  }
  // Near sky layer: the duel camera pitches down ~29deg, so the visible sky
  // band sits just above the deck horizon — clouds there must live at
  // y 0..7, z -34..-58 (behind pillars/crystals, never over lane labels).
  // Own RNG stream so adding this layer does not reshuffle arena props.
  // Sea/underworld get low thin mist instead of sky clouds (same sprites,
  // lower + fainter); volcano reads as smoke via its palette tint.
  var nrnd = makeRng(hashId(P.id + '-nearcloud'));
  var lowMist = P.id === 'sea' || P.id === 'underworld';
  var nearMat = new THREE.SpriteMaterial({
    map: cloudTex, color: P.clouds, transparent: true,
    opacity: Math.min(0.82, P.cloudOpacity * (lowMist ? 0.6 : 1.3)),
    depthWrite: false, fog: false
  });
  var nearCount = Math.max(6, Math.round((P.cloudCount || 30) * 0.4));
  for (var ni = 0; ni < nearCount; ni++) {
    var nsp = new THREE.Sprite(nearMat);
    var nx = -40 + (ni + 0.15 + nrnd() * 0.7) / nearCount * 80;
    nsp.position.set(nx, (lowMist ? -0.5 : 1.2) + nrnd() * (lowMist ? 3.5 : 5.6),
      -34 - nrnd() * 24);
    var ns = 17 + nrnd() * 16; nsp.scale.set(ns, ns * 0.42, 1);
    group.add(nsp);
    anim.drift.push({ mesh: nsp, baseX: nsp.position.x, range: 5 + nrnd() * 7,
      speed: 0.006 + nrnd() * 0.01, phase: nrnd() * 6.28 });
  }

  // Ambient particles: behaviour is part of the arena identity.
  (function particles() {
    var cfg = P.particles || { mode: 'drift', color: 0xffffff, size: 0.13, count: 160 };
    var n = cfg.count, pos = new Float32Array(n * 3), seed = [];
    for (var i = 0; i < n; i++) {
      var a = rnd() * Math.PI * 2, r = 3 + rnd() * 25;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = -3 + rnd() * 17;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.8 - 6;
      seed.push(0.3 + rnd() * 0.9);
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({
      map: dotTex, color: cfg.color, size: cfg.size, transparent: true,
      opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    group.add(pts);
    anim.particles = { points: pts, seed: seed, base: pos.slice(), mode: cfg.mode };
  })();

  // ------------------------------------------------------------ deck shapes
  // Playable slab always contains lanes/crystals/pillar anchors; silhouette,
  // rim, underside and surroundings are what change.
  function slab(segments, radius) {
    var deck = cyl(group, radius, radius + 0.8, 1.15, segments, stoneMat, 0, -0.58, 0);
    var floor = cyl(group, radius - 0.45, radius - 0.45, 0.22, segments, floorMat, 0, 0.02, 0);
    floor.castShadow = false;
    var rim = torus(group, radius - 0.25, 0.16, trimMat, 0, 0.10, 0);
    rim.rotation.x = Math.PI / 2;
    if (segments <= 12) rim.rotation.z = Math.PI / segments;
    return deck;
  }
  function underside(heartScale) {
    var under = cone(group, 11.4, 9.5, 9, rockMat, 0, -5.85, 0);
    under.rotation.x = Math.PI; under.rotation.y = Math.PI / 9;
    var under2 = cone(group, 6.2, 7, 7, rockMat, 0, -12.4, 0);
    under2.rotation.x = Math.PI;
    var heart = add(group, geo('heart', function () {
      return new THREE.OctahedronGeometry(1.15, 0);
    }), std(P.heart, 0.15, 0.2, P.heartEmissive, 1.25, true, 0.95), 0, -16.6, 0, false);
    heart.scale.set(heartScale || 1, 1.9 * (heartScale || 1), heartScale || 1);
    anim.heart = heart;
    bob(heart, 0.35, 0.7, 0);
  }
  function groundDisc(radius, mat, y) {
    var d = add(group, geo('gd' + radius, function () {
      return new THREE.CircleGeometry(radius, 40);
    }), mat, 0, y == null ? -1.25 : y, -6, false);
    d.rotation.x = -Math.PI / 2; d.receiveShadow = true;
    return d;
  }
  var DECKS = {
    'broken-ring': function () {
      slab(9, 12.6); underside(1);
      // Broken outer ring: separated arc islets with gaps, slowly bobbing.
      for (var i = 0; i < 9; i++) {
        if (i === 2 || i === 6) continue; // missing segments = broken ring
        var a = i / 9 * Math.PI * 2 + 0.18;
        var seg = new THREE.Group();
        var top = cyl(seg, 3.1, 2.5, 0.8, 6, rockMat, 0, 0, 0);
        top.scale.z = 0.62;
        var tip = cone(seg, 2.2, 3.6, 6, rockMat, 0, -2.1, 0);
        tip.rotation.x = Math.PI; tip.scale.z = 0.62;
        if (i % 3 === 0) { // small shrine crystal on some islets
          var ic = add(seg, geo('shard', function () {
            return new THREE.OctahedronGeometry(0.42, 0);
          }), std(P.heart, 0.2, 0, P.heartEmissive, 1.5, true, 0.92), 0, 1.0, 0, false);
          ic.scale.y = 2.1;
        }
        seg.position.set(Math.cos(a) * 17.5, -1.6 - rnd() * 1.6, Math.sin(a) * 15.5 - 2);
        seg.rotation.y = -a;
        group.add(seg); bob(seg, 0.4, 0.5, i * 0.9);
      }
      // Floating stone shards drifting around the deck edge.
      for (var j = 0; j < 22; j++) {
        var fa = rnd() * Math.PI * 2, fr = 14.5 + rnd() * 9;
        var shard = add(group, geo('rock' + (j % 3), function () {
          return new THREE.DodecahedronGeometry(0.5, 0);
        }), rockMat, Math.cos(fa) * fr, -2.5 + rnd() * 6, Math.sin(fa) * fr * 0.8 - 3, false);
        shard.scale.set(0.5 + rnd(), 0.8 + rnd() * 1.6, 0.5 + rnd());
        shard.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
        bob(shard, 0.5, 0.45 + rnd() * 0.4, j);
        anim.spin.push({ mesh: shard, speed: 0.1 + rnd() * 0.2 });
      }
    },
    terrace: function () {
      // Rectangular marble temple terrace + broad steps, cloud sea below.
      box(group, 27, 1.1, 21, stoneMat, 0, -0.62, -0.5);
      var floor = box(group, 25.6, 0.22, 19.6, floorMat, 0, 0.02, -0.5);
      floor.castShadow = false;
      for (var s = 0; s < 3; s++) { // steps down at the back + sides
        box(group, 25.6 + s * 1.7, 0.34, 1.0, stoneMat, 0, -0.12 - s * 0.3, -10.6 - s * 0.85);
        [-1, 1].forEach(function (sgn) {
          box(group, 1.0, 0.34, 19.6, stoneMat, sgn * (13.1 + s * 0.85), -0.12 - s * 0.3, -0.5);
        });
      }
      var rimF = box(group, 25.6, 0.18, 0.24, trimMat, 0, 0.12, 9.2); rimF.castShadow = false;
      underside(0.8);
    },
    round: function () {
      slab(28, 12.6);
      if (P.floating) underside(0.9);
      else {
        cyl(group, 13.4, 16.5, 2.6, 28, rockMat, 0, -2.2, 0);
        groundDisc(70, std(P.rock ? 0x33424e : 0x33424e, 1), -3.4);
      }
    },
    octagon: function () {
      slab(8, 12.9);
      cyl(group, 13.6, 17, 2.8, 8, rockMat, 0, -2.3, 0);
      groundDisc(72, std(0x141c18, 1), -3.6);
    },
    square: function () {
      box(group, 26.5, 1.15, 20.5, stoneMat, 0, -0.58, -0.5);
      var floor = box(group, 25.2, 0.22, 19.2, floorMat, 0, 0.02, -0.5);
      floor.castShadow = false;
      box(group, 25.2, 0.16, 0.3, trimMat, 0, 0.1, 9.0);
      box(group, 25.2, 0.16, 0.3, trimMat, 0, 0.1, -10.0);
      cyl(group, 15, 19, 2.6, 4, rockMat, 0, -2.4, -0.5).rotation.y = Math.PI / 4;
      groundDisc(76, std(0x8a6a48, 1), -3.6);
    },
    'stepped-square': function () {
      for (var s = 0; s < 3; s++)
        box(group, 27.5 - s * 1.6, 0.55, 21.5 - s * 1.6, s === 2 ? floorMat : stoneMat,
          0, -1.1 + s * 0.48, -0.5); // top tier surface = FLOOR_Y
      box(group, 24.4, 0.16, 0.3, trimMat, 0, 0.1, 8.9);
      groundDisc(76, std(0x3c4c34, 1), -1.6);
    },
    crater: function () {
      slab(11, 12.6);
      cyl(group, 13.2, 18, 3.2, 11, rockMat, 0, -2.6, 0);
      // Jagged crater rim: rock teeth around back + sides, front left open.
      for (var i = 0; i < 30; i++) {
        var a = i / 30 * Math.PI * 2;
        if (Math.sin(a) > 0.72) continue;
        var r = 16.5 + rnd() * 3.5, hgt = 2.5 + rnd() * 5.5;
        var tooth = cone(group, 1.6 + rnd() * 1.6, hgt, 6, rockMat,
          Math.cos(a) * r, hgt / 2 - 2.4, Math.sin(a) * r * 0.82 - 2);
        tooth.rotation.z = (rnd() - 0.5) * 0.35;
        tooth.rotation.x = (rnd() - 0.5) * 0.3;
      }
      var lava = add(group, geo('lavadisc', function () {
        return new THREE.CircleGeometry(64, 40);
      }), std(0x2a0c02, 0.5, 0, 0xd84a08, 0.55), 0, -3.9, -8, false);
      lava.rotation.x = -Math.PI / 2;
    },
    lagoon: function () {
      slab(28, 12.4);
      cyl(group, 13, 15, 2.2, 28, std(0xd8c098, 1), 0, -1.9, 0); // sand bank
      var water = add(group, geo('waterdisc', function () {
        return new THREE.CircleGeometry(78, 44);
      }), std(0x1a8aa8, 0.25, 0.1, 0x0a5a72, 0.35, false, 0.92), 0, -2.5, -8, false);
      water.rotation.x = -Math.PI / 2;
      anim.flow = { tex: null, mesh: water, baseY: -2.5 };
    }
  };
  (DECKS[P.deck] || DECKS.round)();
  var glyphRing = add(group, geo('glyphring', function () {
    return new THREE.CircleGeometry(11.55, 48);
  }), new THREE.MeshBasicMaterial({
    map: glyphTex, transparent: true, opacity: 0.42, depthWrite: false
  }), 0, FLOOR_Y + 0.012, 0, false);
  glyphRing.rotation.x = -Math.PI / 2; glyphRing.renderOrder = 1;

  // ------------------------------------------------------------ pillars
  // Same rim anchors in every arena (readability + overlay compat); the FORM
  // is arena-specific: fluted marble, ruin, gate pylon, obsidian shard,
  // carved wood, sandstone, red lacquer, standing stone...
  function pillar(x, z, hgt, broken) {
    var g = new THREE.Group();
    var topY = plinth(g, 0, 0, 1.68);
    var mould = torus(g, 0.58, 0.11, stoneMat, 0, topY + 0.05, 0);
    mould.rotation.x = Math.PI / 2;
    var band = torus(g, 0.55, 0.045, trimMat, 0, topY + 0.21, 0);
    band.rotation.x = Math.PI / 2;
    var baseY = topY + 0.11, style = P.pillar, shaft;
    if (style === 'obsidian') {
      shaft = cone(g, 0.52, hgt + 0.7, 5, std(0x241e28, 0.32, 0.25, 0x3a1408, 0.25, true),
        0, baseY + (hgt + 0.7) / 2 - 0.2, 0);
      shaft.rotation.y = rnd() * 0.6;
      var vein = box(g, 0.07, hgt * 0.7, 0.07, glow(0xff7a2e, 0.5), 0.3, baseY + hgt * 0.4, 0.18);
      vein.rotation.z = 0.1; vein.castShadow = false;
    } else if (style === 'standing') {
      shaft = box(g, 0.95, hgt, 0.62, rockMat, 0, baseY + hgt / 2, 0);
      shaft.rotation.z = (x > 0 ? -1 : 1) * 0.03;
      var capStone = box(g, 1.25, 0.34, 0.8, rockMat, 0, baseY + hgt + 0.17, 0);
      capStone.rotation.y = 0.12;
      var knot = torus(g, 0.3, 0.05, trimMat, 0, baseY + hgt * 0.62, 0.34);
      knot.castShadow = false;
    } else if (style === 'wood' || style === 'redwood' || style === 'carved') {
      var woodCol = style === 'redwood' ? 0x9a4034 : style === 'carved' ? 0x7a5638 : 0x6a4c34;
      shaft = cyl(g, 0.4, 0.48, hgt, 12, std(woodCol, 0.85), 0, baseY + hgt / 2, 0);
      for (var bi = 0; bi < 3; bi++) { // carved / lacquered bands
        var bd = torus(g, 0.45 - bi * 0.02, 0.055, bi === 1 ? trimMat : std(0x4c3626, 0.8),
          0, baseY + hgt * (0.25 + bi * 0.28), 0);
        bd.rotation.x = Math.PI / 2;
      }
      box(g, 1.15, 0.3, 1.15, std(woodCol, 0.85), 0, baseY + hgt + 0.15, 0);
      if (P.id === 'norse' || P.id === 'slavic') // snow cap
        cone(g, 0.72, 0.34, 10, std(0xf2f7fc, 0.9), 0, baseY + hgt + 0.45, 0);
    } else if (style === 'sandstone' || style === 'gate') {
      shaft = cyl(g, 0.42, 0.58, hgt, 4, stoneMat, 0, baseY + hgt / 2, 0);
      shaft.rotation.y = Math.PI / 4;
      box(g, 1.05, 0.32, 1.05, stoneMat, 0, baseY + hgt + 0.16, 0);
      var inlay = box(g, 0.16, hgt * 0.72, 0.05, trimMat, 0, baseY + hgt * 0.5, 0.42);
      inlay.castShadow = false;
      if (style === 'gate') { // soul-flame sconce on the pylon face
        var sconce = sph(g, 0.16, std(P.flame, 0.4, 0, P.flame, 1.1), 0, baseY + hgt * 0.78, 0.5);
        sconce.castShadow = false; anim.flames.push(sconce);
      }
    } else { // fluted / marble / ruin — classical round shaft
      shaft = cyl(g, 0.38, 0.46, hgt, 18, stoneMat, 0, baseY + hgt / 2, 0);
      for (var fi = 0; fi < 6; fi++) {
        var fa = fi / 6 * Math.PI * 2;
        var flute = box(g, 0.06, hgt, 0.06, std(0xb8a89c, 0.96),
          Math.cos(fa) * 0.415, baseY + hgt / 2, Math.sin(fa) * 0.415);
        flute.rotation.y = -fa;
      }
      if (style === 'ruin') { // barnacles + algae collar, slight lean
        g.rotation.z = (x > 0 ? 1 : -1) * 0.022;
        for (var ci2 = 0; ci2 < 4; ci2++) {
          var ba = rnd() * Math.PI * 2;
          sph(g, 0.07 + rnd() * 0.06, std(0xd8cfc0, 0.9),
            Math.cos(ba) * 0.46, baseY + rnd() * hgt * 0.7, Math.sin(ba) * 0.46, 8);
        }
        var algae = torus(g, 0.48, 0.09, std(0x3c7a5c, 0.95), 0, baseY + 0.3, 0);
        algae.rotation.x = Math.PI / 2;
      }
      if (!broken) {
        cyl(g, 0.62, 0.44, 0.3, 18, stoneMat, 0, baseY + hgt + 0.15, 0);
        box(g, 1.12, 0.3, 1.12, stoneMat, 0, baseY + hgt + 0.45, 0);
        var capTrim = torus(g, 0.5, 0.04, trimMat, 0, baseY + hgt + 0.02, 0);
        capTrim.rotation.x = Math.PI / 2;
      }
    }
    if (broken && style !== 'standing') {
      var jag = add(g, geo('jag', function () { return new THREE.DodecahedronGeometry(0.46, 0); }),
        rockMat, 0, baseY + hgt + 0.08, 0);
      jag.scale.y = 0.6;
      [[0.62, 0.55, 0.3], [-0.58, 0.62, 0.22]].forEach(function (r) {
        var rub = add(g, geo('rub' + r[2], function () {
          return new THREE.DodecahedronGeometry(r[2], 0);
        }), rockMat, r[0], topY + r[2] * 0.55, r[1]);
        rub.rotation.set(rnd() * 2, rnd() * 2, 0);
      });
    }
    g.position.set(x, 0, z);
    group.add(g);
    aoDisc(x, z, 1.55);
    return g;
  }
  var ph = P.pillarH || 1;
  var pillarPairs = [
    { x: 6.4, z: -7.7, h: 4.6 * ph, broken: false },
    { x: 9.8, z: -3.2, h: 4.7 * ph, broken: P.id === 'sea' || P.id === 'sunset' },
    { x: 10.0, z: 1.8, h: 2.7 * ph, broken: true }
  ];
  var pillars = [];
  pillarPairs.forEach(function (pp) {
    pillars.push(pillar(-pp.x, pp.z, pp.h, pp.broken));
    pillars.push(pillar(pp.x, pp.z, pp.h, pp.broken));
  });

  // Brazier / lantern pair, front sides — form follows arena (no fire underwater).
  var flameMat = new THREE.MeshBasicMaterial({
    color: P.flame, transparent: true, opacity: 0.72,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  [-1, 1].forEach(function (s) {
    var bx = s * 8.9, bz = 5.2;
    plinth(group, bx, bz, 1.35);
    aoDisc(bx, bz, 1.25);
    if (P.id === 'japanese' || P.id === 'chinese') { // stone lantern (tōrō)
      cyl(group, 0.16, 0.22, 0.85, 10, stoneMat, bx, 1.13, bz);
      box(group, 0.62, 0.14, 0.62, stoneMat, bx, 1.62, bz);
      var lampBox = box(group, 0.46, 0.42, 0.46,
        std(0xffe2b0, 0.6, 0, 0xffb45e, 0.85), bx, 1.9, bz);
      lampBox.castShadow = false; anim.flames.push(lampBox);
      cone(group, 0.55, 0.4, 4, stoneMat, bx, 2.32, bz).rotation.y = Math.PI / 4;
      sph(group, 0.11, stoneMat, bx, 2.6, bz, 10);
    } else if (P.id === 'sea' || P.id === 'polynesian') { // glowing pearl in shell bowl
      cyl(group, 0.15, 0.26, 0.95, 12, stoneMat, bx, 1.18, bz);
      cyl(group, 0.62, 0.3, 0.42, 14, std(0xe8dcc8, 0.55), bx, 1.85, bz);
      var pearl = sph(group, 0.34, std(0xd8f4f8, 0.25, 0.1, P.flame, 0.9), bx, 2.25, bz);
      pearl.castShadow = false; anim.flames.push(pearl); bob(pearl, 0.07, 1.0, s);
    } else if (P.id === 'hindu') { // diya lamp cluster on a stepped stand
      box(group, 0.7, 0.8, 0.7, stoneMat, bx, 1.1, bz);
      [[0, 0], [-0.28, 0.2], [0.28, 0.2]].forEach(function (o) {
        cyl(group, 0.2, 0.1, 0.14, 12, std(0xa85c38, 0.8), bx + o[0], 1.57, bz + o[1]);
        var f = cone(group, 0.09, 0.34, 8, flameMat, bx + o[0], 1.82, bz + o[1]);
        f.castShadow = false; anim.flames.push(f);
      });
    } else {
      cyl(group, 0.15, 0.24, 0.95, 12, stoneMat, bx, 1.18, bz);
      cyl(group, 0.62, 0.3, 0.5, 14, trimMat, bx, 1.89, bz);
      var flame = cone(group, 0.4, 1.25, 12, flameMat, bx, 2.68, bz);
      flame.castShadow = false; anim.flames.push(flame);
    }
    var fl = new THREE.PointLight(P.flameLight, 34, 17, 2);
    fl.position.set(bx, 2.8, bz); group.add(fl);
  });

  // ------------------------------------------------------------ prop kit
  // Canonical-form helpers. All floor props: |x| >= 7.4 or z <= -8.6,
  // plinth-sunk + AO disc. Backdrops: z <= -13, mirrored, no shadow.
  function pine(x, z, s, snow) {
    var g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
    plinth(g, 0, 0, 1.1 * s);
    cyl(g, 0.13 * s, 0.2 * s, 1.3 * s, 8, std(0x5c4230, 0.95), 0, 0.71 + 0.65 * s, 0);
    for (var i = 0; i < 3; i++) {
      cone(g, (1.05 - i * 0.26) * s, 1.5 * s, 10, std(0x33543e, 0.95),
        0, 0.71 + (1.55 + i * 0.85) * s, 0);
      if (snow) cone(g, (0.8 - i * 0.2) * s, 0.5 * s, 10, std(0xeef4fa, 0.9),
        0, 0.71 + (1.95 + i * 0.85) * s, 0);
    }
    aoDisc(x, z, 1.25 * s);
    sway(g, 0.012, 0.7);
    return g;
  }
  function leafTree(x, z, s, leafCol, trunkCol) {
    var g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
    plinth(g, 0, 0, 1.15 * s);
    var trunk = cyl(g, 0.14 * s, 0.24 * s, 1.9 * s, 8, std(trunkCol || 0x5c4230, 0.95),
      0, 0.71 + 0.95 * s, 0);
    trunk.rotation.z = (x > 0 ? -1 : 1) * 0.06;
    [[0, 2.9, 0, 1.15], [-0.75, 2.45, 0.2, 0.8], [0.75, 2.5, -0.15, 0.85]].forEach(function (o) {
      var c = sph(g, o[3] * s, std(leafCol, 0.95, 0, 0, 0, true),
        o[0] * s, 0.71 + o[1] * s, o[2] * s, 10);
      c.scale.y = 0.78;
    });
    aoDisc(x, z, 1.35 * s);
    sway(g, 0.014, 0.65);
    return g;
  }
  function palm(x, z, s) {
    var g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
    plinth(g, 0, 0, 1.05 * s, std(0xd8c098, 1));
    var lean = (x > 0 ? -1 : 1) * 0.16;
    var trunk = cyl(g, 0.13 * s, 0.2 * s, 3.1 * s, 8, std(0x8a6c4c, 0.95), lean * 1.4 * s, 0.71 + 1.5 * s, 0);
    trunk.rotation.z = lean;
    var topX = lean * 2.9 * s, topY = 0.71 + 3.05 * s;
    for (var i = 0; i < 6; i++) {
      var a = i / 6 * Math.PI * 2;
      var frond = cone(g, 0.3 * s, 2.0 * s, 5, std(0x3e7a4c, 0.95),
        topX + Math.cos(a) * 0.85 * s, topY + 0.18 * s, Math.sin(a) * 0.85 * s);
      frond.rotation.z = Math.cos(a) * 1.85;
      frond.rotation.x = -Math.sin(a) * 1.85;
      frond.scale.z = 0.28;
    }
    sph(g, 0.17 * s, std(0x6a5232, 0.9), topX + 0.2 * s, topY - 0.25 * s, 0.12 * s, 8);
    sph(g, 0.15 * s, std(0x6a5232, 0.9), topX - 0.18 * s, topY - 0.3 * s, -0.1 * s, 8);
    aoDisc(x, z, 1.2 * s);
    sway(g, 0.016, 0.6);
    return g;
  }
  function deadTree(x, z, s) {
    var g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
    plinth(g, 0, 0, 1.1 * s);
    cyl(g, 0.1 * s, 0.26 * s, 2.6 * s, 7, std(0x3a3632, 1), 0, 0.71 + 1.3 * s, 0);
    for (var i = 0; i < 5; i++) {
      var a = i / 5 * Math.PI * 2 + 0.4;
      var br = cyl(g, 0.03 * s, 0.08 * s, 1.5 * s, 6, std(0x3a3632, 1),
        Math.cos(a) * 0.55 * s, 0.71 + (2.3 + (i % 2) * 0.4) * s, Math.sin(a) * 0.55 * s);
      br.rotation.z = Math.cos(a) * 0.95;
      br.rotation.x = -Math.sin(a) * 0.95;
    }
    aoDisc(x, z, 1.2 * s);
    return g;
  }
  function statue(x, z, s, mat, winged) { // robed guardian, abstract + respectful
    var g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
    plinth(g, 0, 0, 1.5 * s);
    cone(g, 0.52 * s, 1.9 * s, 12, mat, 0, 0.71 + 0.95 * s, 0); // robe
    cyl(g, 0.3 * s, 0.42 * s, 0.7 * s, 12, mat, 0, 0.71 + 2.15 * s, 0); // torso
    sph(g, 0.27 * s, mat, 0, 0.71 + 2.78 * s, 0, 12); // head
    torus(g, 0.3 * s, 0.05 * s, trimMat, 0, 0.71 + 2.42 * s, 0).rotation.x = Math.PI / 2;
    if (winged) [-1, 1].forEach(function (sgn) {
      var w = cone(g, 0.34 * s, 1.9 * s, 6, mat, sgn * 0.62 * s, 0.71 + 2.2 * s, -0.22 * s);
      w.rotation.z = sgn * 0.55; w.scale.z = 0.3;
    });
    aoDisc(x, z, 1.35 * s);
    return g;
  }
  function obelisk(x, z, s, mat) {
    var g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
    plinth(g, 0, 0, 1.3 * s);
    var shaft = cyl(g, 0.3 * s, 0.46 * s, 3.4 * s, 4, mat, 0, 0.71 + 1.7 * s, 0);
    shaft.rotation.y = Math.PI / 4;
    cone(g, 0.42 * s, 0.55 * s, 4, trimMat, 0, 0.71 + 3.68 * s, 0).rotation.y = Math.PI / 4;
    aoDisc(x, z, 1.2 * s);
    return g;
  }
  function pyramid(x, z, w, h, mat, parent) {
    var p = cone(parent || group, w, h, 4, mat, x, h / 2 - 1.2, z);
    p.rotation.y = Math.PI / 4; p.castShadow = false; p.receiveShadow = false;
    return p;
  }
  function steppedPyramid(x, z, w, tiers, mat, stairMat) {
    var g = new THREE.Group(); g.position.set(x, -1.2, z); group.add(g);
    for (var i = 0; i < tiers; i++) {
      var tw = w * (1 - i * 0.16);
      var t = box(g, tw, w * 0.16, tw * 0.8, mat, 0, w * 0.08 + i * w * 0.16, 0);
      t.castShadow = false; t.receiveShadow = false;
    }
    var stair = box(g, w * 0.2, w * 0.16 * tiers, w * 0.34, stairMat || mat,
      0, w * 0.08 * tiers, w * 0.42);
    stair.rotation.x = -0.62; stair.castShadow = false;
    box(g, w * 0.34, w * 0.2, w * 0.3, mat, 0, w * 0.16 * tiers + w * 0.1, 0).castShadow = false;
    return g;
  }
  function godRays(color, opacity, xs) {
    (xs || [-7, 0, 7]).forEach(function (gx) {
      var ray = add(group, geo('ray', function () {
        return new THREE.ConeGeometry(3.4, 27, 18, 1, true);
      }), glow(color, opacity), gx, 12, -14, false);
      ray.rotation.z = 0.16;
    });
  }
  function garland(x1, y1, z1, x2, y2, z2, cols) { // strung marigold / lantern beads
    var n = 10;
    for (var i = 0; i <= n; i++) {
      var t = i / n, sag = Math.sin(t * Math.PI) * 0.85;
      var bead = sph(group, 0.13, std(cols[i % cols.length], 0.7, 0, cols[i % cols.length], 0.35),
        x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - sag, z1 + (z2 - z1) * t, 8);
      bead.castShadow = false;
    }
  }

  // ------------------------------------------------------------ arena props
  var PROPS = {
    sunset: function () {
      // Distant floating islets with tiny shrines (silhouette layer).
      for (var i = 0; i < 8; i++) {
        var a = i / 8 * Math.PI * 2 + 0.5, r = 46 + rnd() * 26;
        var isl = new THREE.Group();
        cyl(isl, 2.6, 1.9, 0.9, 7, rockMat, 0, 0, 0).castShadow = false;
        cone(isl, 1.9, 4.2, 7, rockMat, 0, -2.5, 0).rotation.x = Math.PI;
        if (i % 2 === 0) {
          box(isl, 0.18, 1.5, 0.18, stoneMat, -0.6, 1.15, 0);
          box(isl, 0.18, 1.5, 0.18, stoneMat, 0.6, 1.15, 0);
          box(isl, 1.7, 0.22, 0.4, stoneMat, 0, 2.0, 0);
        }
        isl.position.set(Math.cos(a) * r, -9 + rnd() * 7, Math.sin(a) * r * 0.66 - 30);
        group.add(isl); bob(isl, 0.6, 0.35, i * 1.3);
      }
    },
    olympus: function () {
      // Colonnade: extra columns + side lintels, back entablature, statues.
      var colTop = 0.82 + 4.6 * ph + 0.6;
      [-1, 1].forEach(function (s) {
        [-6.2, -0.6, 4.6].forEach(function (cz) {
          var c = new THREE.Group(); c.position.set(s * 11.6, 0, cz); group.add(c);
          plinth(c, 0, 0, 1.45);
          cyl(c, 0.34, 0.42, 4.3 * ph, 16, stoneMat, 0, 0.82 + 2.15 * ph, 0);
          cyl(c, 0.56, 0.4, 0.28, 16, stoneMat, 0, 0.82 + 4.3 * ph + 0.14, 0);
          box(c, 1.0, 0.28, 1.0, stoneMat, 0, 0.82 + 4.3 * ph + 0.42, 0);
          aoDisc(s * 11.6, cz, 1.35);
        });
        box(group, 1.05, 0.5, 12.6, stoneMat, s * 11.6, colTop + 0.25, -0.8); // side lintel
        box(group, 1.25, 0.2, 12.9, trimMat, s * 11.6, colTop + 0.6, -0.8);
        statue(s * 8.6, -8.9, 1.15, std(0xd8d2c4, 0.6), true); // winged guardians
        // Laurel wreath rings on the back pillars (ornament, off-lane).
        var wreath = torus(group, 0.52, 0.09, std(0x5c7a48, 0.9), s * 6.4, 3.6, -7.05);
        wreath.castShadow = false;
      });
      box(group, 14.2, 0.55, 1.15, stoneMat, 0, colTop + 0.28, -7.7); // back beam
      box(group, 14.6, 0.22, 1.35, trimMat, 0, colTop + 0.66, -7.7);
      // Pediment triangle over the back beam.
      var ped = cone(group, 4.6, 1.7, 3, stoneMat, 0, colTop + 1.55, -7.7);
      ped.rotation.z = Math.PI; ped.rotation.y = Math.PI / 2; ped.scale.set(1.55, 1, 0.28);
      godRays(0xffe8b8, 0.055, [-8, 0, 8]);
      // Floating gold orbs flanking the temple.
      [-1, 1].forEach(function (s) {
        for (var oi = 0; oi < 3; oi++) {
          var orb = add(group, geo('orb', function () {
            return new THREE.OctahedronGeometry(0.3, 0);
          }), std(0xe8c87a, 0.25, 0.4, 0xb8862e, 0.8, true),
            s * (9.2 + oi * 0.9), 5.8 + oi * 0.8, -7.2 + oi * 0.5, false);
          orb.scale.y = 1.7; bob(orb, 0.22, 0.9, oi * 1.3 + s);
          anim.spin.push({ mesh: orb, speed: 0.5 });
        }
      });
    },
    sea: function () {
      // Sunken ruins: broken arch, fallen column drums, coral + kelp.
      [-1, 1].forEach(function (s) {
        var archPost = cyl(group, 0.55, 0.7, 5.6, 12, stoneMat, s * 8.4, 2.6, -10.5);
        archPost.rotation.z = s * 0.05;
        plinth(group, s * 8.4, -10.5, 1.9); aoDisc(s * 8.4, -10.5, 1.7);
        for (var d = 0; d < 3; d++) { // fallen drums lying on the side floor
          var drum = cyl(group, 0.52, 0.52, 1.05, 14, stoneMat,
            s * (8.3 + d * 0.4), FLOOR_Y + 0.52, -4.6 + d * 1.35);
          drum.rotation.x = Math.PI / 2; drum.rotation.y = rnd() * 0.5;
          aoDisc(s * (8.3 + d * 0.4), -4.6 + d * 1.35, 0.95);
        }
        [[8.2, -6.6], [10.3, -0.4], [7.7, 7.0]].forEach(function (pos, idx) {
          var cx = s * pos[0], cz = pos[1];
          var cols = [0xd88a7a, 0xd8a86a, 0xb88ab0];
          for (var k = 0; k < 5; k++) {
            var coral = cone(group, 0.15 + rnd() * 0.15, 0.6 + rnd() * 1.0, 7,
              std(cols[(idx + k) % 3], 0.85, 0, 0, 0, true),
              cx + (rnd() - 0.5) * 1.1, FLOOR_Y + 0.4, cz + (rnd() - 0.5) * 1.1);
            coral.rotation.z = (rnd() - 0.5) * 0.55;
            sway(coral, 0.05, 0.8);
          }
          sph(group, 0.34, std(0xc4b498, 0.9, 0, 0, 0, true), cx, FLOOR_Y + 0.2, cz, 9).scale.y = 0.6;
          aoDisc(cx, cz, 1.0);
        });
        for (var wI = 0; wI < 6; wI++) { // kelp blades swaying
          var kelp = cone(group, 0.1, 1.9 + rnd() * 1.4, 6, std(0x3c7a5c, 0.9),
            s * (10.6 + rnd() * 0.9), FLOOR_Y + 1.0, -6 + wI * 1.9);
          kelp.rotation.z = s * 0.14;
          sway(kelp, 0.09, 0.7);
        }
      });
      var archTop = torus(group, 8.4, 0.55, stoneMat, 0, 5.4, -10.5, Math.PI * 0.62);
      archTop.rotation.z = Math.PI * 0.19;
      godRays(0x9fd8e8, 0.07, [-7, 0, 7]);
      // Caustic light patches drifting on the side floor (soft, slow).
      for (var ci3 = 0; ci3 < 8; ci3++) {
        var patch = add(group, geo('caustic', function () {
          return new THREE.CircleGeometry(1.5, 20);
        }), glow(0x8fd4e8, 0.10).clone(), (ci3 % 2 ? 1 : -1) * (7.8 + rnd() * 3),
          FLOOR_Y + 0.02, -7 + rnd() * 14, false);
        patch.rotation.x = -Math.PI / 2; patch.renderOrder = 2;
        anim.caustics.push({ mesh: patch, baseX: patch.position.x, phase: rnd() * 6.28 });
      }
      // Whale silhouette cruising far behind + fish school circling.
      var whale = new THREE.Group();
      var body = sph(whale, 3.2, std(0x1c3c50, 0.9), 0, 0, 0, 16);
      body.scale.set(2.4, 0.72, 0.8); body.castShadow = false;
      var tail = cone(whale, 1.7, 3.4, 6, std(0x1c3c50, 0.9), -8.6, 0.4, 0);
      tail.rotation.z = Math.PI / 2.3; tail.scale.z = 0.22; tail.castShadow = false;
      var fin = cone(whale, 0.9, 2.6, 6, std(0x1c3c50, 0.9), 1.5, -1.6, 1.6);
      fin.rotation.x = 0.9; fin.scale.z = 0.2; fin.castShadow = false;
      whale.position.set(0, 7.5, -42);
      group.add(whale);
      anim.whale = { mesh: whale, tail: tail };
      var fish = new THREE.Group();
      for (var fi2 = 0; fi2 < 16; fi2++) {
        var f = cone(fish, 0.13, 0.55, 5, std(0x9fc8d8, 0.6, 0.3),
          Math.cos(fi2 * 2.4) * (3 + (fi2 % 5)), (fi2 % 7) * 0.5 - 1.5,
          Math.sin(fi2 * 2.4) * (3 + (fi2 % 5)));
        f.rotation.z = -Math.PI / 2; f.castShadow = false;
      }
      fish.position.set(-16, 5.5, -24);
      group.add(fish);
      anim.fish = fish;
    },
    underworld: function () {
      // Black river channel ringing the deck + ferry drifting behind.
      var riverTex = cnv(256, 64, function (g, w, h) {
        g.fillStyle = '#0a2018'; g.fillRect(0, 0, w, h);
        for (var i = 0; i < 40; i++) {
          g.strokeStyle = 'rgba(120,230,170,' + (0.1 + rnd() * 0.25) + ')';
          g.lineWidth = 1.5 + rnd() * 2; g.beginPath();
          var y = rnd() * h; g.moveTo(rnd() * w * 0.5, y);
          g.lineTo(w * 0.5 + rnd() * w * 0.5, y + rnd() * 6 - 3); g.stroke();
        }
      });
      riverTex.wrapS = riverTex.wrapT = THREE.RepeatWrapping;
      riverTex.repeat.set(10, 1);
      var river = add(group, geo('river', function () {
        return new THREE.TorusGeometry(16.4, 1.5, 8, 64);
      }), new THREE.MeshStandardMaterial({
        map: riverTex, roughness: 0.3, emissive: 0x14503a, emissiveIntensity: 0.5
      }), 0, -2.7, -2, false);
      river.rotation.x = Math.PI / 2; river.scale.z = 0.32;
      anim.flow = { tex: riverTex, mesh: null, speed: 0.014 };
      // Ferry of Charon: hull, mast, lantern, drifting on the back channel.
      var ferry = new THREE.Group();
      var hull = box(ferry, 5.6, 0.9, 1.7, std(0x3c322a, 0.9), 0, 0, 0);
      hull.castShadow = false;
      cone(ferry, 0.85, 1.8, 4, std(0x3c322a, 0.9), 3.4, 0.25, 0).rotation.z = -Math.PI / 2.4;
      cone(ferry, 0.85, 1.8, 4, std(0x3c322a, 0.9), -3.4, 0.25, 0).rotation.z = Math.PI / 2.4;
      cyl(ferry, 0.07, 0.09, 3.2, 8, std(0x2c2620, 0.95), 0.4, 1.9, 0).castShadow = false;
      var fl2 = sph(ferry, 0.24, std(0xb8ffd8, 0.4, 0, 0x4fe88a, 1.0), 0.4, 3.3, 0, 10);
      fl2.castShadow = false; anim.flames.push(fl2);
      ferry.position.set(-9, -1.9, -17.5);
      group.add(ferry);
      anim.drift.push({ mesh: ferry, baseX: -9, range: 17, speed: 0.006, phase: 0 });
      bob(ferry, 0.14, 0.6, 1);
      // Gates of the dead: wide pylon frame behind, lintel high above labels.
      [-1, 1].forEach(function (s) {
        plinth(group, s * 8.2, -11.2, 2.1); aoDisc(s * 8.2, -11.2, 1.9);
        var pylon = cyl(group, 0.75, 1.05, 7.6, 4, std(0x22282a, 0.95), s * 8.2, 0.71 + 3.8, -11.2);
        pylon.rotation.y = Math.PI / 4;
        cone(group, 0.85, 0.9, 4, trimMat, s * 8.2, 0.71 + 8.05, -11.2).rotation.y = Math.PI / 4;
        deadTree(s * 10.6, -5.4, 1.15);
        deadTree(s * 9.4, 6.9, 0.9);
        // Obol coins scattered at the shore sides (small gold discs).
        for (var cn = 0; cn < 9; cn++) {
          var coin = cyl(group, 0.17, 0.17, 0.045, 14,
            std(0xc8a24e, 0.35, 0.8, 0x4a3208, 0.3),
            s * (7.7 + rnd() * 2.6), FLOOR_Y + 0.05, -6.5 + rnd() * 13);
          coin.rotation.y = rnd() * 3; coin.castShadow = false;
        }
      });
      box(group, 18.4, 0.7, 1.2, std(0x22282a, 0.95), 0, 8.55, -11.2);
      box(group, 18.8, 0.2, 1.4, trimMat, 0, 9.0, -11.2);
      // Stalactites high at back/sides, never over the lanes.
      for (var sti = 0; sti < 24; sti++) {
        var sa3 = sti / 24 * Math.PI * 2;
        if (Math.sin(sa3) > 0.5) continue;
        var sr = 17 + rnd() * 7;
        var stal = cone(group, 0.9 + rnd() * 1.3, 4.5 + rnd() * 4.5, 7, rockMat,
          Math.cos(sa3) * sr, 12 + rnd() * 3, Math.sin(sa3) * sr * 0.8 - 5);
        stal.rotation.x = Math.PI; stal.castShadow = false;
      }
      // Soul wisps: soft orbs wandering the sides.
      [-1, 1].forEach(function (s) {
        for (var wi = 0; wi < 3; wi++) {
          var wisp = sph(group, 0.2, glow(0x8affc0, 0.5),
            s * (8.6 + wi * 1.1), 2.4 + wi * 0.9, -6 + wi * 4.5, 10);
          wisp.castShadow = false;
          bob(wisp, 0.45, 0.55, wi * 2 + s);
        }
      });
    },
    volcano: function () {
      // Lava channels in the gaps BETWEEN lane strips + side cracks.
      [-2.45, 2.45].forEach(function (gx) {
        var ch = box(group, 0.42, 0.05, 12.4, glow(0xff7a2e, 0.55), gx, FLOOR_Y + 0.03, -0.4);
        ch.castShadow = false; ch.receiveShadow = false; ch.renderOrder = 2;
        var bank1 = box(group, 0.14, 0.12, 12.4, rockMat, gx - 0.3, FLOOR_Y + 0.05, -0.4);
        var bank2 = box(group, 0.14, 0.12, 12.4, rockMat, gx + 0.3, FLOOR_Y + 0.05, -0.4);
        bank1.castShadow = bank2.castShadow = false;
      });
      [-1, 1].forEach(function (s) {
        for (var li = 0; li < 9; li++) {
          var crack = box(group, 0.09, 0.03, 0.9 + rnd() * 1.7, glow(0xff7a2e, 0.5),
            s * (7.6 + rnd() * 3.4), FLOOR_Y + 0.025, -7.5 + rnd() * 14.5);
          crack.rotation.y = rnd() * 1.4 - 0.7;
          crack.castShadow = false; crack.renderOrder = 2;
        }
        // Obsidian spike clusters at the sides.
        [[8.6, -6.2], [10.4, 0.6], [8.2, 7.0]].forEach(function (pos) {
          plinth(group, s * pos[0], pos[1], 1.5, rockMat);
          aoDisc(s * pos[0], pos[1], 1.35);
          for (var k = 0; k < 4; k++) {
            var spike = cone(group, 0.3 + rnd() * 0.24, 1.3 + rnd() * 1.7, 5,
              std(0x2a222e, 0.35, 0.2, 0x2c1006, 0.3, true),
              s * pos[0] + (rnd() - 0.5) * 0.9, 0.71 + 0.8, pos[1] + (rnd() - 0.5) * 0.9);
            spike.rotation.z = (rnd() - 0.5) * 0.4;
          }
        });
        // Basalt columns (hexagonal, Giant's-Causeway-like) at back corners.
        for (var bc = 0; bc < 5; bc++) {
          cyl(group, 0.42, 0.46, 1.2 + bc * 0.55, 6, rockMat,
            s * (9.6 + (bc % 3) * 0.85), FLOOR_Y + 0.6 + bc * 0.27, -8.6 + Math.floor(bc / 3) * 0.9);
        }
      });
      // Distant volcano cone with soft smoke plume.
      var volc = cone(group, 17, 19, 9, std(0x3a2c30, 1, 0, 0, 0, true), -30, 6.5, -58);
      volc.castShadow = false;
      cone(group, 5.5, 4, 9, glow(0xff7a2e, 0.35), -30, 15.2, -58).castShadow = false;
      for (var sm = 0; sm < 6; sm++) {
        var puff = new THREE.Sprite(cloudMat);
        puff.position.set(-30 + sm * 2.4, 18 + sm * 2.2, -58);
        puff.scale.set(13 + sm * 3.5, 7 + sm * 1.8, 1);
        group.add(puff);
        anim.drift.push({ mesh: puff, baseX: puff.position.x, range: 5, speed: 0.01, phase: sm });
      }
    },
    norse: function () {
      // Bifrost: soft rainbow arc behind (muted bands, no harsh glow).
      var cols = [0xc86a6a, 0xd8a86a, 0xd8d88a, 0x7ab87a, 0x6a9ac8, 0x8a7ac0];
      cols.forEach(function (c, i) {
        var arc = torus(group, 30 - i * 1.15, 0.52, glow(c, 0.34), 0, -3, -46, Math.PI);
        arc.castShadow = false;
      });
      [-1, 1].forEach(function (s) {
        // Runestone with carved band, on plinth.
        plinth(group, s * 8.8, -6.8, 1.5); aoDisc(s * 8.8, -6.8, 1.35);
        var rs = box(group, 1.05, 2.5, 0.55, std(0x6a7684, 0.95), s * 8.8, 0.71 + 1.25, -6.8);
        rs.rotation.z = s * -0.04;
        var bandR = torus(group, 0.42, 0.05, glow(0x9fd0e8, 0.5), s * 8.8, 2.35, -6.48);
        bandR.castShadow = false;
        pine(s * 10.7, -1.2, 1.15, true);
        pine(s * 9.2, 6.8, 0.95, true);
        // Shield disc leaning on the side pillar plinth.
        var shield = cyl(group, 0.62, 0.62, 0.09, 20, std(0x8a5c3c, 0.8), s * 9.1, 0.85, 2.9);
        shield.rotation.x = Math.PI / 2 - 0.28;
        sph(group, 0.18, trimMat, s * 9.1, 0.92, 3.18, 10);
      });
      // World-tree silhouette far behind.
      cyl(group, 1.6, 2.6, 17, 8, std(0x3c4a44, 1), 19, 6, -52).castShadow = false;
      [[19, 17, -52, 8], [13, 14.5, -50, 5.5], [25, 14.5, -50, 5.5]].forEach(function (o) {
        var c = sph(group, o[3], std(0x44584c, 1, 0, 0, 0, true), o[0], o[1], o[2], 10);
        c.scale.y = 0.72; c.castShadow = false;
      });
    },
    egyptian: function () {
      pyramid(-19, -44, 15, 17, std(0xc4a06e, 1, 0, 0, 0, true));
      pyramid(15, -50, 19, 22, std(0xb89464, 1, 0, 0, 0, true));
      pyramid(30, -40, 10, 11, std(0xc4a06e, 1, 0, 0, 0, true));
      // Sun disc with wings over the back centre.
      var sunDisc = cyl(group, 1.7, 1.7, 0.3, 28, std(0xe0aa4e, 0.4, 0.6, 0x8a5a10, 0.5), 0, 9.6, -14);
      sunDisc.rotation.x = Math.PI / 2; sunDisc.castShadow = false;
      [-1, 1].forEach(function (s) {
        var wing = box(group, 4.6, 0.5, 0.18, std(0xc8a24e, 0.55, 0.5), s * 3.9, 9.5, -14);
        wing.rotation.z = s * -0.16; wing.castShadow = false;
        obelisk(s * 8.4, -9.2, 1.15, stoneMat);
        // Sphinx-like guardian (abstract): body, paws, head with nemes stripes.
        var g = new THREE.Group(); g.position.set(s * 9.6, 0, 6.6); group.add(g);
        plinth(g, 0, 0, 2.2);
        box(g, 0.95, 0.85, 2.1, std(0xc4a06e, 0.95), 0, 1.15, -0.2);
        box(g, 0.34, 0.4, 1.1, std(0xc4a06e, 0.95), -0.32, 0.92, 1.05);
        box(g, 0.34, 0.4, 1.1, std(0xc4a06e, 0.95), 0.32, 0.92, 1.05);
        sph(g, 0.42, std(0xc4a06e, 0.95), 0, 2.05, 0.75, 12);
        cone(g, 0.62, 0.85, 4, std(0x3c5a8a, 0.8), 0, 2.2, 0.62).rotation.y = Math.PI / 4;
        aoDisc(s * 9.6, 6.6, 1.8);
        palm(s * 10.8, -3.4, 1.0);
        // Papyrus reeds at the side edge.
        for (var rd = 0; rd < 6; rd++) {
          var reed = cyl(group, 0.035, 0.05, 1.7 + rnd() * 0.7, 6, std(0x5c8a4c, 0.9),
            s * (11.3 + rnd() * 0.5), FLOOR_Y + 0.95, 1.5 + rd * 0.75);
          sway(reed, 0.05, 0.8);
          cone(group, 0.14, 0.4, 7, std(0x8a9a4c, 0.9),
            reed.position.x, FLOOR_Y + 1.95 + rnd() * 0.5, reed.position.z);
        }
      });
      // Nile strip behind the deck with a felucca sail.
      var nile = box(group, 90, 0.15, 9, std(0x2e7a9a, 0.3, 0.1, 0x12455c, 0.4), 0, -1.5, -19);
      nile.castShadow = false;
      var boat = new THREE.Group(); boat.position.set(13, -1.3, -19); group.add(boat);
      box(boat, 4.4, 0.6, 1.2, std(0x6a4c34, 0.9), 0, 0, 0).castShadow = false;
      cyl(boat, 0.06, 0.08, 4.4, 8, std(0x5c4230, 0.9), 0, 2.2, 0).castShadow = false;
      var sail = cone(boat, 1.9, 3.8, 3, std(0xf0e6d2, 0.9), 0.7, 2.5, 0);
      sail.scale.z = 0.12; sail.rotation.z = 0.35; sail.castShadow = false;
      anim.drift.push({ mesh: boat, baseX: 13, range: 15, speed: 0.005, phase: 2 });
      bob(boat, 0.12, 0.55, 0);
    },
    japanese: function () {
      // Torii gate behind (vermillion, canonical double lintel + kasagi curve).
      var verm = std(0xa83c30, 0.75);
      [-1, 1].forEach(function (s) {
        plinth(group, s * 6.9, -11.6, 1.7); aoDisc(s * 6.9, -11.6, 1.55);
        cyl(group, 0.42, 0.5, 7.4, 14, verm, s * 6.9, 0.71 + 3.7, -11.6);
        cyl(group, 0.52, 0.52, 0.35, 14, std(0x3c3436, 0.9), s * 6.9, 0.9, -11.6);
        leafTree(s * 10.4, -5.2, 1.2, 0xd8a8bc, 0x4c3a34); // sakura
        leafTree(s * 9.0, 6.9, 0.95, 0xe0b4c6, 0x4c3a34);
        // Bamboo cluster.
        for (var bm = 0; bm < 6; bm++) {
          var stalk = cyl(group, 0.07, 0.09, 3.4 + rnd() * 1.4, 8, std(0x6a9a5c, 0.85),
            s * (11.2 + rnd() * 0.7), FLOOR_Y + 1.9, 0.6 + bm * 0.55);
          sway(stalk, 0.03, 0.7);
          torus(group, 0.085, 0.02, std(0x4c7a42, 0.85),
            stalk.position.x, FLOOR_Y + 1.6, stalk.position.z).rotation.x = Math.PI / 2;
        }
      });
      var kasagi = box(group, 17.6, 0.62, 0.85, verm, 0, 8.75, -11.6);
      kasagi.rotation.z = 0.0;
      [-1, 1].forEach(function (s) { // upturned kasagi ends
        var tip = box(group, 1.7, 0.5, 0.8, verm, s * 9.2, 8.95, -11.6);
        tip.rotation.z = s * 0.22;
      });
      box(group, 15.4, 0.45, 0.6, verm, 0, 7.35, -11.6); // nuki (lower lintel)
      box(group, 0.5, 1.1, 0.5, verm, 0, 8.05, -11.6); // gakuzuka centre post
      // Five-storey pagoda silhouette far left-back.
      var pag = new THREE.Group(); pag.position.set(-24, -1.2, -38); group.add(pag);
      for (var lv = 0; lv < 5; lv++) {
        var w = 6.4 - lv * 0.95;
        box(pag, w * 0.62, 1.7, w * 0.62, std(0xe4d8c8, 0.9), 0, 0.85 + lv * 2.35, 0).castShadow = false;
        cone(pag, w * 0.78, 1.15, 4, std(0x4c4a56, 0.9), 0, 2.25 + lv * 2.35, 0)
          .rotation.y = Math.PI / 4;
      }
      cyl(pag, 0.09, 0.09, 2.4, 8, trimMat, 0, 13.2, 0).castShadow = false;
      // Mt Fuji-like snow cone far right-back.
      cone(group, 17, 13, 24, std(0x7a8aa8, 1), 27, 5.2, -52).castShadow = false;
      cone(group, 6.2, 4.8, 24, std(0xf2f5fa, 0.95), 27, 9.4, -52).castShadow = false;
    },
    hindu: function () {
      // Temple shikhara towers (stacked, tapering) behind.
      [-13, 0, 13].forEach(function (tx, ti) {
        var tiers = ti === 1 ? 7 : 5, tw = ti === 1 ? 7.5 : 5.6;
        var g = new THREE.Group(); g.position.set(tx, -1.2, -30 - (ti === 1 ? 4 : 0)); group.add(g);
        for (var i = 0; i < tiers; i++) {
          var w = tw * (1 - i * 0.13);
          box(g, w, 1.5, w * 0.85, std(0xb08a68, 0.95), 0, 0.75 + i * 1.5, 0).castShadow = false;
          box(g, w * 1.06, 0.22, w * 0.9, trimMat, 0, 1.55 + i * 1.5, 0).castShadow = false;
        }
        sph(g, 0.7, trimMat, 0, tiers * 1.5 + 0.6, 0, 12).castShadow = false;
        cone(g, 0.35, 1.3, 10, trimMat, 0, tiers * 1.5 + 1.6, 0).castShadow = false;
      });
      [-1, 1].forEach(function (s) {
        statue(s * 9.4, -8.8, 1.05, std(0xc8a888, 0.8), false);
        leafTree(s * 10.6, -1.6, 1.05, 0x5c8a4c); // banyan-like canopy
        // Lotus pond discs at side edge with pink buds.
        var pond = cyl(group, 1.5, 1.6, 0.16, 20, std(0x3c7a8a, 0.3, 0.1, 0x16404c, 0.4),
          s * 10.2, FLOOR_Y + 0.08, 3.4);
        pond.castShadow = false;
        for (var lt = 0; lt < 5; lt++) {
          var pad = cyl(group, 0.34, 0.34, 0.05, 12, std(0x4c8a54, 0.9),
            s * 10.2 + (rnd() - 0.5) * 1.7, FLOOR_Y + 0.19, 3.4 + (rnd() - 0.5) * 1.7);
          pad.castShadow = false;
        }
        cone(group, 0.17, 0.42, 8, std(0xd88aa8, 0.8), s * 10.2, FLOOR_Y + 0.45, 3.4);
        // Hanging temple bells under the back pillars.
        var bell = cone(group, 0.3, 0.55, 12, trimMat, s * 6.4, 4.35, -7.0);
        bell.rotation.x = Math.PI; sway(bell, 0.05, 0.9);
      });
      // Marigold garlands strung between side pillars (rich, off-lane).
      garland(-9.8, 5.5, -3.2, -10.0, 3.6, 1.8, [0xd88a3c, 0xe0b84e, 0xc86a4c]);
      garland(9.8, 5.5, -3.2, 10.0, 3.6, 1.8, [0xd88a3c, 0xe0b84e, 0xc86a4c]);
      garland(-6.4, 5.9, -7.7, 6.4, 5.9, -7.7, [0xd88a3c, 0xe0b84e]);
      // River ghat steps behind.
      for (var gs = 0; gs < 3; gs++)
        box(group, 30, 0.4, 1.4, stoneMat, 0, -0.5 - gs * 0.42, -13.4 - gs * 1.35).castShadow = false;
      box(group, 80, 0.15, 10, std(0x3c7a8a, 0.3, 0.1, 0x16404c, 0.35), 0, -1.85, -21).castShadow = false;
    },
    chinese: function () {
      // Tiered pagoda + pavilion roofs behind; red lanterns; cloud swirls.
      var pag = new THREE.Group(); pag.position.set(0, -1.2, -34); group.add(pag);
      for (var lv = 0; lv < 4; lv++) {
        var w = 9.5 - lv * 1.7;
        box(pag, w * 0.6, 2.0, w * 0.6, std(0xe0d4c0, 0.9), 0, 1 + lv * 2.9, 0).castShadow = false;
        var roof = cone(pag, w * 0.82, 1.5, 4, std(0x3e5c5a, 0.85), 0, 2.7 + lv * 2.9, 0);
        roof.rotation.y = Math.PI / 4; roof.castShadow = false;
      }
      sph(pag, 0.55, trimMat, 0, 12.6, 0, 12).castShadow = false;
      [-1, 1].forEach(function (s) {
        // Moon gate (circular portal) at back corners.
        plinth(group, s * 9.8, -9.4, 1.6); aoDisc(s * 9.8, -9.4, 1.45);
        var gate = torus(group, 1.85, 0.24, std(0xe4dcc8, 0.85), s * 9.8, 2.85, -9.4);
        gate.castShadow = true;
        torus(group, 1.85, 0.07, trimMat, s * 9.8, 2.85, -9.16).castShadow = false;
        pine(s * 10.8, 0.4, 1.0, false);
        // Hanging red lanterns from side pillar line.
        for (var ln = 0; ln < 3; ln++) {
          var lx = s * (9.9 - ln * 0.15), lz = -2.2 + ln * 2.1, ly = 4.3 - ln * 0.55;
          cyl(group, 0.025, 0.025, 0.7, 6, std(0x3c3436, 0.9), lx, ly + 0.62, lz).castShadow = false;
          var lant = sph(group, 0.42, std(0xc85a4c, 0.7, 0, 0x9a3428, 0.55), lx, ly, lz, 14);
          lant.scale.y = 0.82; lant.castShadow = false;
          anim.flames.push(lant); bob(lant, 0.06, 0.8, ln + s);
          cyl(group, 0.2, 0.2, 0.09, 12, trimMat, lx, ly + 0.38, lz).castShadow = false;
        }
        // Stylised cloud swirl (spiral torus arc) floating at side.
        var swirl = torus(group, 1.15, 0.2, std(0xf4f8f4, 0.95), s * 12.6, 4.6, -6.5, Math.PI * 1.5);
        swirl.castShadow = false; bob(swirl, 0.25, 0.5, s * 2);
        anim.spin.push({ mesh: swirl, speed: 0.12 });
      });
      // Jade-green mountain cones far behind.
      [[-26, -48, 13, 15], [24, -52, 16, 18], [38, -42, 10, 11]].forEach(function (o) {
        cone(group, o[2], o[3], 9, std(0x5c7f72, 1, 0, 0, 0, true), o[0], o[3] / 2 - 2, o[1])
          .castShadow = false;
      });
    },
    'aztec-maya': function () {
      steppedPyramid(0, -34, 24, 5, std(0xb09a72, 1), std(0x8a7a5c, 1));
      steppedPyramid(-27, -40, 13, 4, std(0xa08a66, 1));
      steppedPyramid(27, -40, 13, 4, std(0xa08a66, 1));
      // Calendar stone disc floating over the pyramid stair.
      var cal = cyl(group, 3.1, 3.1, 0.5, 28, std(0xc8b088, 0.9), 0, 12.6, -31);
      cal.rotation.x = Math.PI / 2 - 0.18; cal.castShadow = false;
      var calRing = torus(group, 2.35, 0.16, trimMat, 0, 12.72, -30.62);
      calRing.rotation.x = -0.18; calRing.castShadow = false;
      sph(group, 0.85, std(0xd8c098, 0.9), 0, 12.8, -30.55, 14).castShadow = false;
      [-1, 1].forEach(function (s) {
        // Ballcourt-style ring on a side wall stub.
        box(group, 0.7, 3.1, 3.4, stoneMat, s * 11.2, 0.71 + 1.55, -4.6);
        plinth(group, s * 11.2, -4.6, 1.6); aoDisc(s * 11.2, -4.6, 1.4);
        var ring = torus(group, 0.55, 0.13, stoneMat, s * 10.75, 3.6, -4.6);
        ring.rotation.y = Math.PI / 2;
        leafTree(s * 10.2, 2.6, 1.15, 0x4c7a44); // jungle canopy
        leafTree(s * 8.8, 7.1, 0.9, 0x5c8a4c);
        // Jade + obsidian offering bowls.
        cyl(group, 0.55, 0.34, 0.42, 14, std(0x3c8a72, 0.45, 0.15), s * 8.1, FLOOR_Y + 0.65, -7.6);
        plinth(group, s * 8.1, -7.6, 1.15); aoDisc(s * 8.1, -7.6, 1.05);
        sph(group, 0.3, std(0x2a222e, 0.35, 0.2), s * 8.1, FLOOR_Y + 1.0, -7.6, 10);
      });
    },
    celtic: function () {
      // Standing-stone arc behind + trilithons; misty green hills.
      for (var i = 0; i < 9; i++) {
        var a = Math.PI * (0.12 + i * 0.095);
        var sx = Math.cos(a) * 21, sz = -Math.sin(a) * 17 - 6;
        var stone = box(group, 1.7, 5.2 + (i % 3), 1.0, std(0x707a72, 1), sx, 1.6, sz);
        stone.rotation.y = -a + Math.PI / 2; stone.rotation.z = (rnd() - 0.5) * 0.06;
        stone.castShadow = false;
        if (i % 3 === 1) {
          var lintel = box(group, 4.4, 0.85, 1.1, std(0x707a72, 1), sx, 5.6 + (i % 3), sz);
          lintel.rotation.y = -a + Math.PI / 2; lintel.castShadow = false;
        }
      }
      [[-30, -44, 17], [28, -48, 20], [0, -58, 24]].forEach(function (o) {
        var hill = sph(group, o[2], std(0x4c6a52, 1, 0, 0, 0, true), o[0], -o[2] * 0.55, o[1], 14);
        hill.castShadow = false;
      });
      [-1, 1].forEach(function (s) {
        leafTree(s * 10.5, -4.4, 1.2, 0x4c7a4c); // oak
        leafTree(s * 9.2, 6.8, 0.95, 0x5c8a54);
        // Cauldron on a tripod at the side.
        plinth(group, s * 8.3, 0.8, 1.3); aoDisc(s * 8.3, 0.8, 1.2);
        var pot = sph(group, 0.58, std(0x3c3a3e, 0.55, 0.6), s * 8.3, 1.25, 0.8, 14);
        pot.scale.y = 0.85;
        var brew = cyl(group, 0.48, 0.48, 0.07, 16, glow(0x7ac88a, 0.45), s * 8.3, 1.68, 0.8);
        brew.castShadow = false; anim.flames.push(brew);
        // Knot-work ring ornament on side floor.
        var knot = torus(group, 0.85, 0.07, trimMat, s * 8.6, FLOOR_Y + 0.06, -7.4);
        knot.rotation.x = Math.PI / 2; knot.castShadow = false;
        torus(group, 0.5, 0.06, trimMat, s * 8.6, FLOOR_Y + 0.06, -7.4)
          .rotation.x = Math.PI / 2;
      });
    },
    mesopotamian: function () {
      // Ziggurat: three receding tiers + shrine, triple stair.
      var zig = new THREE.Group(); zig.position.set(0, -1.2, -36); group.add(zig);
      [[26, 4.2], [19, 3.8], [13, 3.4]].forEach(function (t, i) {
        box(zig, t[0], t[1], t[0] * 0.72, std(0xb08a62, 1), 0, t[1] / 2 + i * 3.9, 0)
          .castShadow = false;
        box(zig, t[0] * 1.02, 0.35, t[0] * 0.74, trimMat, 0, t[1] + i * 3.9, 0)
          .castShadow = false;
      });
      box(zig, 6.5, 3.2, 5, std(0xc8a878, 1), 0, 13.4, 0).castShadow = false;
      cone(zig, 3.4, 2.2, 4, trimMat, 0, 16.1, 0).rotation.y = Math.PI / 4;
      var stair = box(zig, 4.2, 11.5, 7, std(0x9a7a56, 1), 0, 5.4, 11.5);
      stair.rotation.x = -0.72; stair.castShadow = false;
      [-1, 1].forEach(function (s) {
        // Lamassu-like guardian (abstract): bull body, wing, human head.
        var g = new THREE.Group(); g.position.set(s * 9.4, 0, -8.6); group.add(g);
        plinth(g, 0, 0, 2.3);
        box(g, 1.0, 1.05, 2.3, std(0xc0a078, 0.95), 0, 1.45, -0.2);
        box(g, 0.36, 1.0, 0.4, std(0xc0a078, 0.95), -0.34, 0.95, 0.95);
        box(g, 0.36, 1.0, 0.4, std(0xc0a078, 0.95), 0.34, 0.95, 0.95);
        sph(g, 0.44, std(0xc0a078, 0.95), 0, 2.55, 0.85, 12);
        cyl(g, 0.3, 0.42, 0.6, 10, trimMat, 0, 3.05, 0.85); // crown
        var wing = cone(g, 0.5, 2.4, 6, std(0xb89468, 0.95), s * 0.72, 2.4, -0.5);
        wing.rotation.z = s * 0.5; wing.scale.z = 0.3;
        aoDisc(s * 9.4, -8.6, 1.9);
        // Hanging-garden tier with greenery at the side.
        box(group, 2.6, 0.5, 2.6, stoneMat, s * 10.6, 1.0, 3.2);
        box(group, 2.0, 0.5, 2.0, stoneMat, s * 10.6, 1.85, 3.2);
        box(group, 1.4, 0.5, 1.4, stoneMat, s * 10.6, 2.7, 3.2);
        plinth(group, s * 10.6, 3.2, 2.4); aoDisc(s * 10.6, 3.2, 2.0);
        [[2.6, 1.35], [2.0, 2.2], [1.4, 3.05]].forEach(function (t) {
          var bush = sph(group, t[0] * 0.42, std(0x5c8a4c, 0.95, 0, 0, 0, true),
            s * 10.6, t[1], 3.2, 10);
          bush.scale.y = 0.55;
        });
        palm(s * 10.9, -3.0, 0.95);
      });
      // Euphrates strip + reed marsh behind.
      box(group, 84, 0.15, 8, std(0x2e6a8a, 0.3, 0.1, 0x103c50, 0.4), 0, -1.6, -18).castShadow = false;
    },
    slavic: function () {
      [-1, 1].forEach(function (s) {
        pine(s * 10.8, -5.6, 1.25, true);
        pine(s * 9.4, -0.4, 1.0, true);
        pine(s * 10.4, 5.4, 1.1, true);
        // Carved wooden idol post (abstract geometric carving, no face).
        plinth(group, s * 8.4, -8.4, 1.4); aoDisc(s * 8.4, -8.4, 1.3);
        cyl(group, 0.34, 0.44, 3.6, 10, std(0x6a4c34, 0.95), s * 8.4, 0.71 + 1.8, -8.4);
        cone(group, 0.55, 0.8, 8, std(0x8a5c3c, 0.9), s * 8.4, 0.71 + 4.0, -8.4);
        [1.5, 2.4, 3.3].forEach(function (hy) {
          torus(group, 0.4, 0.05, std(0xc8a24e, 0.6, 0.4), s * 8.4, hy, -8.4)
            .rotation.x = Math.PI / 2;
        });
        // Firebird feather: soft glowing plume ornament.
        var feather = cone(group, 0.22, 1.5, 6, glow(0xffb45e, 0.5), s * 8.6, 3.4, 2.2);
        feather.rotation.z = s * 0.5; feather.castShadow = false;
        bob(feather, 0.18, 0.8, s * 2);
      });
      // Log izba silhouette far back-left, snowy roof, warm window.
      var hut = new THREE.Group(); hut.position.set(-22, -1.2, -34); hut.rotation.y = 0.4; group.add(hut);
      box(hut, 7, 3.6, 5.5, std(0x6a4c34, 1), 0, 1.8, 0).castShadow = false;
      var roof = cone(hut, 5.6, 2.8, 4, std(0xe8eef4, 0.95), 0, 5.0, 0);
      roof.rotation.y = Math.PI / 4; roof.scale.z = 0.78; roof.castShadow = false;
      box(hut, 1.1, 1.1, 0.15, std(0xffd98a, 0.6, 0, 0xd88a2e, 0.9), 1.4, 1.9, 2.8).castShadow = false;
      // Frozen river + pine forest silhouette behind.
      box(group, 90, 0.15, 10, std(0xa8c8dc, 0.35, 0.1), 0, -1.7, -20).castShadow = false;
      for (var pf = 0; pf < 14; pf++) {
        var px = -42 + pf * 6.4 + rnd() * 3;
        if (Math.abs(px) < 9) continue;
        cone(group, 2.6 + rnd() * 1.6, 8 + rnd() * 5, 8, std(0x33503e, 1),
          px, 3.2, -30 - rnd() * 9).castShadow = false;
      }
      // Aurora ribbons (very soft, slow) high behind.
      [0x7ad8a8, 0x8ab8e8].forEach(function (c, i) {
        var rib = torus(group, 52 - i * 7, 1.6, glow(c, 0.10), 0, 6 + i * 5, -72, Math.PI * 0.7);
        rib.rotation.z = Math.PI * 0.15; rib.castShadow = false;
        bob(rib, 1.2, 0.18, i * 2);
      });
    },
    polynesian: function () {
      [-1, 1].forEach(function (s) {
        palm(s * 10.6, -4.8, 1.15);
        palm(s * 9.2, 1.6, 0.95);
        palm(s * 10.2, 6.8, 1.05);
        // Carved voyaging post: geometric bands only (respectful, no tiki face).
        plinth(group, s * 8.5, -8.5, 1.4, std(0xd8c098, 1)); aoDisc(s * 8.5, -8.5, 1.3);
        cyl(group, 0.32, 0.42, 3.8, 10, std(0x7a5638, 0.9), s * 8.5, 0.71 + 1.9, -8.5);
        [1.4, 2.2, 3.0, 3.8].forEach(function (hy, i) {
          torus(group, 0.4 - i * 0.02, 0.055,
            std(i % 2 ? 0xd8c098 : 0xa83c30, 0.8), s * 8.5, hy, -8.5).rotation.x = Math.PI / 2;
        });
        cone(group, 0.5, 0.7, 8, std(0x8a6c4c, 0.9), s * 8.5, 0.71 + 4.15, -8.5);
        // Shell + coral ornaments on the sand edge.
        for (var sh = 0; sh < 5; sh++) {
          var shell = sph(group, 0.2, std(0xf0e2d2, 0.7),
            s * (8.0 + rnd() * 2.4), FLOOR_Y + 0.12, -5 + rnd() * 11, 9);
          shell.scale.y = 0.45; shell.castShadow = false;
        }
      });
      // Outrigger canoe on the lagoon behind, crab-claw sail.
      var canoe = new THREE.Group(); canoe.position.set(-12, -2.1, -19); group.add(canoe);
      var hull2 = box(canoe, 6.4, 0.65, 1.0, std(0x7a5638, 0.9), 0, 0, 0);
      hull2.castShadow = false;
      cone(canoe, 0.5, 1.7, 4, std(0x7a5638, 0.9), 3.9, 0.3, 0).rotation.z = -Math.PI / 2.3;
      box(canoe, 0.16, 0.16, 2.6, std(0x6a4c34, 0.9), -1.2, 0.45, 1.4).castShadow = false;
      box(canoe, 0.16, 0.16, 2.6, std(0x6a4c34, 0.9), 1.4, 0.45, 1.4).castShadow = false;
      cyl(canoe, 0.22, 0.22, 4.6, 8, std(0x8a6c4c, 0.9), 0, 0.1, 2.7).rotation.z = Math.PI / 2;
      cyl(canoe, 0.06, 0.08, 4.8, 8, std(0x5c4230, 0.9), 0.2, 2.6, 0).castShadow = false;
      var sail2 = cone(canoe, 2.0, 4.2, 3, std(0xe8dcc2, 0.9), 1.0, 2.8, 0);
      sail2.scale.z = 0.1; sail2.rotation.z = 0.5; sail2.castShadow = false;
      anim.drift.push({ mesh: canoe, baseX: -12, range: 16, speed: 0.005, phase: 4 });
      bob(canoe, 0.13, 0.5, 2);
      // Star-compass disc on the back floor edge + distant island cones.
      var compass = cyl(group, 1.6, 1.6, 0.1, 24, std(0xd8c098, 0.9), 0, FLOOR_Y + 0.06, -9.6);
      compass.castShadow = false;
      for (var cp = 0; cp < 8; cp++) {
        var spike2 = cone(group, 0.16, 1.25, 4, trimMat,
          Math.cos(cp * Math.PI / 4) * 0.95, FLOOR_Y + 0.14, -9.6 + Math.sin(cp * Math.PI / 4) * 0.95);
        spike2.rotation.x = Math.PI / 2; spike2.rotation.z = -cp * Math.PI / 4;
        spike2.castShadow = false;
      }
      [[-34, -46, 12, 7], [30, -50, 15, 9], [44, -38, 9, 5.5]].forEach(function (o) {
        cone(group, o[2], o[3], 10, std(0x4c7a62, 1, 0, 0, 0, true), o[0], o[3] / 2 - 2.6, o[1])
          .castShadow = false;
      });
    }
  };
  (PROPS[P.id] || function () {})();

  // ------------------------------------------------------------ lanes
  function textSprite(txt, fg, bg, scale, depthTest) {
    var canvas = document.createElement('canvas'); canvas.width = 320; canvas.height = 128;
    var tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, transparent: true, depthWrite: false, depthTest: !!depthTest
    }));
    sp.renderOrder = 20;
    sp.scale.set(1.9 * scale, 0.76 * scale, 1);
    sp.userData.baseScale = sp.scale.clone();
    sp.userData.redraw = function (newTxt) {
      var g = canvas.getContext('2d');
      g.clearRect(0, 0, 320, 128);
      g.fillStyle = bg;
      g.beginPath(); g.roundRect(6, 14, 308, 100, 34); g.fill();
      g.strokeStyle = fg; g.lineWidth = 5; g.stroke();
      g.fillStyle = fg;
      g.font = 'bold ' + (newTxt.length > 8 ? 40 : 58) + 'px Georgia';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(newTxt, 160, 67);
      tex.needsUpdate = true;
    };
    sp.userData.redraw(txt);
    return sp;
  }

  function crystalCluster(lane, side) {
    var big = side === 'opponent';
    var g = new THREE.Group();
    var mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(lane.col).multiplyScalar(0.42), emissive: lane.col,
      emissiveIntensity: 0.42, roughness: 0.18, metalness: 0.2,
      transparent: true, opacity: 0.98, flatShading: true
    });
    var plinthM = cyl(g, big ? 1.35 : 1.05, big ? 1.62 : 1.28, 0.72, 8, stoneMat,
      0, STRIP_Y - 0.20 + 0.36, 0);
    plinthM.castShadow = true;
    var plinthTrim = torus(g, big ? 1.34 : 1.04, 0.05, trimMat, 0, STRIP_Y + 0.50, 0);
    plinthTrim.rotation.x = Math.PI / 2;
    var pylonH = big ? 3.1 : 2.3, pylonX = big ? 1.18 : 0.92;
    [-1, 1].forEach(function (s) {
      box(g, 0.52, 0.34, 0.52, stoneMat, s * pylonX, STRIP_Y + 0.17, 0);
      box(g, 0.34, pylonH, 0.34, stoneMat, s * pylonX, STRIP_Y + 0.34 + pylonH / 2, 0);
      var orb = sph(g, 0.17, std(lane.col, 0.25, 0, lane.col, 1.3), s * pylonX,
        STRIP_Y + 0.34 + pylonH + 0.22, 0, 12);
      orb.castShadow = false;
    });
    var arch = torus(g, pylonX, 0.15, trimMat, 0, STRIP_Y + 0.34 + pylonH, 0, Math.PI);
    arch.castShadow = true;
    var main = add(g, geo('cry' + (big ? 'B' : 'S'), function () {
      return new THREE.OctahedronGeometry(big ? 0.82 : 0.62, 0);
    }), mat, 0, big ? 2.05 : 1.62, 0);
    main.scale.y = 2.15;
    // Inner core + facet edges so the crystal reads as cut gem, not flat cone.
    var core = add(g, geo('crycore' + (big ? 'B' : 'S'), function () {
      return new THREE.OctahedronGeometry(big ? 0.44 : 0.33, 0);
    }), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: lane.col,
      emissiveIntensity: 1.1, roughness: 0.25, transparent: true, opacity: 0.55,
      flatShading: true }), 0, big ? 2.05 : 1.62, 0);
    core.scale.y = 2.0; core.castShadow = false;
    var edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(main.geometry),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.38 }));
    edges.scale.copy(main.scale); edges.position.copy(main.position); g.add(edges);
    // Damage cracks: jagged dark polylines hugging the front facets; opacity
    // driven by HP in setCrystalHP (invisible at full HP).
    var crackMat = new THREE.MeshBasicMaterial({ color: 0x140a08, transparent: true, opacity: 0 });
    var crackPaths = [];
    var cr = big ? 0.84 : 0.64, cy = big ? 2.05 : 1.62, ch = (big ? 0.82 : 0.62) * 2.15;
    [[-0.3, 0.75], [0.25, 0.45], [-0.15, 0.1], [0.35, -0.3], [-0.3, -0.65]].forEach(function (s0, ci) {
      var px = s0[0] * cr, py = cy + s0[1] * ch * 0.5;
      var path = [];
      for (var seg = 0; seg <= 4; seg++) {
        var pz = Math.max(0.06, cr * (1 - Math.abs(py - cy) / (ch * 0.5)) * 0.94);
        path.push(new THREE.Vector3(px, py, pz + 0.02));
        px += (rnd() - 0.5) * 0.4 * cr; py -= ch * 0.11;
      }
      crackPaths.push(path);
    });
    // Tubes, not 1px lines: cracks must read at duel distance.
    crackPaths.forEach(function (path) {
      var tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 12, big ? 0.045 : 0.038, 5),
        crackMat);
      tube.castShadow = false; g.add(tube);
    });
    var shardMeshes = [];
    [[-0.72, 0.95, 0.5], [0.74, 1.2, -0.45], [0.45, 0.7, 0.75], [-0.5, 0.62, -0.7]]
      .forEach(function (p) {
        var sh = add(g, geo('cryshard', function () {
          return new THREE.OctahedronGeometry(0.3, 0);
        }), mat, p[0] * (big ? 1 : 0.8), p[1], p[2] * 0.4);
        sh.scale.y = 1.9; sh.rotation.z = p[2] * 0.5;
        sh.userData.baseRotZ = sh.rotation.z; sh.userData.baseY = p[1];
        shardMeshes.push(sh);
      });
    var halo = torus(g, big ? 1.02 : 0.8, 0.045, glow(lane.col, 0.55), 0, big ? 2.0 : 1.6, 0);
    halo.rotation.x = Math.PI / 2.25; halo.castShadow = false;
    anim.halos.push(halo);
    var cl = new THREE.PointLight(lane.col, big ? 55 : 32, 15, 2);
    cl.position.y = 2.2; g.add(cl);
    g.position.set(lane.x, 0, CRYSTAL_Z[side]);
    if (!big) g.scale.setScalar(0.8);
    group.add(g);
    aoDisc(lane.x, CRYSTAL_Z[side], big ? 2.0 : 1.6, STRIP_Y + 0.012);
    var hpSprite = textSprite('♥ 30',
      big ? '#ffd9d9' : '#d9ffe2',
      big ? 'rgba(60,8,16,.9)' : 'rgba(8,44,24,.9)',
      big ? 0.60 : 0.54, true);
    hpSprite.position.set(lane.x, big ? 4.55 : 2.95, big ? -5.45 : CRYSTAL_Z.player);
    group.add(hpSprite);
    var ref = {
      group: g, mesh: main, material: mat, halo: halo, light: cl,
      core: core, edges: edges, crackMat: crackMat, shards: shardMeshes,
      hpSprite: hpSprite, side: side, lane: lane.id,
      position: new THREE.Vector3(lane.x, big ? 2.05 : 1.3, CRYSTAL_Z[side])
    };
    anim.crystals.push(ref);
    return ref;
  }

  // Lane strips are neutral cut-stone slabs, identical in all three lanes:
  // lane identity is carried by the coloured edge rails, slot rings, shape
  // pips, arrow, marker, crystal and label — not by a saturated strip fill
  // (the old floor-texture clone made Api read red and Es teal wall-to-wall).
  var stripRng = makeRng(hashId(P.id + '-strip'));
  var stripTex = cnv(512, 512, function (g, w, h) {
    g.fillStyle = 'hsl(218,7%,30%)'; g.fillRect(0, 0, w, h); // grout
    for (var r = 0; r < 4; r++) {
      var off = (r % 2) * 128;
      for (var x = -1; x < 3; x++) {
        g.fillStyle = 'hsl(' + (214 + stripRng() * 10) + ',' + (5 + stripRng() * 4) +
          '%,' + (40 + stripRng() * 9) + '%)';
        g.fillRect(x * 256 + off + 4, r * 128 + 4, 248, 120);
        g.fillStyle = 'rgba(255,255,255,.09)';
        g.fillRect(x * 256 + off + 4, r * 128 + 4, 248, 5);
        g.fillStyle = 'rgba(0,0,0,.30)';
        g.fillRect(x * 256 + off + 4, r * 128 + 117, 248, 7);
      }
    }
    for (var i = 0; i < 2600; i++) {
      g.fillStyle = ['#23262c', '#9aa0a8', '#c8ccd2'][(stripRng() * 3) | 0];
      g.globalAlpha = stripRng() * 0.22;
      var s = 1 + stripRng() * 2.6; g.fillRect(stripRng() * w, stripRng() * h, s, s);
    }
    g.globalAlpha = 1;
  });
  stripTex.wrapS = stripTex.wrapT = THREE.RepeatWrapping;
  stripTex.repeat.set(1.5, 4.5);
  // Colour-blind-safe lane identity: colour AND shape (API triangle,
  // ES diamond, BADAI pentagon) on markers, arrows and slot-ring ornaments.
  var LANE_SHAPE = [3, 4, 5];
  var lanesOut = LANES.map(function (lane, laneIdx) {
    var strip = box(group, 3.9, 0.14, 12.6, new THREE.MeshStandardMaterial({
      map: stripTex, color: 0xe8e4dc, roughness: 0.62
    }), lane.x, 0.20, -0.4);
    strip.castShadow = false;
    [-1.98, 1.98].forEach(function (dx) {
      var edge = box(group, 0.13, 0.17, 12.6,
        std(lane.col, 0.35, 0.1, lane.col, 0.85), lane.x + dx, 0.22, -0.4);
      edge.castShadow = false;
    });
    var rings = { opponent: [], player: [] };
    ['opponent', 'player'].forEach(function (side) {
      SLOT_Z[side].forEach(function (z) {
        var ringCol = side === 'opponent' ? 0xd8b878 : lane.col;
        var ring = torus(group, 0.98, 0.05,
          std(ringCol, 0.35, 0.45, side === 'opponent' ? 0xa87c34 : lane.col, 0.65),
          lane.x, STRIP_Y + 0.03, z);
        ring.rotation.x = Math.PI / 2; ring.castShadow = false;
        rings[side].push(ring);
        var disc = add(group, geo('slotdisc', function () {
          return new THREE.CircleGeometry(0.94, 32);
        }), new THREE.MeshBasicMaterial({
          color: lane.col, transparent: true, opacity: 0.09, depthWrite: false
        }), lane.x, STRIP_Y + 0.012, z, false);
        disc.rotation.x = -Math.PI / 2;
        // Shape pip at the ring's front edge (shape-coded lane identity).
        var pip = cone(group, 0.17, 0.1, LANE_SHAPE[laneIdx],
          std(lane.col, 0.4, 0.1, lane.col, 0.7), lane.x, STRIP_Y + 0.07, z + 1.18);
        pip.castShadow = false;
      });
    });
    var arrow = cone(group, 0.42, 0.95, LANE_SHAPE[laneIdx],
      new THREE.MeshBasicMaterial({ color: lane.col, transparent: true, opacity: 0.62 }),
      lane.x, STRIP_Y + 0.05, 0.15);
    arrow.rotation.x = -Math.PI / 2; arrow.rotation.y = Math.PI / 4;
    arrow.castShadow = false;
    // Shape marker totem at the strip's near end (readable at a glance).
    var marker = cone(group, 0.34, 0.62, LANE_SHAPE[laneIdx],
      std(lane.col, 0.35, 0.15, lane.col, 0.75), lane.x + 1.55, STRIP_Y + 0.42, 5.55);
    marker.castShadow = false;
    bob(marker, 0.05, 1.0, laneIdx * 2);
    var nameSp = textSprite('JALUR ' + lane.name, lane.css, 'rgba(16,8,26,.88)', 0.88);
    nameSp.position.set(lane.x, 6.0, -6.9); group.add(nameSp);
    return {
      id: lane.id, name: lane.name, x: lane.x, color: lane.col, css: lane.css,
      shape: ['triangle', 'diamond', 'pentagon'][laneIdx],
      slots: {
        opponent: SLOT_Z.opponent.map(function (z) {
          return new THREE.Vector3(lane.x, STRIP_Y, z);
        }),
        player: SLOT_Z.player.map(function (z) {
          return new THREE.Vector3(lane.x, STRIP_Y, z);
        })
      },
      rings: rings,
      crystals: {
        opponent: crystalCluster(lane, 'opponent'),
        player: crystalCluster(lane, 'player')
      },
      nameSprite: nameSp
    };
  });

  // ------------------------------------------------------------ API
  function setCrystalHP(laneIdx, side, hp, maxHp) {
    var lane = lanesOut[laneIdx];
    if (!lane || !lane.crystals[side]) return;
    var ref = lane.crystals[side];
    var frac = maxHp > 0 ? Math.max(0, Math.min(1, hp / maxHp)) : 0;
    ref.hpSprite.userData.redraw('♥ ' + Math.max(0, hp));
    ref.material.emissiveIntensity = hp <= 0 ? 0.06 : 0.2 + 0.3 * frac;
    if (ref.crackMat) ref.crackMat.opacity = hp <= 0 ? 0.95 : Math.min(0.95, Math.max(0, (0.9 - frac)) * 1.5);
    if (ref.core) ref.core.material.emissiveIntensity = hp <= 0 ? 0.08 : 0.35 + 1.15 * frac;
    if (ref.edges) ref.edges.material.opacity = hp <= 0 ? 0.08 : 0.16 + 0.24 * frac;
    if (ref.shards) ref.shards.forEach(function (sh, i) {
      var sag = hp <= 0 ? 1 : Math.max(0, 0.7 - frac) / 0.7;
      sh.rotation.z = sh.userData.baseRotZ + sag * (i % 2 ? 0.55 : -0.55);
      sh.position.y = sh.userData.baseY - sag * 0.28;
    });
    ref.halo.visible = hp > 0;
    ref.light.intensity = hp <= 0 ? 0 : (side === 'opponent' ? 55 : 32) * (0.35 + 0.65 * frac);
    ref.mesh.rotation.z = hp <= 0 ? 0.35 : 0;
  }
  function setLabelFade(k) {
    var sprites = anim.crystals.map(function (c) { return c.hpSprite; })
      .concat(lanesOut.map(function (l) { return l.nameSprite; }));
    sprites.forEach(function (sp) {
      sp.material.opacity = Math.max(0.05, Math.min(1, k));
      var s = 0.55 + 0.45 * Math.max(0, Math.min(1, k));
      sp.scale.copy(sp.userData.baseScale).multiplyScalar(s);
    });
  }
  // Smooth, slow motion only: no flashing, no harsh flicker (eye comfort).
  function update(t) {
    var i, e;
    for (i = 0; i < anim.halos.length; i++) {
      anim.halos[i].rotation.z = t * 0.45 + i;
    }
    for (i = 0; i < anim.crystals.length; i++) {
      anim.crystals[i].mesh.rotation.y = Math.sin(t * 0.4 + i) * 0.14;
    }
    for (i = 0; i < anim.flames.length; i++) {
      e = anim.flames[i];
      var s = 1 + Math.sin(t * 5.2 + i * 2.4) * 0.05 + Math.sin(t * 8.7 + i) * 0.025;
      e.scale.set(s, 1 + Math.sin(t * 6.1 + i * 1.9) * 0.08, s);
    }
    if (anim.heart) anim.heart.rotation.y = t * 0.2;
    for (i = 0; i < anim.bob.length; i++) {
      e = anim.bob[i];
      e.mesh.position.y = e.baseY + Math.sin(t * e.speed + e.phase) * e.amp;
    }
    for (i = 0; i < anim.sway.length; i++) {
      e = anim.sway[i];
      e.mesh.rotation.z = e.base + Math.sin(t * e.speed + e.phase) * e.amp;
    }
    for (i = 0; i < anim.spin.length; i++) {
      anim.spin[i].mesh.rotation.y = t * anim.spin[i].speed;
    }
    for (i = 0; i < anim.drift.length; i++) {
      e = anim.drift[i];
      e.mesh.position.x = e.baseX + Math.sin(t * e.speed * 6.28 + e.phase) * e.range * 0.5;
    }
    for (i = 0; i < anim.caustics.length; i++) {
      e = anim.caustics[i];
      e.mesh.position.x = e.baseX + Math.sin(t * 0.35 + e.phase) * 0.7;
      e.mesh.material.opacity = 0.07 + Math.sin(t * 0.5 + e.phase) * 0.03;
    }
    if (anim.flow && anim.flow.tex) anim.flow.tex.offset.x = (t * anim.flow.speed) % 1;
    if (anim.flow && anim.flow.mesh)
      anim.flow.mesh.position.y = anim.flow.baseY + Math.sin(t * 0.5) * 0.07;
    if (anim.whale) {
      anim.whale.mesh.position.x = Math.sin(t * 0.045) * 26;
      anim.whale.mesh.position.z = -42 + Math.cos(t * 0.045) * 4;
      anim.whale.mesh.position.y = 7.5 + Math.sin(t * 0.3) * 0.7;
      anim.whale.mesh.rotation.y = Math.atan2(
        Math.sin(t * 0.045) * 4, Math.cos(t * 0.045) * 26);
      anim.whale.tail.rotation.y = Math.sin(t * 0.9) * 0.35;
    }
    if (anim.fish) {
      anim.fish.rotation.y = t * 0.16;
      anim.fish.position.y = 5.5 + Math.sin(t * 0.45) * 0.6;
    }
    if (anim.particles) {
      var pos = anim.particles.points.geometry.attributes.position;
      var base = anim.particles.base, seed = anim.particles.seed, mode = anim.particles.mode;
      for (i = 0; i < seed.length; i++) {
        var bx = base[i * 3], by = base[i * 3 + 1], bz = base[i * 3 + 2], sd = seed[i];
        if (mode === 'rise') { // bubbles: slow ascent + wobble
          var y = by + ((t * sd * 0.55) % 19);
          pos.array[i * 3 + 1] = y > 15 ? y - 19 : y;
          pos.array[i * 3] = bx + Math.sin(t * 0.9 + i * 1.7) * 0.22;
        } else if (mode === 'fall') { // snow / petals: gentle descent + sway
          var y2 = by - ((t * sd * 0.5) % 19);
          pos.array[i * 3 + 1] = y2 < -3 ? y2 + 19 : y2;
          pos.array[i * 3] = bx + Math.sin(t * 0.55 + i) * 0.85;
          pos.array[i * 3 + 2] = bz + Math.cos(t * 0.4 + i * 0.7) * 0.5;
        } else if (mode === 'ember') { // embers rise, ash drifts sideways
          var y3 = by + ((t * sd * 0.8) % 19);
          pos.array[i * 3 + 1] = y3 > 15 ? y3 - 19 : y3;
          pos.array[i * 3] = bx + Math.sin(t * 0.7 + i * 2.1) * 0.6 + Math.sin(t * 0.13 + i) * 1.2;
        } else if (mode === 'swirl') { // soul wisps orbit slowly
          var ang = t * 0.14 * sd + i;
          var rr = Math.sqrt(bx * bx + (bz + 6) * (bz + 6));
          pos.array[i * 3] = Math.cos(ang) * rr;
          pos.array[i * 3 + 2] = Math.sin(ang) * rr * 0.8 - 6;
          pos.array[i * 3 + 1] = by + Math.sin(t * 0.6 + i * 1.3) * 0.8;
        } else { // drift: dust / pollen / mist motes on a slow breeze
          pos.array[i * 3] = bx + Math.sin(t * 0.16 * sd + i) * 2.2;
          pos.array[i * 3 + 1] = by + Math.sin(t * 0.4 + i * 1.1) * 0.55;
          pos.array[i * 3 + 2] = bz + Math.cos(t * 0.12 * sd + i * 0.6) * 1.4;
        }
      }
      pos.needsUpdate = true;
    }
  }
  function dispose() {
    if (group.parent) group.parent.remove(group);
    var seenGeo = [], seenMat = [], seenTex = [];
    group.traverse(function (o) {
      if (o.geometry && seenGeo.indexOf(o.geometry) < 0) {
        seenGeo.push(o.geometry); o.geometry.dispose();
      }
      if (o.material) {
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) {
          if (seenMat.indexOf(m) >= 0) return;
          seenMat.push(m);
          ['map', 'emissiveMap', 'alphaMap'].forEach(function (slot) {
            if (m[slot] && seenTex.indexOf(m[slot]) < 0) {
              seenTex.push(m[slot]); m[slot].dispose();
            }
          });
          m.dispose();
        });
      }
    });
  }
  function stats() {
    var meshes = 0, mats = {}, lightsN = 0;
    group.traverse(function (o) {
      if (o.isMesh || o.isSprite || o.isPoints) meshes++;
      if (o.isLight) lightsN++;
      if (o.material) mats[o.material.uuid] = 1;
    });
    return { id: P.id, meshes: meshes, materials: Object.keys(mats).length,
      lights: lightsN, particles: anim.particles ? anim.particles.seed.length : 0 };
  }

  return {
    id: P.id, name: P.name, group: group, lights: lights,
    fog: { color: P.fog.color, near: P.fog.near, far: P.fog.far },
    lanes: lanesOut,
    slotPositions: lanesOut.map(function (l) { return l.slots; }),
    crystals: lanesOut.map(function (l) { return l.crystals; }),
    pillars: pillars,
    floorY: FLOOR_Y, stripY: STRIP_Y,
    setCrystalHP: setCrystalHP,
    setLabelFade: setLabelFade,
    update: update,
    dispose: dispose,
    stats: stats
  };
}

var api = {
  buildArena: buildArena, ARENA_LIST: ARENA_LIST, ARENAS: ARENAS,
  ARENA_IDS: ARENA_IDS, resolveArenaId: resolveArenaId
};
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else {
  var AD = (window.AD = window.AD || {});
  AD.buildArena = buildArena;
  AD.ARENA_LIST = ARENA_LIST;
  AD.ARENAS = ARENAS;
  AD.ARENA_IDS = ARENA_IDS;
  AD.resolveArenaId = resolveArenaId;
}
})();
