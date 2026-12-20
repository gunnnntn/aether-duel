// AETHER DUEL — arenas.js (Agent 4: multiple arenas + integrated pillars)
// Plain script, repo convention (like data.js): attaches to window.AD,
// also module.exports when present. THREE is passed in, never imported.
//
//   const arena = AD.buildArena('sunset', THREE);
//   scene.add(arena.group);
//   scene.fog = new THREE.Fog(arena.fog.color, arena.fog.near, arena.fog.far);
//   // per frame: arena.update(tSeconds)
//   // unit placement: arena.lanes[l].slots.player[s] / .slots.opponent[s]
//   //                 (THREE.Vector3, y = top of lane strip; put unit base there)
//   // crystal HP label + glow: arena.setCrystalHP(lane, 'player'|'opponent', hp, maxHp)
//   // teardown: arena.dispose()  (removes group from parent, frees GPU resources)
//
// Coordinates intentionally match the v2/v3 mockup (main.js) so existing
// camera (0,11.8,17.6 -> lookAt 0,.6,-2.2, fov 47) and unit scale keep working:
//   lanes x = -4.9 (API) / 0 (ES) / +4.9 (BADAI)
//   opponent slots z = -3.1, -1.05 ; player slots z = +1.35, +3.55
//   opponent crystals z = -6.55 (large) ; player crystals z = +6.15 (small)
//   floor top y = 0.13, lane strip top y = 0.27
//
// Pillars: three mirrored pairs + a brazier pair, placed deliberately on the
// rim following the lanes (never in a lane, never in front of a crystal).
// Every pillar stands on a two-step plinth whose bottom step is sunk INTO the
// floor, with a torus base moulding and a baked radial contact-shadow/AO disc
// under the plinth, so nothing reads as floating — including the right side,
// where the mockup pillar at x=11 overhung the nonagon floor edge.
// Pillar footprint check: floor is a 9-gon r=12.15 (apothem 11.42). For each
// pillar, distance-to-nearest-facet-normal + plinth extent along that normal
// is <= ~11.25, i.e. every plinth corner is fully seated on the floor.
(function () {
'use strict';

var LANES = [
  { id: 'api',   name: 'API',   x: -4.9, col: 0xff6a26, css: '#ff8a3c' },
  { id: 'es',    name: 'ES',    x: 0,    col: 0x3ec6e0, css: '#6fe3ff' },
  { id: 'badai', name: 'BADAI', x: 4.9,  col: 0xb478ff, css: '#c99aff' }
];
var FLOOR_Y = 0.13, STRIP_Y = 0.27;
var SLOT_Z = { opponent: [-3.1, -1.05], player: [1.35, 3.55] };
var CRYSTAL_Z = { opponent: -6.55, player: 6.15 };

// ---------------------------------------------------------------- palettes
// stone/marble/rock are HSL-ish canvas-paint params so each arena's masonry
// is weathered in its own light, while lane colours stay identical everywhere
// (readability / balance never change with arena).
var ARENAS = {
  sunset: {
    id: 'sunset', name: 'Batu Melayang Senja', unlock: 'Arena awal',
    sky: { low: [0.30, 0.16, 0.36], mid: [0.72, 0.36, 0.40], top: [1.0, 0.62, 0.32],
           sunDir: [-0.55, 0.20, -0.81], sunCol: [1.0, 0.62, 0.32] },
    fog: { color: 0x5e3a5c, near: 48, far: 135 },
    hemi: [0xffc9a3, 0x2c1c3e, 1.05],
    sun: [0xff9a4e, 3.1, -26, 15, -30], fill: [0x9db8ff, 0.55],
    stone: { h: 28, s: 8, l: 40 }, marble: '#4c4258', rock: { h: 26, s: 11, l: 31 },
    trim: 0xc9973f, trimEmissive: 0x4a2c05, rune: '255,205,120',
    heart: 0xb478ff, heartEmissive: 0x8b3dff, flame: 0xff6a1a, flameLight: 0xff8a3c,
    clouds: 0xf0c8c0, cloudOpacity: 0.5, ambient: 'clouds', pillarH: 1.0
  },
  olympus: {
    id: 'olympus', name: 'Kuil Langit Olympus', unlock: 'Menang melawan kubu Olympus',
    sky: { low: [0.52, 0.60, 0.82], mid: [0.78, 0.85, 0.98], top: [1.0, 0.92, 0.76],
           sunDir: [-0.45, 0.42, -0.79], sunCol: [1.0, 0.88, 0.62] },
    fog: { color: 0xa8c4e8, near: 52, far: 145 },
    hemi: [0xfff2d9, 0x5a6a9a, 1.15],
    sun: [0xffe8b8, 3.2, -20, 26, -24], fill: [0xbcd4ff, 0.6],
    stone: { h: 42, s: 15, l: 50 }, marble: '#666e8c', rock: { h: 36, s: 14, l: 44 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,224,150',
    heart: 0xffd98a, heartEmissive: 0xd99a2e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xffffff, cloudOpacity: 0.65, ambient: 'clouds', pillarH: 1.18, lintel: true
  },
  sea: {
    id: 'sea', name: 'Laut Dalam', unlock: 'Menang melawan kubu Laut',
    sky: { low: [0.02, 0.10, 0.20], mid: [0.05, 0.28, 0.42], top: [0.35, 0.70, 0.85],
           sunDir: [-0.30, 0.75, -0.59], sunCol: [0.55, 0.85, 0.95] },
    fog: { color: 0x0a3550, near: 34, far: 112 },
    hemi: [0x9fd8e8, 0x0a2438, 0.95],
    sun: [0xbfeaff, 2.5, -14, 30, -18], fill: [0x3d8bb8, 0.5],
    stone: { h: 192, s: 12, l: 38 }, marble: '#2c4a58', rock: { h: 198, s: 22, l: 26 },
    trim: 0x9a7a3f, trimEmissive: 0x2e2005, rune: '140,230,255',
    heart: 0x54d8ff, heartEmissive: 0x1a8fd8, flame: 0x3fd8c8, flameLight: 0x3fd8c8,
    clouds: 0x9fd8e8, cloudOpacity: 0.35, ambient: 'bubbles', pillarH: 0.94
  },
  underworld: {
    id: 'underworld', name: 'Dunia Bawah Styx', unlock: 'Menang melawan kubu Dunia Bawah',
    sky: { low: [0.03, 0.05, 0.05], mid: [0.08, 0.14, 0.12], top: [0.20, 0.34, 0.26],
           sunDir: [0.5, 0.55, -0.67], sunCol: [0.55, 0.75, 0.62] },
    fog: { color: 0x0c1410, near: 30, far: 104 },
    hemi: [0x8ab89a, 0x0a0f0a, 0.8],
    sun: [0xaac8b8, 1.7, 18, 24, -26], fill: [0x4a6a58, 0.45],
    stone: { h: 140, s: 9, l: 30 }, marble: '#26302c', rock: { h: 150, s: 12, l: 22 },
    trim: 0x8a743f, trimEmissive: 0x2a1e05, rune: '150,255,190',
    heart: 0x6fe8a8, heartEmissive: 0x1fa85e, flame: 0x4fe88a, flameLight: 0x4fe88a,
    clouds: 0x5a7a66, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 1.05
  },
  volcano: {
    id: 'volcano', name: 'Vulkanik Obsidian', unlock: 'Menang melawan boss fusion Kael',
    sky: { low: [0.10, 0.05, 0.08], mid: [0.38, 0.16, 0.18], top: [1.0, 0.45, 0.16],
           sunDir: [-0.6, 0.16, -0.78], sunCol: [1.0, 0.45, 0.18] },
    fog: { color: 0x3a1c20, near: 40, far: 124 },
    hemi: [0xffb088, 0x2a0e0c, 0.9],
    sun: [0xff7a3c, 2.8, -26, 14, -28], fill: [0x8a5a6a, 0.45],
    stone: { h: 14, s: 9, l: 28 }, marble: '#2e2226', rock: { h: 10, s: 16, l: 20 },
    trim: 0xb87a2e, trimEmissive: 0x4a1e02, rune: '255,150,80',
    heart: 0xff7a2e, heartEmissive: 0xd84a08, flame: 0xff5a0e, flameLight: 0xff6a1e,
    clouds: 0x8a5a52, cloudOpacity: 0.55, ambient: 'embers', pillarH: 1.0
  }
};
var ARENA_LIST = ['sunset', 'olympus', 'sea', 'underworld', 'volcano'].map(function (id) {
  var a = ARENAS[id];
  return { id: a.id, name: a.name, unlock: a.unlock };
});

// ---------------------------------------------------------------- helpers
function makeRng(seed) {
  var s = seed >>> 0 || 1;
  return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
}
function hashId(id) {
  var h = 11;
  for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 2147483647;
  return h;
}

function buildArena(name, THREE) {
  var P = ARENAS[name] || ARENAS.sunset;
  var rnd = makeRng(hashId(P.id));
  var group = new THREE.Group();
  group.name = 'arena-' + P.id;
  var anim = { halos: [], flames: [], crystals: [], particles: null, heart: null, wisps: [] };

  function cnv(w, h, fn) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    fn(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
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

  // ---- procedural masonry, tinted per arena (same construction as mockup)
  var stoneTex = cnv(512, 512, function (g, w, h) {
    var st = P.stone;
    g.fillStyle = 'hsl(' + st.h + ',' + st.s + '%,' + (st.l - 8) + '%)'; g.fillRect(0, 0, w, h);
    var rows = 6;
    for (var r = 0; r < rows; r++) {
      var y = r * h / rows, off = (r % 2) * 64;
      for (var x = -1; x < 5; x++) {
        var bx = x * 128 + off;
        g.fillStyle = 'hsl(' + (st.h + rnd() * 16 - 8) + ',' + (st.s + rnd() * 7) + '%,' + (st.l - 5 + rnd() * 13) + '%)';
        g.fillRect(bx + 3, y + 3, 122, h / rows - 6);
        g.fillStyle = 'rgba(255,240,220,.10)'; g.fillRect(bx + 3, y + 3, 122, 5);
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(bx + 3, y + h / rows - 8, 122, 5);
      }
    }
    speckle(g, w, h, 5200, ['#1c141c', '#9a8a90', '#d8bca0', '#3a2e3c'], 0.30, 3);
    g.strokeStyle = 'rgba(10,6,12,.55)'; g.lineWidth = 1.4;
    for (var i = 0; i < 26; i++) {
      g.beginPath(); var cx = rnd() * w, cy = rnd() * h; g.moveTo(cx, cy);
      for (var k = 0; k < 5; k++) { cx += rnd() * 46 - 23; cy += rnd() * 30 - 6; g.lineTo(cx, cy); }
      g.stroke();
    }
  });
  stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
  var marbleTex = cnv(512, 512, function (g, w, h) {
    g.fillStyle = P.marble; g.fillRect(0, 0, w, h);
    for (var i = 0; i < 90; i++) {
      g.strokeStyle = 'rgba(220,210,235,' + (0.05 + rnd() * 0.13) + ')';
      g.lineWidth = 0.8 + rnd() * 2.4; g.beginPath();
      var x = rnd() * w, y = 0; g.moveTo(x, y);
      while (y < h) { y += 26 + rnd() * 40; x += rnd() * 44 - 22; g.lineTo(x, y); }
      g.stroke();
    }
    speckle(g, w, h, 2600, ['#14101e', '#7a6c8c', '#b0a0c0'], 0.25, 2.6);
  });
  marbleTex.wrapS = marbleTex.wrapT = THREE.RepeatWrapping;
  var rockTex = cnv(512, 512, function (g, w, h) {
    var rk = P.rock;
    g.fillStyle = 'hsl(' + rk.h + ',' + rk.s + '%,' + rk.l + '%)'; g.fillRect(0, 0, w, h);
    for (var i = 0; i < 130; i++) {
      var x = rnd() * w, y = rnd() * h, r = 18 + rnd() * 72;
      var gr = g.createRadialGradient(x, y, 2, x, y, r);
      gr.addColorStop(0, 'hsla(' + (rk.h + rnd() * 24 - 12) + ',' + rk.s + '%,' + (rk.l - 5 + rnd() * 19) + '%,.55)');
      gr.addColorStop(1, 'hsla(' + rk.h + ',' + rk.s + '%,' + rk.l + '%,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    speckle(g, w, h, 7000, ['#160e16', '#8a6e7c', '#c09a80', '#2c1e2e'], 0.32, 3.4);
  });
  rockTex.wrapS = rockTex.wrapT = THREE.RepeatWrapping;
  var cloudTex = cnv(256, 160, function (g, w, h) {
    g.clearRect(0, 0, w, h);
    for (var i = 0; i < 46; i++) {
      var x = 30 + rnd() * (w - 60), y = 52 + rnd() * (h - 86), r = 16 + rnd() * 42;
      var gr = g.createRadialGradient(x, y - r * 0.25, 2, x, y, r);
      gr.addColorStop(0, 'rgba(255,240,230,.34)');
      gr.addColorStop(0.6, 'rgba(240,210,210,.18)');
      gr.addColorStop(1, 'rgba(240,210,210,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
  });
  // radial contact-shadow / AO disc texture (baked grounding under plinths)
  var aoTex = cnv(256, 256, function (g, w, h) {
    var gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    gr.addColorStop(0, 'rgba(0,0,0,.62)');
    gr.addColorStop(0.55, 'rgba(0,0,0,.38)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  var runeTex = cnv(1024, 1024, function (g) {
    g.clearRect(0, 0, 1024, 1024);
    g.strokeStyle = 'rgba(' + P.rune + ',.9)';
    [492, 452, 330].forEach(function (r, i) {
      g.lineWidth = i === 1 ? 3 : 6;
      g.beginPath(); g.arc(512, 512, r, 0, 7); g.stroke();
    });
    g.fillStyle = 'rgba(' + P.rune + ',.95)';
    g.font = 'bold 44px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle';
    var runes = 'ᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟᚦᚢᚱ';
    for (var i = 0; i < runes.length; i++) {
      var a = i / runes.length * Math.PI * 2;
      g.save();
      g.translate(512 + Math.cos(a) * 472, 512 + Math.sin(a) * 472);
      g.rotate(a + Math.PI / 2); g.fillText(runes[i], 0, 0); g.restore();
    }
  });

  var stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.94 });
  var marbleMat = new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.62, metalness: 0.08 });
  var rockMat = new THREE.MeshStandardMaterial({ map: rockTex, roughness: 1, flatShading: true });
  var trimMat = new THREE.MeshStandardMaterial({
    color: P.trim, roughness: 0.34, metalness: 0.85,
    emissive: P.trimEmissive, emissiveIntensity: 0.35
  });
  var fluteMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xb8a89c, roughness: 0.96 });
  var aoMat = new THREE.MeshBasicMaterial({
    map: aoTex, transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2
  });

  function aoDisc(x, z, radius, y) {
    var m = new THREE.Mesh(new THREE.CircleGeometry(radius, 28), aoMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y == null ? FLOOR_Y + 0.015 : y, z);
    m.renderOrder = 1;
    group.add(m);
    return m;
  }
  function box(w, h, d, mat, x, y, z, parent) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true; m.receiveShadow = true;
    (parent || group).add(m);
    return m;
  }

  // ---- sky dome + lights (lights returned in group; integrator may dim own)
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
        'void main(){float t=clamp(normalize(vP).y*3.2+.92,0.,1.);' +
        'vec3 c=t<.42?mix(cLow,cMid,t/.42):mix(cMid,cTop,(t-.42)/.58);' +
        'float g=max(dot(normalize(vP),sunDir),0.);' +
        'c+=sunCol*pow(g,26.)*.55+sunCol*pow(g,240.)*1.6;' +
        'gl_FragColor=vec4(c,1.);}'
    })
  );
  group.add(sky);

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

  // ---- ambient atmosphere per arena
  if (P.ambient === 'clouds' || P.id === 'volcano') {
    var cloudMat = new THREE.SpriteMaterial({
      map: cloudTex, color: P.clouds, transparent: true,
      opacity: P.cloudOpacity, depthWrite: false, fog: false
    });
    var nCloud = P.id === 'volcano' ? 34 : 64;
    for (var ci = 0; ci < nCloud; ci++) {
      var sp = new THREE.Sprite(cloudMat);
      var ca = rnd() * Math.PI * 2, cr = 24 + rnd() * 62;
      sp.position.set(Math.cos(ca) * cr, -13 - rnd() * 13, Math.sin(ca) * cr * 0.72 - 20);
      var cs = 26 + rnd() * 38; sp.scale.set(cs, cs * 0.42, 1);
      group.add(sp);
    }
    for (var ck = 0; ck < 14; ck++) {
      var sp3 = new THREE.Sprite(cloudMat);
      sp3.position.set(-56 + ck * 8.6 + rnd() * 5, -9.5 - rnd() * 3, -42 - rnd() * 16);
      var cs3 = 30 + rnd() * 22; sp3.scale.set(cs3, cs3 * 0.4, 1);
      group.add(sp3);
    }
    for (var cj = 0; cj < 20; cj++) {
      var sp2 = new THREE.Sprite(cloudMat);
      var ca2 = cj / 20 * Math.PI * 2 + rnd() * 0.25, cr2 = 19 + rnd() * 13;
      sp2.position.set(Math.cos(ca2) * cr2, -7.4 - rnd() * 2.2, Math.sin(ca2) * cr2 * 0.7 - 6);
      var cs2 = 17 + rnd() * 13; sp2.scale.set(cs2, cs2 * 0.38, 1);
      group.add(sp2);
    }
  }
  if (P.ambient !== 'clouds') {
    // rising particles: bubbles (sea) / soul wisps (underworld) / embers (volcano)
    var pCount = 260, pPos = new Float32Array(pCount * 3), pSeed = [];
    for (var pi = 0; pi < pCount; pi++) {
      var pa = rnd() * Math.PI * 2, pr = 4 + rnd() * 26;
      pPos[pi * 3] = Math.cos(pa) * pr;
      pPos[pi * 3 + 1] = -4 + rnd() * 18;
      pPos[pi * 3 + 2] = Math.sin(pa) * pr * 0.8 - 6;
      pSeed.push(0.25 + rnd() * 0.75);
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    var pCol = P.id === 'sea' ? 0xbfeaff : P.id === 'underworld' ? 0x8affc0 : 0xffa63c;
    var dotTex = cnv(64, 64, function (g) {
      var gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(0.4, 'rgba(255,255,255,.55)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    });
    var points = new THREE.Points(pGeo, new THREE.PointsMaterial({
      map: dotTex, color: pCol, size: P.id === 'sea' ? 0.22 : 0.18, transparent: true,
      opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    group.add(points);
    anim.particles = { points: points, seed: pSeed, base: pPos.slice() };
  }

  // ---- floating deck (nonagon, as mockup) + underside + heart crystal
  var deck = new THREE.Mesh(new THREE.CylinderGeometry(12.6, 13.4, 1.15, 9), stoneMat);
  deck.position.y = -0.58; deck.castShadow = deck.receiveShadow = true; group.add(deck);
  var floor = new THREE.Mesh(new THREE.CylinderGeometry(12.15, 12.15, 0.22, 9), marbleMat);
  floor.position.y = 0.02; floor.receiveShadow = true; group.add(floor);
  var rim = new THREE.Mesh(new THREE.TorusGeometry(12.35, 0.17, 10, 9), trimMat);
  rim.rotation.x = Math.PI / 2; rim.rotation.z = Math.PI / 9; rim.position.y = 0.10; group.add(rim);
  var under = new THREE.Mesh(new THREE.ConeGeometry(11.6, 9.5, 9, 5), rockMat);
  under.rotation.x = Math.PI; under.rotation.y = Math.PI / 9; under.position.y = -5.85; group.add(under);
  var under2 = new THREE.Mesh(new THREE.ConeGeometry(6.4, 7, 7, 4), rockMat);
  under2.rotation.x = Math.PI; under2.position.y = -12.4; group.add(under2);
  var heart = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.15, 0),
    new THREE.MeshStandardMaterial({
      color: P.heart, emissive: P.heartEmissive, emissiveIntensity: 2.2,
      roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.95, flatShading: true
    })
  );
  heart.scale.y = 1.9; heart.position.y = -16.6; group.add(heart);
  anim.heart = heart;
  var runeRing = new THREE.Mesh(
    new THREE.CircleGeometry(11.7, 48),
    new THREE.MeshBasicMaterial({ map: runeTex, transparent: true, opacity: 0.5, depthWrite: false })
  );
  runeRing.rotation.x = -Math.PI / 2; runeRing.position.y = FLOOR_Y + 0.015; group.add(runeRing);

  // distant floating islets / rocks (seeded, far from lanes)
  for (var ii = 0; ii < 13; ii++) {
    var isl = new THREE.Group();
    var top = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4 + rnd() * 1.8, 1.1 + rnd() * 1.4, 0.7, 7), rockMat);
    isl.add(top);
    var tip = new THREE.Mesh(
      new THREE.ConeGeometry(1.1 + rnd() * 1.3, 2.6 + rnd() * 2.6, 7), rockMat);
    tip.rotation.x = Math.PI; tip.position.y = -1.7; isl.add(tip);
    if (rnd() > 0.42) {
      var ic = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42 + rnd() * 0.4, 0),
        new THREE.MeshStandardMaterial({
          color: P.heart, emissive: P.heartEmissive, emissiveIntensity: 1.5,
          roughness: 0.2, transparent: true, opacity: 0.92, flatShading: true
        })
      );
      ic.scale.y = 2.1; ic.position.y = 1.05; ic.rotation.z = (rnd() - 0.5) * 0.4; isl.add(ic);
    }
    var ia = (ii / 13) * Math.PI * 2 + rnd() * 0.3, ir = 54 + rnd() * 30;
    isl.position.set(Math.cos(ia) * ir, -13 + rnd() * 4, Math.sin(ia) * ir * 0.66 - 28);
    isl.scale.setScalar(0.65); isl.rotation.y = rnd() * 3;
    group.add(isl);
  }

  // ---------------------------------------------------------------- pillars
  // One builder for every pillar so base/plinth/capital language is identical;
  // mirrored pairs share height & broken state (deliberate symmetry).
  function pillar(x, z, hgt, broken) {
    var g = new THREE.Group();
    // two-step plinth: bottom step sunk 0.14 into the floor, never floating
    box(1.68, 0.42, 1.68, stoneMat, 0, FLOOR_Y - 0.14 + 0.21, 0, g);       // top y=0.41
    box(1.38, 0.30, 1.38, stoneMat, 0, 0.41 + 0.15, 0, g);              // top y=0.71
    var mould = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.11, 10, 24), stoneMat);
    mould.rotation.x = Math.PI / 2; mould.position.y = 0.76;
    mould.castShadow = mould.receiveShadow = true; g.add(mould);
    var trimBand = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 8, 24), trimMat);
    trimBand.rotation.x = Math.PI / 2; trimBand.position.y = 0.92; g.add(trimBand);
    var shaftBaseY = 0.82;
    var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.46, hgt, 18), stoneMat);
    shaft.position.y = shaftBaseY + hgt / 2;
    shaft.castShadow = shaft.receiveShadow = true; g.add(shaft);
    for (var i = 0; i < 8; i++) { // fluting ribs hugging the shaft
      var a = i / 8 * Math.PI * 2;
      var flute = new THREE.Mesh(new THREE.BoxGeometry(0.06, hgt, 0.06), fluteMat);
      flute.position.set(Math.cos(a) * 0.415, shaftBaseY + hgt / 2, Math.sin(a) * 0.415);
      flute.rotation.y = -a; flute.castShadow = true; g.add(flute);
    }
    var topY = shaftBaseY + hgt;
    if (!broken) {
      var ech = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.44, 0.30, 18), stoneMat);
      ech.position.y = topY + 0.15; ech.castShadow = true; g.add(ech);
      box(1.12, 0.30, 1.12, stoneMat, 0, topY + 0.45, 0, g);
      var capTrim = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.04, 8, 24), trimMat);
      capTrim.rotation.x = Math.PI / 2; capTrim.position.y = topY + 0.02; g.add(capTrim);
    } else {
      var jag = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46, 0), rockMat);
      jag.position.y = topY + 0.10; jag.scale.y = 0.65; jag.castShadow = true; g.add(jag);
      // rubble resting ON the plinth step (seated, not scattered mid-air)
      [[0.62, 0.55, 0.30], [-0.58, 0.62, 0.22]].forEach(function (r) {
        var rub = new THREE.Mesh(new THREE.DodecahedronGeometry(r[2], 0), rockMat);
        rub.position.set(r[0], 0.71 + r[2] * 0.55, r[1]);
        rub.rotation.set(rnd() * 2, rnd() * 2, 0); rub.castShadow = true; g.add(rub);
      });
    }
    g.position.set(x, 0, z);
    group.add(g);
    aoDisc(x, z, 1.55); // baked contact shadow under plinth
    return g;
  }

  var ph = P.pillarH;
  var pillarPairs = [
    { x: 6.4, z: -7.7, h: 4.6 * ph, broken: false },  // back pair, frames crystals
    { x: 9.8, z: -3.2, h: 4.7 * ph, broken: false },  // tall side-back pair
    { x: 10.0, z: 1.8, h: 2.7 * ph, broken: true }     // broken side-front pair
  ];
  var pillars = [];
  pillarPairs.forEach(function (pp) {
    pillars.push(pillar(-pp.x, pp.z, pp.h, pp.broken));
    pillars.push(pillar(pp.x, pp.z, pp.h, pp.broken));
  });
  if (P.lintel) { // Olympus temple beam resting on the back pair capitals
    var beamY = 0.82 + 4.6 * ph + 0.60;
    box(14.0, 0.55, 1.15, stoneMat, 0, beamY + 0.275, -7.7);
    box(14.4, 0.22, 1.35, trimMat, 0, beamY + 0.66, -7.7);
  }

  // brazier pair, front sides: short plinth post + bowl + flame (seated like pillars)
  var flameMat = new THREE.MeshBasicMaterial({
    color: P.flame, transparent: true, opacity: 0.88,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  [-1, 1].forEach(function (s) {
    var bx = s * 8.9, bz = 5.2;
    box(1.35, 0.42, 1.35, stoneMat, bx, FLOOR_Y - 0.14 + 0.21, bz);
    box(1.05, 0.28, 1.05, stoneMat, bx, 0.41 + 0.14, bz);
    var post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.24, 0.95, 12), stoneMat);
    post.position.set(bx, 0.69 + 0.475, bz); post.castShadow = true; group.add(post);
    var bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.30, 0.50, 14), trimMat);
    bowl.position.set(bx, 1.89, bz); bowl.castShadow = true; group.add(bowl);
    var flame = new THREE.Mesh(new THREE.ConeGeometry(0.40, 1.30, 12), flameMat);
    flame.position.set(bx, 2.72, bz); group.add(flame);
    anim.flames.push(flame);
    var fl = new THREE.PointLight(P.flameLight, 55, 19, 2);
    fl.position.set(bx, 2.95, bz); group.add(fl);
    aoDisc(bx, bz, 1.25);
  });

  // ---------------------------------------------------------- arena extras
  if (P.id === 'sea') {
    // coral clusters + seaweed at the side rims, mirrored; god-ray cones behind
    var coralCols = [0xff8a7a, 0xffb45e, 0xc97ab8];
    [-1, 1].forEach(function (s) {
      [[8.2, -6.4], [10.1, -0.6], [7.6, 6.9]].forEach(function (pos, idx) {
        var cx = s * pos[0], cz = pos[1];
        for (var k = 0; k < 5; k++) {
          var cm = new THREE.MeshStandardMaterial({
            color: coralCols[(idx + k) % 3], roughness: 0.8, flatShading: true
          });
          var cone = new THREE.Mesh(new THREE.ConeGeometry(0.16 + rnd() * 0.14, 0.6 + rnd() * 0.9, 7), cm);
          cone.position.set(cx + (rnd() - 0.5) * 0.9, FLOOR_Y + 0.35, cz + (rnd() - 0.5) * 0.9);
          cone.rotation.z = (rnd() - 0.5) * 0.5; cone.castShadow = true; group.add(cone);
        }
        aoDisc(cx, cz, 0.95);
      });
      for (var wI = 0; wI < 6; wI++) {
        var weed = new THREE.Mesh(
          new THREE.ConeGeometry(0.09, 1.6 + rnd() * 1.2, 6),
          new THREE.MeshStandardMaterial({ color: 0x2e8a5e, roughness: 0.9 })
        );
        weed.position.set(s * (9.6 + rnd() * 0.8), FLOOR_Y + 0.8, -5.5 + wI * 2.1);
        weed.rotation.z = s * (0.12 + rnd() * 0.15); group.add(weed);
      }
    });
    [-7, 0, 7].forEach(function (gx) {
      var ray = new THREE.Mesh(
        new THREE.ConeGeometry(3.2, 26, 18, 1, true),
        new THREE.MeshBasicMaterial({
          color: 0x9fe0ff, transparent: true, opacity: 0.07,
          blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
        })
      );
      ray.position.set(gx, 12, -13); ray.rotation.z = 0.18; group.add(ray);
    });
  }
  if (P.id === 'underworld') {
    // stalactite ring high above the back/sides (never over the lanes centre)
    for (var si = 0; si < 26; si++) {
      var sa = si / 26 * Math.PI * 2;
      if (Math.sin(sa) > 0.55) continue; // keep the camera/front side open
      var sr = 17 + rnd() * 6;
      var stal = new THREE.Mesh(
        new THREE.ConeGeometry(0.9 + rnd() * 1.3, 4.5 + rnd() * 4.5, 7), rockMat);
      stal.rotation.x = Math.PI;
      stal.position.set(Math.cos(sa) * sr, 11.5 + rnd() * 2.5, Math.sin(sa) * sr * 0.8 - 4);
      group.add(stal);
    }
    // Styx river: glowing ring channel around the deck
    var styx = new THREE.Mesh(
      new THREE.TorusGeometry(15.9, 0.55, 10, 64),
      new THREE.MeshStandardMaterial({
        color: 0x0a2a1e, emissive: 0x178a4e, emissiveIntensity: 0.38, roughness: 0.35
      })
    );
    styx.rotation.x = Math.PI / 2; styx.position.y = -3.1; group.add(styx);
  }
  if (P.id === 'volcano') {
    // lava cracks on the floor between/around lanes (seeded, mirrored pairs)
    var lavaMat = new THREE.MeshBasicMaterial({ color: 0xff6a1a });
    for (var li = 0; li < 16; li++) {
      var lx = 2.6 + rnd() * 7.6, lz = -7.5 + rnd() * 14.5;
      if (Math.abs(lx - 4.9) < 2.3) lx += 2.6; // keep out of the outer lane strip
      [-1, 1].forEach(function (s) {
        var crack = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.9 + rnd() * 1.6), lavaMat);
        crack.position.set(s * lx, FLOOR_Y + 0.02, lz);
        crack.rotation.y = rnd() * 1.2 - 0.6;
        group.add(crack);
      });
    }
    var lavaRing = new THREE.Mesh(
      new THREE.TorusGeometry(15.8, 0.8, 10, 64),
      new THREE.MeshStandardMaterial({
        color: 0x3a0e02, emissive: 0xd84a08, emissiveIntensity: 0.8, roughness: 0.4
      })
    );
    lavaRing.rotation.x = Math.PI / 2; lavaRing.position.y = -2.6; group.add(lavaRing);
  }
  if (P.id === 'olympus') {
    // floating gold orbs flanking the temple, mirrored
    [-1, 1].forEach(function (s) {
      for (var oi = 0; oi < 3; oi++) {
        var orb = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.30 - oi * 0.06, 0),
          new THREE.MeshStandardMaterial({
            color: 0xffd98a, emissive: 0xd99a2e, emissiveIntensity: 1.8,
            roughness: 0.2, flatShading: true
          })
        );
        orb.scale.y = 1.7;
        orb.position.set(s * (8.6 + oi * 0.9), 5.6 + oi * 0.85, -7.4 + oi * 0.5);
        group.add(orb);
        anim.wisps.push({ mesh: orb, baseY: orb.position.y, phase: oi * 1.3 + (s > 0 ? 0.6 : 0) });
      }
    });
  }

  // ------------------------------------------------------------------ lanes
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
      color: new THREE.Color(lane.col).multiplyScalar(0.38), emissive: lane.col,
      emissiveIntensity: 0.55, roughness: 0.14, metalness: 0.25,
      transparent: true, opacity: 0.98, flatShading: true
    });
    // stepped plinth sunk into the lane strip (strip top = STRIP_Y)
    var plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(big ? 1.35 : 1.05, big ? 1.62 : 1.28, 0.72, 8), stoneMat);
    plinth.position.y = STRIP_Y - 0.20 + 0.36; // bottom buried 0.20 below strip top
    plinth.castShadow = plinth.receiveShadow = true; g.add(plinth);
    var plinthTrim = new THREE.Mesh(
      new THREE.TorusGeometry(big ? 1.34 : 1.04, 0.05, 8, 8), trimMat);
    plinthTrim.rotation.x = Math.PI / 2; plinthTrim.rotation.z = Math.PI / 8;
    plinthTrim.position.y = STRIP_Y + 0.50; g.add(plinthTrim);
    var pylonH = big ? 3.1 : 2.3, pylonX = big ? 1.18 : 0.92;
    [-1, 1].forEach(function (s) {
      box(0.52, 0.34, 0.52, stoneMat, s * pylonX, STRIP_Y + 0.17, 0, g); // pylon foot, seated
      var pil = box(0.34, pylonH, 0.34, stoneMat, s * pylonX, STRIP_Y + 0.34 + pylonH / 2, 0, g);
      pil.castShadow = true;
      var orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.17, 12, 10),
        new THREE.MeshStandardMaterial({
          color: lane.col, emissive: lane.col, emissiveIntensity: 2.4, roughness: 0.2
        })
      );
      orb.position.set(s * pylonX, STRIP_Y + 0.34 + pylonH + 0.22, 0); g.add(orb);
    });
    var arch = new THREE.Mesh(new THREE.TorusGeometry(pylonX, 0.15, 10, 24, Math.PI), trimMat);
    arch.position.y = STRIP_Y + 0.34 + pylonH; arch.castShadow = true; g.add(arch);
    var main = new THREE.Mesh(new THREE.OctahedronGeometry(big ? 0.82 : 0.62, 0), mat);
    main.scale.y = 2.15;
    main.position.y = big ? 2.05 : 1.62;
    main.castShadow = true; g.add(main);
    [[-0.72, 0.95, 0.5], [0.74, 1.2, -0.45], [0.45, 0.7, 0.75], [-0.5, 0.62, -0.7]].forEach(function (p) {
      var sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.30, 0), mat);
      sh.scale.y = 1.9;
      sh.position.set(p[0] * (big ? 1 : 0.8), p[1], p[2] * 0.4);
      sh.rotation.z = p[2] * 0.5; sh.castShadow = true; g.add(sh);
    });
    var halo = new THREE.Mesh(
      new THREE.TorusGeometry(big ? 1.02 : 0.8, 0.045, 8, 40),
      new THREE.MeshBasicMaterial({
        color: lane.col, transparent: true, opacity: 0.85,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    halo.rotation.x = Math.PI / 2.25;
    halo.position.y = big ? 2.0 : 1.6; g.add(halo);
    anim.halos.push(halo);
    var cl = new THREE.PointLight(lane.col, big ? 90 : 50, 15, 2);
    cl.position.y = 2.2; g.add(cl);
    g.position.set(lane.x, 0, CRYSTAL_Z[side]);
    if (!big) g.scale.setScalar(0.8);
    group.add(g);
    aoDisc(lane.x, CRYSTAL_Z[side], big ? 2.0 : 1.6, STRIP_Y + 0.012);
    var hpSprite = textSprite('♥ 30',
      big ? '#ffd9d9' : '#d9ffe2',
      big ? 'rgba(60,8,16,.9)' : 'rgba(8,44,24,.9)',
      big ? 0.60 : 0.54, true); // smaller + depth-tested: never a giant overlay
    hpSprite.position.set(lane.x, big ? 4.55 : 2.95, big ? -5.45 : CRYSTAL_Z.player);
    group.add(hpSprite);
    var ref = {
      group: g, mesh: main, material: mat, halo: halo, light: cl,
      hpSprite: hpSprite, side: side, lane: lane.id,
      position: new THREE.Vector3(lane.x, big ? 2.05 : 1.3, CRYSTAL_Z[side])
    };
    anim.crystals.push(ref);
    return ref;
  }

  var stripTex = marbleTex.clone();
  stripTex.wrapS = stripTex.wrapT = THREE.RepeatWrapping;
  stripTex.repeat.set(1.5, 4.5); stripTex.needsUpdate = true;
  var lanesOut = LANES.map(function (lane) {
    var strip = new THREE.Mesh(
      new THREE.BoxGeometry(3.9, 0.14, 12.6),
      new THREE.MeshStandardMaterial({
        map: stripTex,
        color: new THREE.Color(lane.col).lerp(new THREE.Color(0x9a8a9e), 0.72),
        roughness: 0.55, emissive: lane.col, emissiveIntensity: 0.05
      })
    );
    strip.position.set(lane.x, 0.20, -0.4);
    strip.receiveShadow = true; group.add(strip);
    [-1.98, 1.98].forEach(function (dx) {
      var edge = new THREE.Mesh(
        new THREE.BoxGeometry(0.13, 0.17, 12.6),
        new THREE.MeshStandardMaterial({
          color: lane.col, emissive: lane.col, emissiveIntensity: 1.5, roughness: 0.3
        })
      );
      edge.position.set(lane.x + dx, 0.22, -0.4); group.add(edge);
    });
    // 2 slot rings per side + faint inner disc (unit base sits at STRIP_Y)
    var rings = { opponent: [], player: [] };
    ['opponent', 'player'].forEach(function (side) {
      SLOT_Z[side].forEach(function (z) {
        var ringCol = side === 'opponent' ? 0xffd98a : lane.col;
        var ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.98, 0.05, 8, 36),
          new THREE.MeshStandardMaterial({
            color: ringCol, emissive: side === 'opponent' ? 0xc9973f : lane.col,
            emissiveIntensity: 0.9, roughness: 0.35, metalness: 0.5
          })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.set(lane.x, STRIP_Y + 0.03, z);
        group.add(ring);
        rings[side].push(ring);
        var disc = new THREE.Mesh(
          new THREE.CircleGeometry(0.94, 32),
          new THREE.MeshBasicMaterial({
            color: lane.col, transparent: true, opacity: 0.10, depthWrite: false
          })
        );
        disc.rotation.x = -Math.PI / 2;
        disc.position.set(lane.x, STRIP_Y + 0.012, z);
        group.add(disc);
      });
    });
    var arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.95, 4),
      new THREE.MeshBasicMaterial({ color: lane.col, transparent: true, opacity: 0.75 })
    );
    arrow.rotation.x = -Math.PI / 2; arrow.rotation.y = Math.PI / 4;
    arrow.position.set(lane.x, STRIP_Y + 0.05, 0.15); group.add(arrow);

    var nameSp = textSprite('JALUR ' + lane.name, lane.css, 'rgba(16,8,26,.88)', 0.88);
    nameSp.position.set(lane.x, 6.0, -6.9); group.add(nameSp);

    return {
      id: lane.id, name: lane.name, x: lane.x, color: lane.col, css: lane.css,
      slots: {
        opponent: SLOT_Z.opponent.map(function (z) { return new THREE.Vector3(lane.x, STRIP_Y, z); }),
        player: SLOT_Z.player.map(function (z) { return new THREE.Vector3(lane.x, STRIP_Y, z); })
      },
      rings: rings,
      crystals: {
        opponent: crystalCluster(lane, 'opponent'),
        player: crystalCluster(lane, 'player')
      },
      nameSprite: nameSp
    };
  });

  // ------------------------------------------------------------------ API
  function setCrystalHP(laneIdx, side, hp, maxHp) {
    var lane = lanesOut[laneIdx];
    if (!lane || !lane.crystals[side]) return;
    var ref = lane.crystals[side];
    var frac = maxHp > 0 ? Math.max(0, Math.min(1, hp / maxHp)) : 0;
    ref.hpSprite.userData.redraw('♥ ' + Math.max(0, hp));
    ref.material.emissiveIntensity = hp <= 0 ? 0.08 : 0.26 + 0.38 * frac;
    ref.halo.visible = hp > 0;
    ref.light.intensity = hp <= 0 ? 0 : (side === 'opponent' ? 90 : 50) * (0.35 + 0.65 * frac);
    ref.mesh.rotation.z = hp <= 0 ? 0.35 : 0; // shattered lean when destroyed
  }

  // fade/shrink crystal HP + lane-name sprites (legendary arrival close-up)
  function setLabelFade(k) {
    var sprites = anim.crystals.map(function (c) { return c.hpSprite; })
      .concat(lanesOut.map(function (l) { return l.nameSprite; }));
    sprites.forEach(function (sp) {
      sp.material.opacity = Math.max(0.05, Math.min(1, k));
      var s = 0.55 + 0.45 * Math.max(0, Math.min(1, k));
      sp.scale.copy(sp.userData.baseScale).multiplyScalar(s);
    });
  }

  function update(t) {
    anim.halos.forEach(function (h, i) {
      h.rotation.z = t * 0.7 + i;
      h.position.y += Math.sin(t * 1.6 + i * 1.7) * 0.0006;
    });
    anim.crystals.forEach(function (c, i) {
      c.mesh.rotation.y = Math.sin(t * 0.45 + i) * 0.16;
    });
    anim.flames.forEach(function (f, i) {
      var s = 1 + Math.sin(t * 9 + i * 2.4) * 0.10 + Math.sin(t * 23 + i) * 0.05;
      f.scale.set(s, 1 + Math.sin(t * 11 + i * 1.9) * 0.16, s);
    });
    if (anim.heart) anim.heart.rotation.y = t * 0.25;
    anim.wisps.forEach(function (w) {
      w.mesh.position.y = w.baseY + Math.sin(t * 1.1 + w.phase) * 0.22;
      w.mesh.rotation.y = t * 0.8 + w.phase;
    });
    if (anim.particles) {
      var pos = anim.particles.points.geometry.attributes.position;
      var base = anim.particles.base, seed = anim.particles.seed;
      for (var i = 0; i < seed.length; i++) {
        var y = base[i * 3 + 1] + ((t * seed[i] * 0.9) % 20);
        pos.array[i * 3 + 1] = y > 15 ? y - 20 : y;
        pos.array[i * 3] = base[i * 3] + Math.sin(t * 0.6 + i) * 0.35;
      }
      pos.needsUpdate = true;
    }
  }

  function dispose() {
    if (group.parent) group.parent.remove(group);
    group.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
  }

  return {
    id: P.id, name: P.name, group: group, lights: lights,
    fog: { color: P.fog.color, near: P.fog.near, far: P.fog.far },
    lanes: lanesOut,
    // flat conveniences for the integrator
    slotPositions: lanesOut.map(function (l) { return l.slots; }),
    crystals: lanesOut.map(function (l) { return l.crystals; }),
    pillars: pillars,
    floorY: FLOOR_Y, stripY: STRIP_Y,
    setCrystalHP: setCrystalHP,
    setLabelFade: setLabelFade,
    update: update,
    dispose: dispose
  };
}

var api = { buildArena: buildArena, ARENA_LIST: ARENA_LIST, ARENAS: ARENAS };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else {
  var AD = (window.AD = window.AD || {});
  AD.buildArena = buildArena;
  AD.ARENA_LIST = ARENA_LIST;
  AD.ARENAS = ARENAS;
}
})();
