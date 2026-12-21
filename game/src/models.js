// Aether Duel — procedural living 3D models for every catalogue card (43).
// Pure local code, no external assets. Works as a plain browser script
// (window.AD.MODELS) and under Node (module.exports) for tests/tooling.
//
//   const m = AD.MODELS.buildModel('zeus', THREE);   // THREE.Group, base at y=0
//   scene.add(m);
//   m.userData.idle(tSeconds);                       // call every frame
//   m.userData.parts  // {head, armL, armR, wingL, wingR, tail, tentacles[], weapon, aura, ...}
//   m.userData.meta   // {id, rarity, scale, height, meshes(draw-call estimate)}
//
// Models face +Z. Rarity scale: Common .78 / Rare .95 / Epic 1.18 /
// Legendary 1.45 (Fusion Epic 1.26, Fusion Legendary 1.58). Materials and
// primitive geometries are cached/shared across all models.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MODELS = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

/* ================= shared caches ================= */
var MATC = {}, GEOC = {}, TEXC = {};
function shadeColor(hex, f) {
  var r = Math.min(255, Math.round(((hex >> 16) & 255) * f)),
      g = Math.min(255, Math.round(((hex >> 8) & 255) * f)),
      b = Math.min(255, Math.round((hex & 255) * f));
  return (r << 16) | (g << 8) | b;
}
// Procedural surface texture (tone variation + bump): no flat plastic surfaces.
// Kinds: skin, cloth, leather, metal, hair, fur, scale, feather, stone, grain.
function surfaceTex(THREE, kind) {
  if (TEXC[kind] !== undefined) return TEXC[kind];
  TEXC[kind] = null;
  if (typeof document === 'undefined' || !document.createElement) return null;
  try {
    var S = 128, cv = document.createElement('canvas'); cv.width = cv.height = S;
    var x = cv.getContext('2d'), seed = 9871;
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    x.fillStyle = '#f4f1ec'; x.fillRect(0, 0, S, S);
    var i, j, g;
    if (kind === 'cloth') {                       // woven threads
      for (i = 0; i < S; i += 3) {
        x.fillStyle = (i / 3) % 2 ? 'rgba(120,105,90,.055)' : 'rgba(255,255,255,.05)';
        x.fillRect(i, 0, 2, S); x.fillRect(0, i, S, 2);
      }
      for (i = 0; i < 260; i++) { x.fillStyle = 'rgba(90,75,60,.12)'; x.fillRect(rnd() * S, rnd() * S, 2, 1); }
    } else if (kind === 'scale') {                // overlapping scale arcs
      for (j = 0; j < 9; j++) for (i = 0; i < 9; i++) {
        var cx = i * 16 + (j % 2) * 8, cy = j * 14;
        g = x.createRadialGradient(cx, cy, 2, cx, cy, 13);
        g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(.75, 'rgba(150,150,150,.10)');
        g.addColorStop(1, 'rgba(40,40,40,.42)');
        x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
      }
    } else if (kind === 'feather') {              // barbs + shaft
      for (i = -S; i < S * 2; i += 4) {
        x.strokeStyle = (i / 4) % 2 ? 'rgba(70,60,50,.26)' : 'rgba(255,255,255,.20)';
        x.beginPath(); x.moveTo(i, S); x.lineTo(i + S * .55, 0); x.stroke();
      }
      x.fillStyle = 'rgba(80,65,50,.45)'; x.fillRect(S / 2 - 1, 0, 3, S);
    } else if (kind === 'hair' || kind === 'fur') { // strand streaks
      for (i = 0; i < 340; i++) {
        var hx = rnd() * S;
        x.strokeStyle = rnd() > .5 ? 'rgba(50,40,32,.075)' : 'rgba(255,255,255,.06)';
        x.beginPath(); x.moveTo(hx, rnd() * S * .4);
        x.quadraticCurveTo(hx + (rnd() - .5) * 7, S * .55, hx + (rnd() - .5) * 10, S); x.stroke();
      }
    } else if (kind === 'metal') {                // brushed streaks + patina blotches
      for (i = 0; i < 420; i++) {
        x.strokeStyle = rnd() > .5 ? 'rgba(90,85,80,.13)' : 'rgba(255,255,255,.15)';
        var mx = rnd() * S, my = rnd() * S;
        x.beginPath(); x.moveTo(mx, my); x.lineTo(mx + 14 + rnd() * 30, my + (rnd() - .5) * 2); x.stroke();
      }
      for (i = 0; i < 22; i++) { x.fillStyle = 'rgba(105,90,70,.13)';
        x.beginPath(); x.arc(rnd() * S, rnd() * S, 4 + rnd() * 13, 0, 6.29); x.fill(); }
    } else if (kind === 'leather' || kind === 'stone') {
      for (i = 0; i < 240; i++) {
        x.fillStyle = rnd() > .5 ? 'rgba(80,65,52,.16)' : 'rgba(255,255,255,.15)';
        x.beginPath(); x.ellipse(rnd() * S, rnd() * S, 3 + rnd() * 11, 2 + rnd() * 7, rnd() * 3, 0, 6.29); x.fill();
      }
      for (i = 0; i < 60; i++) { x.strokeStyle = 'rgba(60,48,38,.22)';
        x.beginPath(); var lx = rnd() * S, ly = rnd() * S;
        x.moveTo(lx, ly); x.lineTo(lx + (rnd() - .5) * 22, ly + (rnd() - .5) * 22); x.stroke(); }
    } else {                                      // skin / grain: soft warm blotches + pores
      for (i = 0; i < 150; i++) {
        var bx = rnd() * S, by = rnd() * S;
        g = x.createRadialGradient(bx, by, 1, bx, by, 9 + rnd() * 20);
        g.addColorStop(0, rnd() > .5 ? 'rgba(205,155,120,.10)' : 'rgba(255,238,220,.10)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.fillRect(0, 0, S, S);
      }
      for (i = 0; i < 1100; i++) { x.fillStyle = 'rgba(115,82,60,.08)'; x.fillRect(rnd() * S, rnd() * S, 1, 1); }
      for (i = 0; i < 90; i++) { x.strokeStyle = 'rgba(130,95,70,.07)'; var wx = rnd() * S, wy = rnd() * S;
        x.beginPath(); x.moveTo(wx, wy); x.lineTo(wx + 4 + rnd() * 9, wy + (rnd() - .5) * 3); x.stroke(); }
    }
    var tex = new THREE.CanvasTexture(cv);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    var rep = { cloth: 4, scale: 3, hair: 3, fur: 3, feather: 1, metal: 2, leather: 2, stone: 2 }[kind] || 2;
    tex.repeat.set(rep, rep);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    TEXC[kind] = tex; return tex;
  } catch (e) { return null; }
}
var BUMP = { skin: .20, grain: .07, cloth: .09, leather: .16, metal: .07, hair: .05, fur: .08, scale: .42, feather: .28, stone: .32 };
function mat(THREE, color, o) {
  o = o || {};
  var rough = o.rough != null ? o.rough : .62, metal = o.metal || 0;
  var tex = o.tex || (o.basic ? null : metal >= .55 ? 'metal' : rough >= .9 ? 'cloth' :
    rough >= .76 ? 'leather' : 'grain');
  var key = color + '|' + rough + '|' + metal + '|' +
    (o.emissive || 0) + '|' + (o.ei || 0) + '|' + (o.opacity != null ? o.opacity : 1) + '|' +
    (o.flat ? 1 : 0) + '|' + (o.side || 0) + '|' + (o.basic ? 1 : 0) + '|' + (tex || '') + '|' + (o.vc ? 1 : 0);
  if (!MATC[key]) {
    var p = { color: color, roughness: rough, metalness: metal };
    if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = o.ei != null ? o.ei : .8; }
    if (o.opacity != null && o.opacity < 1) { p.transparent = true; p.opacity = o.opacity; }
    if (o.flat) p.flatShading = true;
    if (o.side) p.side = THREE.DoubleSide;
    if (o.additive) { p.transparent = true; p.blending = THREE.AdditiveBlending; p.depthWrite = false; }
    if (o.basic) { var bp = { color: color };
      if (p.transparent) { bp.transparent = true; bp.opacity = p.opacity; }
      if (p.blending) { bp.blending = p.blending; bp.depthWrite = false; }
      if (p.side) bp.side = p.side;
      MATC[key] = new THREE.MeshBasicMaterial(bp);
    } else {
      if (tex) { var t = surfaceTex(THREE, tex);
        if (t) { p.map = t; p.bumpMap = t; p.bumpScale = BUMP[tex] != null ? BUMP[tex] : .25; } }
      if (o.vc) p.vertexColors = true;
      MATC[key] = new THREE.MeshStandardMaterial(p);
    }
  }
  return MATC[key];
}
function geo(THREE, key, make) { if (!GEOC[key]) GEOC[key] = make(); return GEOC[key]; }
function G(THREE) { // shared unit geometries, sized via mesh.scale
  return {
    sph: geo(THREE, 'sph', function () { return new THREE.SphereGeometry(1, 14, 10); }),
    sphLo: geo(THREE, 'sphLo', function () { return new THREE.SphereGeometry(1, 12, 9); }),
    sphS: geo(THREE, 'sphS', function () { return new THREE.SphereGeometry(1, 10, 7); }),
    cyl: geo(THREE, 'cyl', function () { return new THREE.CylinderGeometry(1, 1, 1, 14); }),
    cylT: geo(THREE, 'cylT', function () { return new THREE.CylinderGeometry(.62, 1, 1, 14); }), // tapered, thin end +Y
    cone: geo(THREE, 'cone', function () { return new THREE.ConeGeometry(1, 1, 12); }),
    box: geo(THREE, 'box', function () { return new THREE.BoxGeometry(1, 1, 1); }),
    tor: geo(THREE, 'tor', function () { return new THREE.TorusGeometry(1, .12, 9, 36); }),
    torThin: geo(THREE, 'torThin', function () { return new THREE.TorusGeometry(1, .045, 8, 44); }),
    octa: geo(THREE, 'octa', function () { return new THREE.OctahedronGeometry(1, 0); }),
    dode: geo(THREE, 'dode', function () { return new THREE.DodecahedronGeometry(1, 0); }),
    disc: geo(THREE, 'disc', function () { return new THREE.CylinderGeometry(1, 1, .16, 28); })
  };
}

/* ================= builder context ================= */
// Every builder receives ctx c: {T:THREE, g:geometries, parts, anim:[fn(t)], rng}
function makeCtx(THREE, seed) {
  var s = seed || 12345;
  var c = { T: THREE, g: G(THREE), parts: {}, anim: [],
    rng: function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; } };
  c.mat = function (color, o) { return mat(THREE, color, o); };
  // mesh helper: parent, geometry, material, pos, scale, rotation
  c.m = function (parent, geometry, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x || 0, y || 0, z || 0);
    mesh.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh); return mesh;
  };
  c.ell = function (p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    return c.m(p, c.g.sph, material, x, y, z, sx, sy, sz, rx, ry, rz);
  };
  c.grp = function (p, x, y, z, rx, ry, rz) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    g.rotation.set(rx || 0, ry || 0, rz || 0); if (p) p.add(g); return g;
  };
  // tapered limb/bone segment between two points (r1 at a, r2 at b)
  c.seg = function (p, ax, ay, az, bx, by, bz, r1, r2, material) {
    var a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
    var d = b.clone().sub(a), len = d.length();
    var key = 'seg' + Math.round(r1 * 200) + '_' + Math.round(r2 * 200) + '_' + Math.round(len * 50);
    var geometry = geo(THREE, key, function () { return new THREE.CylinderGeometry(r2, r1, len, 10); });
    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(a).add(b).multiplyScalar(.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mesh.castShadow = true; p.add(mesh); return mesh;
  };
  // smooth tapered tube along a curve (tails, tentacles, necks, snakes) — dragon technique
  c.tube = function (p, pts, r0, r1, material, segN, bulge) {
    segN = segN || 30;
    var v = pts.map(function (q) { return new THREE.Vector3(q[0], q[1], q[2]); });
    var curve = new THREE.CatmullRomCurve3(v);
    var frames = curve.computeFrenetFrames(segN, false), radial = 8;
    var pos = [], nor = [], idx = [], uv = [];
    for (var i = 0; i <= segN; i++) {
      var t = i / segN, pt = curve.getPointAt(t);
      var r = (r0 + (r1 - r0) * t) * (1 + (bulge || 0) * Math.sin(t * Math.PI));
      var N = frames.normals[i], B = frames.binormals[i];
      for (var j = 0; j <= radial; j++) {
        var a = j / radial * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        var nx = ca * N.x + sa * B.x, ny = ca * N.y + sa * B.y, nz = ca * N.z + sa * B.z;
        pos.push(pt.x + nx * r, pt.y + ny * r, pt.z + nz * r); nor.push(nx, ny, nz); uv.push(j / radial * 3, t * 6);
      }
    }
    for (var i2 = 0; i2 < segN; i2++) for (var j2 = 0; j2 < radial; j2++) {
      var a2 = i2 * (radial + 1) + j2, b2 = a2 + radial + 1;
      idx.push(a2, b2, a2 + 1, b2, b2 + 1, a2 + 1);
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geometry.setIndex(idx);
    var mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true; mesh.userData.curve = curve; p.add(mesh); return mesh;
  };
  // lathe profile [[r,y],...] — robes, cuirasses, shells, vessels
  c.lathe = function (p, profile, material, x, y, z, sx, sy, sz) {
    var key = 'lat' + profile.map(function (q) { return q[0] + ',' + q[1]; }).join(';');
    var geometry = geo(THREE, key, function () {
      return new THREE.LatheGeometry(profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); }), 26);
    });
    return c.m(p, geometry, material, x, y, z, sx, sy, sz);
  };
  // parametric sculpted surface: fn(u,v) -> [x,y,z] or [x,y,z, r,g,b] vertex tint.
  // wrapU closes the seam (normals welded). This is the anti-primitive core:
  // torsos, limbs, robes, capes, beards, feathers are one smooth surface each.
  c.sculpt = function (parent, material, fn, nu, nv, wrapU) {
    var mesh = new THREE.Mesh(gridGeometry(THREE, fn, nu, nv, wrapU), material);
    mesh.castShadow = true; mesh.receiveShadow = true;
    if (parent) parent.add(mesh);
    return mesh;
  };
  // muscle-profile limb (upperArm/forearm/thigh/shin) aimed from->to
  c.limb = function (parent, kind, ax, ay, az, bx, by, bz, material, bulk) {
    var a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
    var d = b.clone().sub(a), len = d.length();
    var mesh = new THREE.Mesh(limbGeometry(THREE, kind), material);
    mesh.position.copy(a);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize());
    mesh.scale.set(bulk || 1, len, bulk || 1);
    mesh.castShadow = true; mesh.receiveShadow = false;
    parent.add(mesh); return mesh;
  };
  // flat shaped membrane (wings, fins, capes) from 2D outline points
  c.shape = function (p, pts, material, x, y, z, rx, ry, rz) {
    var s = new THREE.Shape();
    s.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) {
      if (pts[i].length === 4) s.quadraticCurveTo(pts[i][0], pts[i][1], pts[i][2], pts[i][3]);
      else s.lineTo(pts[i][0], pts[i][1]);
    }
    s.closePath();
    var mesh = new THREE.Mesh(new THREE.ShapeGeometry(s, 10), material);
    mesh.position.set(x || 0, y || 0, z || 0); mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.castShadow = true; p.add(mesh); return mesh;
  };
  // particle cloud (embers / sparks / bubbles / souls), animated by idle
  c.particles = function (p, n, color, size, spread, height, y0) {
    var arr = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var a = c.rng() * Math.PI * 2, r = spread * (0.35 + c.rng() * 0.85);
      arr[i * 3] = Math.cos(a) * r; arr[i * 3 + 1] = (y0 || 0) + c.rng() * height; arr[i * 3 + 2] = Math.sin(a) * r;
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    var pts = new THREE.Points(geometry, new THREE.PointsMaterial({ color: color, size: size * .36,
      transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts);
    var ph = c.rng() * 6.28;
    c.anim.push(function (t) { pts.rotation.y = t * .55 + ph; pts.position.y = Math.sin(t * 1.7 + ph) * .07; });
    return pts;
  };
  // register an idle animator with captured base transform
  c.bob = function (obj, amp, speed, phase) {
    var y = obj.position.y, ph = phase || 0;
    c.anim.push(function (t) { obj.position.y = y + Math.sin(t * speed + ph) * amp; });
  };
  c.sway = function (obj, axis, amp, speed, phase) {
    var base = obj.rotation[axis], ph = phase || 0;
    c.anim.push(function (t) { obj.rotation[axis] = base + Math.sin(t * speed + ph) * amp; });
  };
  return c;
}

/* ================= sculpted anatomy geometry =================
   One smooth parametric surface per body part. Muscle relief is smooth
   gaussian displacement integrated into the surface (pectorals, abdominals,
   obliques, serratus, traps, scapulae) with shallow grooves between them —
   defined "roti sobek" abs that read as flesh, never stacked blocks.
   Vertex tint darkens grooves / warms crests so definition survives any light. */
function sstep(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
function gauss(x, y, cx, cy, sx, sy) {
  var dx = (x - cx) / sx, dy = (y - cy) / sy;
  return Math.exp(-(dx * dx + dy * dy));
}
function profileAt(pts, y) { // pts [[y,v],...] smooth interpolation
  if (y <= pts[0][0]) return pts[0][1];
  for (var i = 1; i < pts.length; i++) if (y <= pts[i][0]) {
    var t = (y - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]);
    t = t * t * (3 - 2 * t);
    return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t;
  }
  return pts[pts.length - 1][1];
}
function gridGeometry(THREE, fn, nu, nv, wrapU) {
  var pos = [], col = [], uv = [], idx = [], hasCol = false;
  for (var j = 0; j <= nv; j++) for (var i = 0; i <= nu; i++) {
    var u = i / nu, v = j / nv, q = fn(u, v);
    pos.push(q[0], q[1], q[2]); uv.push(u * 1.6, v * 1.6);
    if (q.length > 3) { hasCol = true; col.push(q[3], q[4], q[5]); } else col.push(1, 1, 1);
  }
  for (var j2 = 0; j2 < nv; j2++) for (var i2 = 0; i2 < nu; i2++) {
    var a = j2 * (nu + 1) + i2, b = a + nu + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (hasCol) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  if (wrapU) { // weld seam normals (seam sits at the back for body parts)
    var n = g.attributes.normal;
    for (var j3 = 0; j3 <= nv; j3++) {
      var i0 = j3 * (nu + 1), i1 = i0 + nu;
      var nx = (n.getX(i0) + n.getX(i1)) / 2, ny = (n.getY(i0) + n.getY(i1)) / 2, nz = (n.getZ(i0) + n.getZ(i1)) / 2;
      var l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      n.setXYZ(i0, nx / l, ny / l, nz / l); n.setXYZ(i1, nx / l, ny / l, nz / l);
    }
  }
  return g;
}
// Torso in torso-local space: hips y~-0.1, waist .12, chest .42, neck base .66.
// muscle 0..1 definition strength; female: bust + narrower waist, softer abs.
// Cross-section is a superellipse (flatter front/back, fuller sides) and all
// relief is low-amplitude, wide-gaussian displacement, so pecs/abs read as
// flesh over a ribcage -- never a shelf, stacked rolls or painted blocks.
function torsoGeometry(THREE, female, muscle) {
  var key = 'torso' + (female ? 'F' : 'M') + Math.round(muscle * 4);
  return geo(THREE, key, function () {
    var rxP = female
      ? [[-.16, .02], [-.10, .142], [0, .168], [.12, .133], [.24, .142], [.36, .164], [.46, .168], [.54, .142], [.61, .088], [.67, .056]]
      : [[-.16, .02], [-.10, .138], [0, .164], [.12, .144], [.24, .156], [.36, .194], [.45, .206], [.53, .190], [.60, .126], [.67, .058]];
    var rzP = female
      ? [[-.16, .02], [-.10, .102], [0, .118], [.12, .095], [.24, .101], [.36, .114], [.46, .112], [.54, .097], [.61, .067], [.67, .05]]
      : [[-.16, .02], [-.10, .100], [0, .117], [.12, .102], [.24, .110], [.36, .128], [.45, .133], [.53, .120], [.60, .089], [.67, .052]];
    var m = muscle, absM = female ? m * .45 : m;
    return gridGeometry(THREE, function (u, v) {
      var y = -0.16 + v * 0.83;
      var a = -Math.PI / 2 + u * Math.PI * 2;      // seam at back centre
      var ca = Math.cos(a), sa = Math.sin(a);       // sa>0 = front (+Z)
      var rx = profileAt(rxP, y), rz = profileAt(rzP, y);
      // superellipse section: exponent <1 flattens front/back planes
      var x = rx * Math.sign(ca) * Math.pow(Math.abs(ca), .80);
      var z = rz * Math.sign(sa) * Math.pow(Math.abs(sa), .92);
      var d = 0;
      var front = sstep(-.15, .55, sa), back = sstep(-.15, .55, -sa);
      var ax = Math.abs(x);
      if (front > 0.01) {
        if (female) { // integrated bust, soft cleavage valley
          d += .038 * (gauss(x, y, -.080, .392, .066, .082) + gauss(x, y, .080, .392, .066, .082)) * front;
          d -= .010 * gauss(x, y, 0, .40, .02, .09) * front;
          d += .008 * gauss(x, y, 0, .298, .09, .05) * front;            // underbust curve
        } else {      // pectorals: broad fans sweeping to the armpit, soft lower edge
          var pec = gauss(x, y, -.098, .438, .112, .088) + gauss(x, y, .098, .438, .112, .088);
          d += (.010 + .021 * m) * pec * front;
          d += .006 * (gauss(x, y, -.150, .462, .062, .062) + gauss(x, y, .150, .462, .062, .062)) * front; // pec->deltoid fan
          d -= (.003 + .007 * m) * gauss(x, y, 0, .348, .150, .018) * front;   // under-pec shadow line
          d -= .005 * gauss(x, y, 0, .45, .015, .080) * front;                 // sternum groove
          d += .006 * (gauss(x, y, -.098, .542, .088, .026) + gauss(x, y, .098, .542, .088, .026)) * front; // clavicles
          d += .005 * gauss(x, y, 0, .575, .070, .035) * front;                // suprasternal / trap front
        }
        // abdominals ("roti sobek"): tall soft bellies, hairline grooves.
        // Wide sy + low amplitude + gentle tint = definition without rolls.
        var rows = [.290, .208, .126];
        for (var r = 0; r < 3; r++)
          d += (.007 + .023 * absM) * (gauss(x, y, -.050, rows[r], .047, .045) +
                                       gauss(x, y, .050, rows[r], .049, .046)) * front;
        d -= (.003 + .007 * absM) * gauss(x, y, 0, .205, .010, .135) * front;        // linea alba
        d -= (.0025 + .006 * absM) * (gauss(x, y, 0, .249, .095, .009) +
                                      gauss(x, y, 0, .167, .095, .009)) * front;    // tendinous lines
        d -= .005 * gauss(x, y, 0, .082, .012, .015) * front;                        // navel
        d += .004 * gauss(x, y, 0, .045, .075, .045) * front;                        // lower-abdomen fullness
        // obliques sweeping down to the hips + Adonis V groove
        var obX = .126 + Math.max(0, .26 - y) * .16;
        d += (.004 + .010 * absM) * (gauss(x, y, -obX, .175, .042, .100) +
                                     gauss(x, y, obX, .175, .042, .100)) * front;
        var vLine = Math.abs(ax - (.060 + Math.max(0, y - .01) * .55));
        d -= .004 * absM * Math.exp(-(vLine * vLine) / .00022) * sstep(-.02, .05, y) * (1 - sstep(.10, .17, y)) * front;
        // serratus fingers under the pecs, sides
        if (!female) for (var k2 = 0; k2 < 3; k2++)
          d += .005 * m * (gauss(x, y, -.168, .342 - k2 * .042, .032, .024) +
                           gauss(x, y, .168, .342 - k2 * .042, .032, .024)) * front;
      }
      // deltoid root / shoulder blend bump on each side of the ribcage,
      // so the arm emerges from the torso instead of balling onto it
      var sideW = Math.pow(Math.abs(ca), 3);
      d += (.010 + .014 * m) * gauss(y, 0, .505, 0, .085, 1) * sideW;
      if (back > 0.01) { // trapezius, scapulae, lats, spine groove
        d += .017 * (0.4 + 0.6 * m) * gauss(x, y, 0, .555, .118, .058) * back;
        d += .011 * (0.4 + 0.6 * m) * (gauss(x, y, -.090, .425, .064, .078) +
                                       gauss(x, y, .090, .425, .064, .078)) * back;
        d += .013 * (0.4 + 0.6 * m) * (gauss(x, y, -.146, .30, .050, .115) +
                                       gauss(x, y, .146, .30, .050, .115)) * back;
        d -= .007 * gauss(x, y, 0, .34, .015, .20) * back;
        d += .009 * (gauss(x, y, -.073, .02, .06, .07) + gauss(x, y, .073, .02, .06, .07)) * back; // glute shelf top
      }
      var shade = Math.min(1.07, Math.max(.72, 1 + d * 3.4));
      return [x + ca * d, y, z + sa * d, shade, shade * (d < 0 ? .945 : .988), shade * (d < 0 ? .915 : .975)];
    }, 40, 32, true);
  });
}
// Limb along -Y, unit length. Smooth radius profile + angular muscle
// bellies with a centre-line bow, so a limb is one continuous muscle mass
// (bicep/tricep, brachioradialis, quads, calf) -- never a seamed cylinder.
// End radii match the neighbouring segment / joint sphere at elbow & wrist.
function limbGeometry(THREE, kind) {
  return geo(THREE, 'limb' + kind, function () {
    var P = {
      upperArm: { r: [[0, .068], [.14, .080], [.38, .074], [.66, .059], [.88, .046], [1, .024]],
        belly: [[.40, 1, .037, .30], [.34, -1, .031, .32], [.10, 0, .026, .20]], bow: .012 },   // bicep/tricep/deltoid
      forearm: { r: [[0, .028], [.16, .057], [.42, .048], [.72, .037], [.92, .030], [1, .027]],
        belly: [[.22, 1, .017, .26], [.30, -1, .013, .30], [.18, 0, .015, .22]], bow: .007 },   // brachioradialis/flexors
      thigh: { r: [[0, .102], [.22, .100], [.52, .085], [.84, .066], [1, .057]],
        belly: [[.34, 1, .021, .32], [.30, -1, .017, .32], [.12, 0, .011, .24]], bow: .008 },   // quads/hamstrings
      shin: { r: [[0, .058], [.16, .066], [.45, .051], [.80, .037], [1, .032]],
        belly: [[.22, -1, .023, .26], [.55, 1, .006, .34]], bow: -.004 }                          // calf (gastrocnemius)
    }[kind];
    return gridGeometry(THREE, function (u, v) {
      var a = -Math.PI / 2 + u * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      var r = profileAt(P.r, v), d = 0;
      for (var i = 0; i < P.belly.length; i++) {
        var b = P.belly[i]; // [vCentre, front(+1)/back(-1)/side(0), amp, vSpread]
        var dirW = b[1] === 0 ? Math.pow(Math.abs(ca), 1.6) : sstep(-.25, .75, sa * b[1]);
        var dv = (v - b[0]) / b[3];
        d += b[2] * Math.exp(-dv * dv) * dirW;
        if (kind === 'shin' && b[1] === -1) // two calf heads, centre groove
          d -= .009 * Math.exp(-dv * dv) * sstep(.35, .95, -sa) * Math.exp(-(ca * ca) / .02);
        if (kind === 'upperArm' && b[1] === 1) // bicep/tricep side groove
          d -= .006 * Math.exp(-dv * dv) * Math.pow(Math.abs(ca), 4);
      }
      var rr = r + d, flat = kind === 'forearm' ? .90 : .95;
      // oval section (fuller front/back) + gentle bow of the whole mass
      var ex = Math.sign(ca) * Math.pow(Math.abs(ca), .88), ez = Math.sign(sa) * Math.pow(Math.abs(sa), .94);
      var shade = Math.min(1.05, Math.max(.80, 1 + d * 2.2));
      return [ex * rr, -v, ez * rr * flat + Math.sin(v * Math.PI) * P.bow,
              shade, shade * .988, shade * .975];
    }, 18, 14, true);
  });
}
// Head: sculpted skull -- narrower/taller than a ball, with temple, cheekbone,
// jaw-angle and chin planes, brow ridge, eye sockets and a flattened face
// plane. Width profile makes cheekbones the widest point, jaw narrower,
// chin narrower still; the underside of the jaw is lifted at sides/back.
function headGeometry(THREE, female) {
  return geo(THREE, 'head' + (female ? 'F' : 'M'), function () {
    var g = new THREE.SphereGeometry(1, 30, 20);
    var pos = g.attributes.position, col = [];
    var wP = [[-1, .60], [-.84, .74], [-.60, female ? .83 : .86], [-.34, .97],
              [-.05, .985], [.30, .95], [.65, .885], [1, .74]];
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      var ax = Math.abs(x), front = sstep(-.15, .65, z);
      x *= profileAt(wP, y);
      ax = Math.abs(x);
      // flatter face plane / fuller sides (superellipse-ish shaping)
      if (z > 0) z = Math.pow(z, .80) * (1 - .13 * sstep(.15, .95, y));  // forehead slope
      else z = -Math.pow(-z, .92) * 1.05;                                // occiput
      x = Math.sign(x) * Math.pow(ax, .94);
      ax = Math.abs(x);
      // planes & landmarks (unit space, front-weighted)
      z += .068 * gauss(ax, y, .36, .25, .30, .15) * front;              // brow ridge arcs
      z -= .020 * gauss(x, y, 0, .27, .13, .14) * front;                 // glabella dip
      z -= .072 * gauss(ax, y, .37, .03, .25, .19) * front;              // eye sockets
      z += .020 * gauss(ax, y, .40, -.16, .26, .13) * front;             // infraorbital rim
      x += Math.sign(x) * .030 * gauss(ax, y, .74, -.30, .27, .23);      // cheekbones (widest)
      z += .015 * gauss(ax, y, .62, -.32, .30, .24) * front;             // cheek front
      z -= .028 * gauss(ax, y, .54, -.54, .30, .20) * front;             // cheek hollow
      x += Math.sign(x) * (female ? .018 : .036) * gauss(ax, y, .60, -.64, .26, .20); // jaw angle / masseter
      z -= .016 * gauss(ax, y, .30, -.60, .10, .24) * front;             // nasolabial fold
      z -= .030 * gauss(x, y, 0, -.64, .36, .20) * front;                // mouth recess
      z += .075 * gauss(x, y, 0, -.90, .32, .18) * front;                // chin
      x -= Math.sign(x) * .042 * gauss(ax, y, .82, .36, .24, .30);       // temples
      // lift jaw underside at sides/back so the chin is a point, not a ball bottom
      var under = sstep(-.58, -1, y);
      y += .13 * under * (1 - gauss(x, z, 0, .75, .42, .45));
      y -= .018 * gauss(x, y, 0, -.95, .30, .16) * front;                // chin tip
      pos.setXYZ(i, x, y, z);
      // vertex tint: socket/temple/hollow shadow, cheek warmth, brow light
      var sock = gauss(ax, y, .37, .03, .27, .21) * front;
      var hollow = gauss(ax, y, .54, -.54, .32, .22) * front;
      var warm = gauss(ax, y, .52, -.40, .32, .26) * front;
      var sh = 1 - sock * .27 - hollow * .13 - under * .13 + .03 * gauss(x, y, 0, .55, .5, .4) * front;
      col.push(sh * (1 + warm * .045), sh * (1 - warm * .025), sh * (1 - warm * .065));
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  });
}
// Folded cloth surface (robe / skirt): profile rings + angular fold displacement.
function robeGeometry(THREE, topY, topR, hemR) {
  var key = 'robe' + topY + '_' + topR + '_' + hemR;
  return geo(THREE, key, function () {
    return gridGeometry(THREE, function (u, v) { // v: 0 hem -> 1 top
      var a = -Math.PI / 2 + u * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      var y = v * topY;
      var r = hemR + (topR - hemR) * Math.pow(v, 1.35) + Math.sin(v * Math.PI) * .020;
      var foldAmp = .016 + .068 * (1 - v);
      var fold = Math.sin(a * 9 + v * 2.2) * .65 + Math.sin(a * 17 - v * 3.1) * .35;
      r *= 1 + fold * foldAmp;
      y += (1 - v) * (1 - v) * .028 * Math.sin(a * 9 + .8);   // wavy hem
      var shade = Math.min(1.06, Math.max(.72, 1 + fold * .20 * (1 - v * .55)));
      return [ca * r, y, sa * r * .84, shade, shade * .99, shade * .985];
    }, 44, 20, true);
  });
}

/* ================= shared body parts ================= */
var SKIN = { light: 0xe2b28c, tan: 0xc28c64, deep: 0x94603a, pale: 0xd6bfa9, sea: 0x9fc4b8, ghost: 0xb9c4cc };

function eyes(c, head, color, x, y, z, r, glow) { // creature eyes: glossy + highlight
  var m = c.mat(color, glow ? { emissive: color, ei: 2.2, rough: .2, tex: 'grain' } : { rough: .18, tex: 'grain' });
  [-1, 1].forEach(function (s) {
    c.m(head, c.g.sphS, m, s * x, y, z, r, r * 1.15, r * .7);
    if (!glow) c.m(head, c.g.sphS, c.mat(0xffffff, { basic: true }), s * x - r * .3, y + r * .45, z + r * .62, r * .26, r * .26, r * .14);
  });
}
// Human head on the sculpted skull: almond eyes with lids/crease/brows, a
// sculpted nose (bridge -> dorsum -> tip -> alae, nostril shadow tucked
// underneath, never a peg with dots), natural lips, ears.
// o: {skin, female, eyeColor, eyeGlow, browColor, lips}
function humanHead(c, o) {
  var head = c.grp(null, 0, 0, 0);
  var skinHex = o.skin || SKIN.tan;
  var skin = c.mat(skinHex, { rough: .67, tex: 'skin' });
  var skinVC = c.mat(skinHex, { rough: .67, tex: 'skin', vc: 1 });
  var skinDark = c.mat(shadeColor(skinHex, .74), { rough: .62, tex: 'skin' });
  var skull = new c.T.Mesh(headGeometry(c.T, !!o.female), skinVC);
  skull.scale.set(o.female ? .123 : .128, o.female ? .212 : .220, o.female ? .150 : .158);
  skull.position.y = .012; skull.castShadow = true; skull.receiveShadow = true;
  head.add(skull);
  // ---- almond eyes: white, iris, pupil, catchlight, lids, crease, brow ----
  var irisC = o.eyeColor || 0x3a2415;
  var browM = c.mat(shadeColor(o.browColor || 0x2e2018, 1.02), { rough: .95, tex: 'hair' });
  [-1, 1].forEach(function (sd) {
    var ex = sd * .050, ey = .016, ez = .138;
    c.m(head, c.g.sphS, c.mat(0xe6d9c4, { rough: .38, tex: 'grain' }),
      ex, ey, ez, .021, .011, .009, 0, sd * .20, sd * -.07);                     // almond white, recessed in socket
    c.m(head, c.g.sphS,
      c.mat(irisC, o.eyeGlow ? { emissive: irisC, ei: 1.7, rough: .2, tex: 'grain' } : { rough: .22, tex: 'grain' }),
      ex, ey - .001, ez + .005, .0098, .0098, .0055);
    c.m(head, c.g.sphS, c.mat(0x120c08, { rough: .22, tex: 'grain' }), ex, ey - .001, ez + .0085, .0042, .0042, .0032);
    c.m(head, c.g.sphS, c.mat(0xffffff, { basic: true }), ex - .003, ey + .002, ez + .0105, .002, .002, .0016);
    // upper-lid hood: skin mass hanging over the top third of the iris,
    // with a crease line above it -- the eye sits IN the socket, not on it
    c.m(head, c.g.sphS, skin, ex, ey + .012, ez - .001, .024, .0065, .008, -.45, sd * .15, sd * -.06);
    c.tube(head, [[ex - sd * .021, ey + .019, ez + .004], [ex, ey + .0215, ez + .006],
      [ex + sd * .023, ey + .017, ez - .001]], .0016, .0013, skinDark, 8).castShadow = false; // lid crease
    c.tube(head, [[ex - sd * .019, ey - .0095, ez + .006], [ex, ey - .012, ez + .008],
      [ex + sd * .021, ey - .0085, ez + .001]], .0034, .0028, skin, 8);              // lower lid rim
    // brow: tapered, flatter arc set back on the brow ridge (no angry slash)
    c.tube(head, [[ex - sd * .025, ey + .029, ez + .008], [ex - sd * .008, ey + .032, ez + .010],
      [ex + sd * .014, ey + .032, ez + .008], [ex + sd * .032, ey + .030, ez + .002]], .009, .006, browM, 10).castShadow = false;
    // ear: outer shell + inner shadow, tucked to the narrower skull
    c.m(head, c.g.sphS, skin, sd * .121, -.022, -.006, .013, .034, .023, 0, sd * .18, sd * .06);
    c.m(head, c.g.sphS, skinDark, sd * .130, -.022, .001, .006, .019, .013, 0, sd * .18, 0);
  });
  // ---- sculpted nose: one surface, bridge blends into glabella, dorsum
  // widens to tip + alae, base recedes; edges embed into the face plane ----
  var nose = c.sculpt(head, skinVC, function (u, v) { // v 0 bridge -> 1 base
    var s2 = (u - .5) * 2, as = Math.abs(s2);
    // shorter + wider than a peg: broad bridge, wide alar base, low profile,
    // edges pulled back into the face plane so the surface blends, not sticks on
    var w = profileAt([[0, .030], [.35, .034], [.65, .038], [.85, .044], [1, .040]], v);
    var p = profileAt([[0, .002], [.30, .007], [.60, .012], [.78, .016], [.92, .013], [1, .006]], v);
    var y = .050 - v * .122 + sstep(.72, 1, v) * as * as * .010 - (1 - as) * sstep(.84, 1, v) * .002;
    var z = .148 - v * .005 + p * (1 - Math.pow(as, 1.35))
       - .017 * Math.pow(as, 3) * (1 - v * .35)           // side edges embed into cheeks
        + .005 * gauss(as, v, .84, .88, .24, .16)          // alae (nostril wings)
      - .004 * gauss(as, v, .62, .78, .18, .22);         // alar groove
    var shade = Math.min(1.03, Math.max(.80,
      .95 + .04 * (1 - as) * sstep(.1, .8, v) - .09 * sstep(.88, 1, v)
      - .08 * gauss(as, v, .62, .82, .20, .18)));        // groove + underside shadow
    return [s2 * w, y, z, shade, shade * .985, shade * .965];
  }, 20, 16, false);
  nose.castShadow = true;
  // nostrils read from the sculpted underside shading alone -- no dot meshes
  // ---- lips: modest, mouth line + corners; beard moustache covers upper lip ----
  var lipC = o.female || o.lips ? 0x9c564c : 0x8a5f52;
  var lipM = c.mat(lipC, { rough: .46, tex: 'skin' });
  var full = o.female || o.lips ? 1.12 : 1;
  c.m(head, c.g.sphS, lipM, 0, -.137, .130, .024 * full, .0065 * full, .009).castShadow = false;
  c.m(head, c.g.sphS, lipM, 0, -.153, .135, .021 * full, .007 * full, .009).castShadow = false;
  c.m(head, c.g.sphS, c.mat(shadeColor(lipC, .52), { rough: .6, tex: 'skin' }), 0, -.145, .140, .022, .0024, .004).castShadow = false;
  [-1, 1].forEach(function (sd) {
    c.m(head, c.g.sphS, c.mat(shadeColor(lipC, .6), { rough: .6, tex: 'skin' }),
      sd * .027, -.144, .144, .004, .003, .004);
  });
  return head;
}
// Hair: sculpted shell with an irregular hairline (forehead/temples/sides/
// nape at different heights), strand grooves + striping in the surface, and
// individual tapered locks swept back from the hairline and falling at the
// sides/back -- volumetric hair, never a smooth helmet cap.
function hairShellGeometry(THREE) {
  return geo(THREE, 'hairShell', function () {
    var g = new THREE.SphereGeometry(1, 32, 20);
    var pos = g.attributes.position, col = [];
    var hlP = [[0, .40], [.55, .30], [.95, .14], [1.57, .02], [2.30, -.30], [3.15, -.56]];
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      var th = Math.atan2(x, z), ath = Math.abs(th);
      var hl = profileAt(hlP, ath) + .015 * Math.sin(th * 7 + 1.3) + .009 * Math.sin(th * 13 + .5);
      var strand = Math.sin(th * 34 + y * 6.5 + Math.sin(th * 5) * 2.2);
      var part = Math.exp(-(th * th) / .020) * sstep(.05, .75, y);   // centre parting
      var r = 1 + .046 * strand + .016 * Math.sin(th * 61 - y * 9) - .055 * part;
      if (y < hl) { // below hairline: tuck inside the skull, edge folds under
        var depth = Math.min(1, (hl - y) * 3.2);
        r *= 1 - .13 * depth;
        y = hl - (hl - y) * .30;
      }
      x *= r; z *= r * (z < 0 ? 1.04 : 1);
      y += .045 * sstep(.25, 1, y);                    // crown volume
      pos.setXYZ(i, x, y, z);
      var shade = Math.min(1.07, Math.max(.70, .92 + .17 * strand + .08 * sstep(0, 1, y) - .08 * sstep(-.2, -1, y) - .30 * part));
      col.push(shade, shade * .995, shade * .99);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  });
}
function hairCap(c, head, color, o) {
  o = o || {};
  var m = c.mat(color, { rough: .9, tex: 'hair' });
  var mVC = c.mat(color, { rough: .9, tex: 'hair', vc: 1, side: 1 });
  var m2 = c.mat(shadeColor(color, 1.30), { rough: .9, tex: 'hair' });   // sun-lit strand tone
  var m3 = c.mat(shadeColor(color, .80), { rough: .92, tex: 'hair' });   // shadow tone
  var cap = new c.T.Mesh(hairShellGeometry(c.T), mVC);
  cap.scale.set(.145, .226, .174); cap.position.set(0, .020, -.010);
  cap.castShadow = true; cap.receiveShadow = true; head.add(cap);
  // locks swept back FROM the centre parting over the crown (no centre lock)
  [-.098, -.052, -.018, .018, .052, .098].forEach(function (fx, k) {
    var afx = Math.abs(fx), sd2 = fx < 0 ? -1 : 1;
    c.tube(head, [[fx * .35, .142 - afx * .18, .108 - afx * .26],
      [fx * 1.05, .192 - afx * .16, .014], [fx * 1.16, .148, -.112],
      [fx * 1.10, .020, -.168]], .018, .009, k % 2 ? m2 : m, 12).castShadow = false;
  });
  // falling locks at sides + back (never a back-only curtain): distributed
  // around both sides, side locks shorter, back locks longest, wavy tips
  var n = (o.locks != null ? o.locks : 7) + 5, len = o.len || .42;
  for (var i = 0; i < n; i++) {
    var t = n === 1 ? .5 : i / (n - 1);
    var th = t < .5 ? -2.95 + (t * 2) * 2.0 : .95 + ((t - .5) * 2) * 2.0; // skip the face
    var sth = Math.sin(th), cth = Math.cos(th);
    var x = sth * .136, z = cth * .156 - .010, y0 = .135 - Math.abs(th) * .030;
    var L = len * (.68 + .42 * sstep(.8, 3.0, Math.abs(th))) * (0.72 + c.rng() * .58);
    var wig = (i % 2 ? 1 : -1) * .046;
    var lock = c.tube(head, [[x, y0, z],
      [x * (1.10 + (i % 3) * .05) + cth * wig, y0 - .14, z - .008 - sth * wig],
      [x * 1.04 - cth * wig, y0 - .15 - L * .55, z - .016 + sth * wig],
      [x * 1.10 + cth * wig * .7, y0 - .17 - L, z - .024 - sth * wig * .7]],
      .039, .009, i % 3 === 0 ? m3 : (i % 2 ? m2 : m), 12);
    lock.castShadow = false; c.sway(lock, 'x', .020, 1.6, i * .8);
  }
  [-1, 1].forEach(function (sd) { // temple wisps bridging hairline -> sideburn
    c.tube(head, [[sd * .108, .105, .082], [sd * .136, .010, .048], [sd * .134, -.095, .034]],
      .027, .014, m3, 10);
  });
  if (o.ponytail) {
    var pt = c.tube(head, [[0, .185, -.145], [.035, -.03, -.295], [-.015, -.30, -.345], [.02, -.52, -.315]],
      .052, .013, m, 16);
    c.tube(head, [[.03, .165, -.155], [.07, -.07, -.285], [.04, -.40, -.305]], .026, .008, m2, 12);
    c.sway(pt, 'x', .055, 1.9, 1);
  }
  if (o.bun) { c.ell(head, m, 0, .215, -.118, .080, .074, .080);
    c.m(head, c.g.torThin, m2, 0, .215, -.118, .068, .068, .068, .5, .4); }
  return cap;
}
// Beard: ONE volumetric tapered mass wrapping jaw + chin (top edge follows
// the jawline up to the sideburns, no skin gap under the mouth), faint
// strand relief in its surface, solid core filling the shell, and a thick
// moustache in front of it that mostly covers the upper lip. No separate
// lock tubes / curtain strips.
function beard(c, head, color, len, wide) {
  var m = c.mat(color, { rough: .92, tex: 'hair' });
  var mVC = c.mat(shadeColor(color, .94), { rough: .92, tex: 'hair', vc: 1, side: 1 });
  var m2 = c.mat(shadeColor(color, 1.18), { rough: .92, tex: 'hair' });
  var m3 = c.mat(shadeColor(color, .90), { rough: .94, tex: 'hair' });
  wide = wide || 1;
  function beardPoint(th, v) {
    var ath = Math.abs(th);
    var yTop = -.150 + .165 * sstep(.35, 1.8, ath) + .022 * sstep(1.7, 2.55, ath);
    var lenTh = len * (1 - .58 * sstep(.85, 2.55, ath));
    var y = yTop - v * lenTh
      - sstep(.55, 1, v) * .002 * (.5 + .5 * Math.sin(th * 3 + 1.7)) * (1 - sstep(1.6, 2.5, ath));
    var rx = (.108 + .022 * Math.sin(Math.min(1, v * 1.18) * Math.PI * .62)) * wide;
    rx *= 1 - .42 * sstep(.25, .80, v) - .30 * sstep(.80, 1, v); // taper to a soft point
    // ONE volumetric mass: only faint strand relief in the surface itself --
    // no separate lock tubes / curtain strips, no black gaps between them
    var strand = Math.sin(th * 24 - v * 8 + Math.sin(th * 6) * 1.6);
    var r = rx + .0032 * strand
      + .0055 * Math.sin(th * 7 + 1.2 + v * 2.5) * sstep(.08, .6, v);   // broad clump undulation
    var shade = Math.min(1.04, Math.max(.87, .95 + .045 * strand + .035 * Math.sin(th * 7 + 1.2 + v * 2.5) - v * .04 - .04 * (1 - sstep(0, .22, v))));
    var bulge = .020 * Math.pow(Math.max(0, Math.cos(th)), 2) *
      Math.sin(Math.min(1, v * 1.25) * Math.PI * .60);          // volumetric front mass
    return [Math.sin(th) * r * .97, y, Math.cos(th) * r * 1.08 + .014 + bulge, shade];
  }
  // solid core filling the shell right up behind its surface: the beard is
  // a single tapered volume behind the moustache, never a hollow curtain
  c.ell(head, m3, 0, -.195, .020, .108 * wide, .135, .095);
  c.ell(head, m3, 0, -.195 - len * .36, .025, .092 * wide, len * .36, .088);
  c.ell(head, m3, 0, -.195 - len * .68, .020, .056 * wide, len * .28, .060);
  var b = c.sculpt(head, mVC, function (u, v) {
    var q = beardPoint(-2.55 + u * 5.1, v);
    return [q[0], q[1], q[2], q[3], q[3], q[3] * 1.01];
  }, 48, 14, false);
  c.tube(head, [[-.026, -.144, .146], [0, -.148, .150], [.026, -.144, .146]],
    .022, .022, m, 8).castShadow = false;   // centre bridge over the mouth
  [-1, 1].forEach(function (sd) {
    // moustache: overlapping drooping masses covering the upper lip,
    // sweeping down at the corners into the beard (mouth line peeks below)
    c.tube(head, [[sd * .004, -.138, .146], [sd * .030, -.145, .150],
      [sd * .058, -.164, .140], [sd * .082, -.208, .112]], .029, .020, m3, 10).castShadow = false;
    c.tube(head, [[sd * .010, -.131, .144], [sd * .038, -.139, .146],
      [sd * .066, -.166, .130]], .015, .011, m3, 8).castShadow = false;
    // sideburn fall connecting hair to beard along the jaw angle
    c.tube(head, [[sd * .122, .080, -.012], [sd * .138, -.028, .012],
      [sd * .131, -.140, .040]], .038, .026, m3, 10).castShadow = false;
  });
  c.sway(b, 'x', .016, 1.5, .5);
  return b;
}
// Corinthian/Greek helmet with crest; returns group attached to head
function helmet(c, head, o) {
  o = o || {};
  var metal = c.mat(o.color || 0xb08a3e, { rough: .32, metal: .86, tex: 'metal' });
  var trim = c.mat(shadeColor(o.color || 0xb08a3e, 1.3), { rough: .26, metal: .9, tex: 'metal' });
  var g = c.grp(head, 0, .068, -.01);
  c.m(g, geo(c.T, 'dome', function () { return new c.T.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * .60); }),
    metal, 0, .012, 0, .166, .202, .182);
  c.ell(g, metal, 0, -.095, -.072, .156, .160, .118);                 // back/side skirt of helm
  [-1, 1].forEach(function (sd) {                                     // cheek guards + trim
    c.ell(g, metal, sd * .111, -.165, .076, .050, .124, .078, .1, sd * .25, sd * .08);
    c.ell(g, trim, sd * .111, -.274, .082, .046, .018, .072, .1, sd * .25, sd * .08);
    c.m(g, c.g.sphS, trim, sd * .152, -.02, .050, .015, .015, .015);  // rivet
  });
  c.m(g, c.g.box, metal, 0, -.125, .150, .038, .190, .026, .06);      // nose guard
  c.m(g, c.g.tor, trim, 0, -.048, 0, .164, .164, .164, Math.PI / 2);  // brow band
  c.m(g, c.g.torThin, trim, 0, .085, 0, .157, .157, .157, Math.PI / 2); // crown band
  if (o.crest !== false) {
    var cm = c.mat(o.crestColor || 0x7a3b22, { rough: .92, tex: 'hair' });
    var cm2 = c.mat(shadeColor(o.crestColor || 0x7a3b22, 1.35), { rough: .92, tex: 'hair' });
    var crest = c.grp(g, 0, .155, 0);
    c.m(crest, c.g.box, trim, 0, .015, 0, .030, .045, .36);           // crest rail
    for (var i = 0; i < 13; i++) {                                   // mohawk crest feathers
      var t = i / 12, a = Math.PI * (0.06 + t * .88);
      var y = Math.sin(a) * .20, z = Math.cos(a) * .188;
      c.ell(crest, i % 2 ? cm2 : cm, 0, y + .075, z, .026, .118, .072, (t - .5) * 1.55);
    }
    c.sway(crest, 'x', .02, 2.0, 0);
  }
  return g;
}
// Hand with palm, knuckled two-segment fingers, opposed thumb, nails.
// side: +1 right / -1 left (thumb toward midline). grip 0 open .. 1 fist.
function hand(c, skinHex, side, grip) {
  var g = c.grp(null, 0, 0, 0);
  var m = c.mat(skinHex || SKIN.tan, { rough: .67, tex: 'skin' });
  grip = grip != null ? grip : .35;
  c.ell(g, m, 0, -.042, 0, .044, .062, .027);                          // palm
  c.ell(g, m, -side * .030, -.055, .012, .026, .042, .024, 0, 0, side * .35); // thumb mound
  var flen = [.043, .050, .046, .036];
  for (var f = 0; f < 4; f++) {
    var fx = -.033 + f * .022, L1 = flen[f], curl = .25 + grip * 1.15;
    var jx = fx, jy = -.098, jz = .006;
    var mx = fx * 1.06, my = jy - Math.cos(curl * .55) * L1, mz = jz + Math.sin(curl * .55) * L1;
    c.seg(g, jx, jy, jz, mx, my, mz, .0098, .0086, m);
    var tx = mx * 1.05, ty = my - Math.cos(curl) * L1 * .72, tz = mz + Math.sin(curl) * L1 * .72;
    c.seg(g, mx, my, mz, tx, ty, tz, .0084, .0042, m);
  }
  var th1 = [-side * .042, -.062, .014], th2 = [-side * .068, -.105, .034 + grip * .02];
  var th3 = [-side * (.062 - grip * .026), -.148, .040 + grip * .028];
  c.seg(g, th1[0], th1[1], th1[2], th2[0], th2[1], th2[2], .0125, .0105, m);
  c.seg(g, th2[0], th2[1], th2[2], th3[0], th3[1], th3[2], .010, .008, m);
  return g;
}
// Foot with heel/arch/toes; optional Greek sandal (sole, straps, ankle tie).
// Origin at ankle, toes +Z, sole at y~-0.09.
function foot(c, skinHex, side, sandals) {
  var g = c.grp(null, 0, 0, 0);
  var m = c.mat(skinHex || SKIN.tan, { rough: .68, tex: 'skin' });
  c.ell(g, m, 0, -.052, -.028, .040, .038, .052);                      // heel/ankle
  c.ell(g, m, 0, -.068, .045, .046, .030, .095);                       // arch + forefoot
  var toeL = [.040, .034, .030, .026, .021];
  for (var t = 0; t < 5; t++) {
    var tx = -side * .034 + side * t * .0175;                          // big toe innermost
    c.ell(g, m, tx, -.078, .132 + toeL[t] * .32, .0115 - t * .0011, .0105, toeL[t] * .55);
  }
  if (sandals) {
    var soleM = c.mat(0x5a3d24, { rough: .82, tex: 'leather' });
    c.ell(g, soleM, 0, -.092, .038, .054, .013, .138);                 // sole
    [-1, 1].forEach(function (sd) {                                    // crossed straps
      c.tube(g, [[sd * .048, -.082, .005], [0, -.038, .062], [-sd * .046, -.082, .118]],
        .009, .009, soleM, 10);
    });
    c.seg(g, -side * .026, -.080, .128, -side * .020, -.045, .085, .007, .007, soleM); // toe post
    c.m(g, c.g.torThin, soleM, 0, -.018, -.01, .048, .048, .048, Math.PI / 2.25);      // ankle tie
  }
  return g;
}
// Diagonal draped cloth ribbon across the torso front (himation / sash):
// wraps over the shoulder, follows the chest curve, deep lengthwise folds
// with cross-wrinkles, curled edges, and tucks into the waist roll.
function drape(c, torso, color, dir, tw) {
  var m = c.mat(color, { rough: .86, tex: 'cloth', vc: 1, side: 1 });
  var bulkF = tw / .215;
  var mesh = c.sculpt(torso, m, function (u, v) { // v: shoulder -> opposite hip
    var thC = dir * (-.95 + v * 1.78), yC = .575 - v * .462;
    var wdt = (.056 + v * .024) * (.72 + .28 * Math.sin(Math.min(1, v * 1.15) * Math.PI * .60));
    var du = (u - .5) * 2;
    var th = thC + du * wdt * 1.5, y = yC + du * wdt * .70 * dir;
    var rx = (.150 + .066 * Math.sin(Math.min(1, Math.max(0, (y + .08) / .68)) * Math.PI * .82)) * bulkF + .013;
    var rz = rx * .68;
    // folds running along the sash + softer cross-wrinkles; edges curl out
    var fold = Math.sin(u * Math.PI * 7 + v * 4.2) * .0075
             + Math.sin(u * Math.PI * 13 - v * 7.0) * .0045
             + Math.sin(v * Math.PI * 9 + u * 3.0) * .0035;
    var curl = Math.pow(Math.abs(du), 3) * .009;
    var rr = 1 + fold + curl;
    var shade = Math.min(1.06, Math.max(.72, 1 + fold * 10 + curl * 2.2));
    return [Math.sin(th) * rx * rr, y + curl * .35, Math.cos(th) * rz * rr + .008,
            shade, shade * .995, shade * .99];
  }, 26, 34, false);
  return mesh;
}
// Humanoid body. o: {skin, cloth, cloth2, armor, female, bulk, muscle, robe,
//   robeStyle:'full'|'himation', skirt:'pteruges'|'cloth'|null, cape, bareChest,
//   sash, sashDir, hairColor, pose:{armL:[rz,rx,elbow], armR:[...]}, legStance,
//   greaves, bracers, pauldron, sleeves, legCloth, sandals, beltColor, grip}
// Height ~1.78, feet at y=0. Torso/limbs are sculpted muscle surfaces.
function humanoid(c, o) {
  o = o || {};
  var bulk = o.bulk || 1, female = !!o.female;
  var muscle = o.muscle != null ? o.muscle : Math.min(1, Math.max(.18, (bulk - .82) / .5));
  var skinHex = o.skin || SKIN.tan;
  var skinM = c.mat(skinHex, { rough: .67, tex: 'skin' });
  var skinVC = c.mat(skinHex, { rough: .67, tex: 'skin', vc: 1 });
  var clothM = c.mat(o.cloth || 0x8a6a4a, { rough: .87, tex: 'cloth', side: 1 });
  var clothVC = c.mat(o.cloth || 0x8a6a4a, { rough: .87, tex: 'cloth', vc: 1, side: 1 });
  var cloth2M = c.mat(o.cloth2 || o.cloth || 0x6a4a30, { rough: .87, tex: 'cloth', side: 1 });
  var cloth2VC = c.mat(o.cloth2 || o.cloth || 0x6a4a30, { rough: .87, tex: 'cloth', vc: 1, side: 1 });
  var root = c.grp(null, 0, 0, 0);
  var hipY = .92;
  var robeStyle = o.robe ? (o.robeStyle || (o.bareChest || o.armor ? 'himation' : 'full')) : null;
  if (o.robe) {
    if (robeStyle === 'full') { // flowing folded robe to the ground
      var robe = new c.T.Mesh(robeGeometry(c.T, 1.36, .208, .46), clothVC);
      robe.castShadow = true; robe.receiveShadow = true; root.add(robe);
      c.sway(robe, 'x', .010, 1.4, 0);
    } else { // himation: folded skirt from waist, chest/abs stay bare (Zeus/Poseidon)
      var skirtR = new c.T.Mesh(robeGeometry(c.T, .99, .190, .44), clothVC);
      skirtR.castShadow = true; skirtR.receiveShadow = true; root.add(skirtR);
      c.sway(skirtR, 'x', .012, 1.5, 0);
      // folded waistband where the cloth wraps: slim band, vertical fold
      // ridges + valley shading, following the skirt profile (no fat roll)
      c.sculpt(root, clothVC, function (u, v) { // v 0 bottom -> 1 top
        var a = -Math.PI / 2 + u * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        var fold = Math.sin(a * 13 + v * 1.6) * .006 + Math.sin(a * 23 - v * 2.4) * .003;
        var r = .188 + Math.sin(v * Math.PI) * .014 + fold;
        var shade = Math.min(1.06, Math.max(.70, 1 + fold * 15 - (1 - v) * .10));
        return [ca * r, .945 + v * .075, sa * r * .84, shade, shade * .995, shade * .99];
      }, 44, 8, true);
    }
    [-1, 1].forEach(function (sd) { // feet peek from under the hem
      var ft = foot(c, skinHex, sd, o.sandals !== false);
      ft.position.set(sd * .14, .09, .235); ft.rotation.y = sd * .10; root.add(ft);
    });
  } else {
    var stance = o.legStance != null ? o.legStance : .16;
    [-1, 1].forEach(function (sd) {
      var hip = [sd * .105 * bulk, hipY + .02, 0], knee = [sd * (stance + .015), .505, .048],
          ank = [sd * stance, .095, -.008];
      var thighM = o.legCloth ? c.mat(o.cloth2 || 0x6a4a30, { rough: .87, tex: 'cloth', vc: 1 }) : skinVC;
      c.limb(root, 'thigh', hip[0], hip[1], hip[2], knee[0], knee[1], knee[2], thighM, bulk);
      c.ell(root, skinM, knee[0], knee[1], knee[2] + .018, .054 * bulk, .058, .052); // kneecap
      c.limb(root, 'shin', knee[0], knee[1], knee[2], ank[0], ank[1], ank[2], skinVC, bulk);
      if (o.greaves) { // sculpted bronze shin shell + knee cop + trim
        var gm = c.mat(o.greaves, { rough: .32, metal: .86, tex: 'metal', vc: 1, side: 1 });
        var shinDir = new c.T.Vector3(ank[0] - knee[0], ank[1] - knee[1], ank[2] - knee[2]);
        var shinLen = shinDir.length();
        var greave = c.sculpt(root, gm, function (u, v) {
          var a = -2.05 + u * 4.1;                     // wraps front + sides
          var r = (.070 - v * .026) * bulk + .006 * Math.sin(a * 3) * (1 - v);
          var shade = .92 + .10 * Math.cos(a);
          return [Math.sin(a) * r, -v * shinLen, Math.cos(a) * r * .94, shade, shade, shade];
        }, 20, 12, false);
        greave.position.set(knee[0], knee[1] + .015, knee[2]);
        greave.quaternion.setFromUnitVectors(new c.T.Vector3(0, -1, 0), shinDir.normalize());
        c.ell(root, c.mat(o.greaves, { rough: .3, metal: .88, tex: 'metal' }),
          knee[0], knee[1] + .01, knee[2] + .045, .052 * bulk, .056, .030);
      }
      var ft2 = foot(c, skinHex, sd, o.sandals !== false);
      ft2.position.set(ank[0], .092, ank[2] + .01); ft2.rotation.y = sd * .07; root.add(ft2);
    });
  }
  // ---- sculpted torso: pecs/abs/obliques (or bust) in one smooth surface ----
  var torso = c.grp(root, 0, hipY, 0);
  var chestM = o.armor ? c.mat(o.armor, { rough: .30, metal: .87, tex: 'metal', vc: 1 })
    : (o.bareChest ? skinVC : c.mat(o.cloth || 0x8a6a4a, { rough: .87, tex: 'cloth', vc: 1 }));
  var chest = new c.T.Mesh(torsoGeometry(c.T, female, o.armor ? Math.min(1, muscle + .12) : muscle), chestM);
  chest.scale.set(bulk, 1, bulk); chest.castShadow = true; chest.receiveShadow = true;
  torso.add(chest);
  var tw = (female ? .185 : .215) * bulk; // chest half-width for add-on placement
  if (o.armor) { // muscle-cuirass trim: neckline + waist rim + central ridge studs
    var trimM = c.mat(shadeColor(o.armor, 1.32), { rough: .26, metal: .9, tex: 'metal' });
    c.m(torso, c.g.torThin, trimM, 0, .565, .012, .128 * bulk, .128 * bulk, .10 * bulk, Math.PI / 2.12);
    c.m(torso, c.g.torThin, trimM, 0, .045, 0, .168 * bulk, .168 * bulk, .132 * bulk, Math.PI / 2);
    [-1, 1].forEach(function (sd) {
      c.m(torso, c.g.sphS, trimM, sd * tw * .52, .475, tw * .60, .020, .020, .014); // chest studs
    });
  }
  if (o.bareChest && !female) [-1, 1].forEach(function (sd) {
    c.m(torso, c.g.sphS, c.mat(shadeColor(skinHex, .74), { rough: .7, tex: 'skin' }),
      sd * .100 * bulk, .408, .162 * bulk, .0095, .0095, .006);
  });
  if (robeStyle === 'himation' && !o.armor)
    drape(c, torso, o.drapeColor || o.cloth || 0x8a6a4a, o.sashDir || 1, tw);
  else if (o.sash) drape(c, torso, o.sash, o.sashDir || 1, tw);
  // belt: leather band + buckle (hidden under himation roll / full robe)
  if (!robeStyle) {
    var beltM = c.mat(o.beltColor || 0x4a3018, { rough: .62, tex: 'leather' });
    c.m(torso, c.g.cyl, beltM, 0, .018, 0, .178 * bulk, .082, .140 * bulk);
    c.m(torso, c.g.sphS, c.mat(0xc9973f, { rough: .3, metal: .88, tex: 'metal' }),
      0, .018, .142 * bulk, .038, .032, .016);
  }
  if (o.skirt === 'pteruges') { // leather war-skirt strips, rounded, studded
    var pm = c.mat(o.skirtColor || 0x6e4526, { rough: .78, tex: 'leather' });
    var pm2 = c.mat(shadeColor(o.skirtColor || 0x6e4526, 1.22), { rough: .78, tex: 'leather' });
    for (var i = 0; i < 14; i++) {
      var a2 = i / 14 * Math.PI * 2;
      var px = Math.cos(a2) * .185 * bulk, pz = Math.sin(a2) * .148 * bulk;
      c.ell(torso, i % 2 ? pm2 : pm, px, -.145, pz, .047, .148, .012,
        Math.sin(a2) * .18, -a2 + Math.PI / 2, -Math.cos(a2) * .18);
      if (i % 2 === 0) c.m(torso, c.g.sphS, c.mat(0xc9973f, { rough: .32, metal: .85, tex: 'metal' }),
        px * 1.02, -.045, pz * 1.02, .013, .013, .013);
    }
  } else if (o.skirt === 'cloth') {
    var sk = new c.T.Mesh(robeGeometry(c.T, .40, .185 * bulk, .30), cloth2VC);
    sk.position.y = -.40; sk.castShadow = true; sk.receiveShadow = true; torso.add(sk);
  }
  if (o.cape) { // folded cape: parametric cloth with valley shading + clasps
    var capeM = c.mat(o.cape, { rough: .9, tex: 'cloth', vc: 1, side: 1 });
    var cape = c.sculpt(root, capeM, function (u, v) { // v 0 shoulders -> 1 hem
      var x = (u - .5) * (0.62 + v * .38);
      var y = hipY + .58 - v * 1.30;
      var fold = Math.sin(u * Math.PI * 8 + v * 2.0) * (.014 + v * .030);
      var z = -.205 - v * .17 - Math.pow(Math.abs(u - .5) * 2, 2) * .06 + fold;
      var shade = Math.min(1.06, Math.max(.66, 1 + fold * 7));
      return [x, y + Math.sin(u * Math.PI * 6) * .02 * v, z, shade, shade, shade];
    }, 24, 16, false);
    c.sway(cape, 'x', .035, 1.7, .7);
    c.parts.cape = cape;
  }
  // ---- arms: trapezius/deltoid blend into torso, sculpted muscle-belly
  //      upper arm / forearm with overlapping joints (no ball shoulders,
  //      no cylinder seams at elbow or wrist) ----
  function arm(side, pose) {
    var sh = c.grp(torso, side * (tw - .018), .512, 0);
    var deltM = o.sleeves ? clothM : skinM;
    var dS = .073 * (.74 + .26 * bulk);
    // deltoid cap stays with the torso as the shoulder root; the arm
    // rotates inside it, so a raised arm keeps a connected shoulder.
    // Elongated + medial so it melts into trap above and pec in front --
    // a shoulder mass, not a ball stuck on the ribcage.
    var delt = c.ell(torso, deltM, side * (tw - .034), .512, 0, dS, dS * 1.52, dS * 1.02, 0, 0, side * .20);
    delt.receiveShadow = false;
    var pecFan = c.ell(torso, deltM, side * (tw - .082), .458, .072 * bulk,
      .052 * bulk, .074, .044 * bulk, 0, side * -.25, side * .38);   // pec->deltoid fan
    pecFan.receiveShadow = false;
    if (o.pauldron || o.armor) { // layered pauldron shells
      var pm3 = c.mat(o.pauldron || o.armor, { rough: .3, metal: .87, tex: 'metal' });
      for (var li = 0; li < 3; li++)
        c.ell(sh, pm3, side * (.040 + li * .014), .058 - li * .054, 0,
          .110 - li * .010, .058, .110 - li * .010, 0, 0, side * li * .16);
    }
    var upperM = o.sleeves ? c.mat(o.cloth || 0x8a6a4a, { rough: .87, tex: 'cloth', vc: 1 }) : skinVC;
    // upper arm ends just past the elbow joint -- a long overshoot pokes out
    // of the forearm silhouette as a protruding egg when the elbow bends
    c.limb(sh, 'upperArm', side * -.020, .095, 0, side * .036, -.360, .012, upperM, bulk);
    if (o.sleeves) c.m(sh, c.g.tor, cloth2M, side * .032, -.278, .012, .054 * bulk, .054 * bulk, .054 * bulk, Math.PI / 2.1);
    var el = c.grp(sh, side * .034, -.306, .012);
    // no joint ball/egg: both segment ends taper (limbGeometry profiles)
    // and bury deep inside the neighbouring segment, flush with the arm
    c.limb(el, 'forearm', 0, .070, .002, 0, -.272, .012, skinVC, bulk);
    if (o.bracers) {
      var bm = c.mat(o.bracers, { rough: .45, metal: .55, tex: 'leather' });
      c.seg(el, 0, -.078, .005, 0, -.240, .010, .060 * bulk, .048 * bulk, bm);
      c.m(el, c.g.torThin, c.mat(shadeColor(o.bracers, 1.35), { rough: .35, metal: .7, tex: 'metal' }),
        0, -.088, .005, .060 * bulk, .060 * bulk, .060 * bulk, Math.PI / 2);
      c.m(el, c.g.torThin, c.mat(shadeColor(o.bracers, 1.35), { rough: .35, metal: .7, tex: 'metal' }),
        0, -.230, .010, .049 * bulk, .049 * bulk, .049 * bulk, Math.PI / 2);
    }
    var hd = hand(c, skinHex, side, o.grip); hd.position.set(0, -.280, .014); el.add(hd);
    pose = pose || [.22, -.12, -.35];
    sh.rotation.set(pose[1], 0, side * pose[0]);
    el.rotation.x = pose[2];
    return { sh: sh, el: el, hd: hd };
  }
  // armpit / lat bridge + acromion shelf stay with the torso, filling the
  // shoulder root whatever the arm pose (raised arm included)
  [-1, 1].forEach(function (sd) {
    var bridgeM = o.sleeves ? clothM : (o.armor ? c.mat(o.armor, { rough: .3, metal: .87, tex: 'metal' }) : skinM);
    var bridge = c.ell(torso, bridgeM, sd * (tw - .072), .438, -.006, .052 * bulk, .138, .078, 0, 0, sd * .14);
    bridge.receiveShadow = false;
  });
  var pose = o.pose || {};
  var armL = arm(-1, pose.armL), armR = arm(1, pose.armR);
  // neck: tapered tube (not a cylinder peg) + trapezius slopes running
  // from neck to acromion + sternocleidomastoid ridges to the sternum
  c.tube(torso, [[0, .520, -.006], [0, .610, .002], [0, .700, .012]], .064 * bulk, .050, skinM, 10);
  [-1, 1].forEach(function (sd) {
    var trap = c.ell(torso, o.bareChest || o.armor ? skinM : clothM, sd * tw * .50, .590, -.014,
      tw * .64, .070, .102, 0, 0, sd * -.36);                            // trap slope neck->shoulder
    trap.receiveShadow = false;
    c.tube(torso, [[sd * .050, .690, .030], [sd * .040, .605, .064], [sd * .015, .548, .086]],
      .016, .012, skinM, 8);                                             // SCM ridge
  });
  var head = humanHead(c, { skin: skinHex, female: female, eyeColor: o.eyeColor,
    eyeGlow: o.eyeGlow, browColor: o.hairColor || o.browColor, lips: o.lips });
  head.position.set(0, .825, .012); torso.add(head);
  // idle: breathing chest, head look, arm drift (weight, not robot sway)
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) {
    var br = Math.sin(t * 1.9 + ph);
    chest.scale.set(bulk * (1 + br * .016), 1, bulk * (1 + br * .022));
    torso.rotation.x = br * .011;
    torso.position.y = hipY + Math.sin(t * 1.9 + ph - .6) * .006;
    head.rotation.y = Math.sin(t * .55 + ph) * .15;
    head.rotation.x = Math.sin(t * .8 + ph * 2) * .04;
  });
  c.sway(armL.sh, 'z', .026, 1.9, ph); c.sway(armR.sh, 'z', .026, 1.9, ph + .4);
  return { group: root, head: head, torso: torso, armL: armL, armR: armR, hipY: hipY };
}

function featherGeometry(THREE) {
  return geo(THREE, 'feather', function () {
    return gridGeometry(THREE, function (u, v) { // u across, v base->tip
      var w = Math.sin(Math.min(1, v * 1.12) * Math.PI * .62) * (1 - v * .38) * (1 - sstep(.78, 1, v) * .8);
      var x = (u - .5) * w;
      var z = (1 - Math.abs(u - .5) * 2) * .045 - v * v * .10;   // ridge + backward bow
      var shade = Math.min(1.05, Math.max(.72, 1.02 - Math.abs(u - .5) * .35 - v * .16));
      return [x, -v, z, shade, shade * .995, shade * .99];
    }, 8, 10, false);
  });
}
/* ================= wings / creatures ================= */
// Feathered wing: shoulder group, arm bone + 3 rows of tapered feathers. Extends +X*side, up.
function featherWing(c, side, o) {
  o = o || {};
  var span = o.span || 1.05;
  var m1 = c.mat(o.color || 0xd8d2c4, { rough: .86, tex: 'feather', vc: 1, side: 1 });
  var m2 = c.mat(o.color2 || o.color || 0xb8b0a0, { rough: .88, tex: 'feather', vc: 1, side: 1 });
  var m1s = c.mat(o.color || 0xd8d2c4, { rough: .86, tex: 'feather', side: 1 });
  var m2s = c.mat(o.color2 || o.color || 0xb8b0a0, { rough: .88, tex: 'feather', side: 1 });
  var g = c.grp(null, 0, 0, 0);
  c.seg(g, 0, 0, 0, side * span * .52, span * .34, -.02, .052, .033, m2s);         // arm
  c.seg(g, side * span * .52, span * .34, -.02, side * span, span * .52, -.06, .030, .011, m2s);
  var rows = [ { n: 9, len: .56, y: .30, mat: m1 }, { n: 9, len: .43, y: .18, mat: m2 }, { n: 9, len: .29, y: .07, mat: m1 } ];
  rows.forEach(function (row, ri) {
    for (var i = 0; i < row.n; i++) {
      var t = i / (row.n - 1);
      var x = side * span * (0.08 + t * .88);
      var y = span * (row.y + t * .32) - ri * .015;
      var len = span * row.len * (0.52 + t * .78);
      var f = new c.T.Mesh(featherGeometry(c.T), t > .72 && ri === 0 ? m2 : row.mat);
      f.position.set(x, y, -.03 - ri * .032);
      f.scale.set(span * .235, len, 1);
      f.rotation.z = side * (0.42 - t * .52);   // primaries sweep outward at tip
      f.castShadow = true; f.receiveShadow = true;
      g.add(f);
    }
  });
  c.ell(g, m1s, side * span * .15, span * .10, .01, span * .19, span * .12, .045, 0, 0, side * .5); // covert shoulder
  return g;
}
// Membrane wing (dragon/bat): scalloped shape + finger bones + claw.
function membraneWing(c, side, o) {
  o = o || {};
  var span = o.span || 1.15;
  var m = c.mat(o.color || 0x8a4a34, { rough: .58, tex: 'leather', side: 1, emissive: o.emissive || 0, ei: .35, opacity: o.opacity });
  var boneM = c.mat(o.bone || 0x4a2c1c, { rough: .6 });
  var g = c.grp(null, 0, 0, 0);
  var s = side;
  c.shape(g, [[0, 0], [s * span * .55, span * .62, s * span, span * .78],
    [s * span * .82, span * .34, s * span * .92, span * .10],
    [s * span * .66, span * .16, s * span * .62, -span * .16],
    [s * span * .40, -span * .02, s * span * .34, -span * .30],
    [s * span * .14, -span * .16, 0, -span * .26]], m, 0, 0, 0);
  [[1, .78], [.92, .10], [.62, -.16], [.34, -.30]].forEach(function (p) {
    c.seg(g, 0, 0, .015, s * span * p[0], span * p[1], .015, .030, .010, boneM);
  });
  c.seg(g, 0, 0, .02, s * span * .30, span * .42, .02, .045, .03, boneM);          // leading arm
  c.m(g, c.g.cone, c.mat(0xe8dcc0, { rough: .45 }), s * span * .30, span * .50, .03, .035, .16, .035, 0, 0, s * -.5);
  return g;
}
function attachWings(c, parent, y, z, make, flapAmp, flapSpeed, baseZ) {
  var wl = make(-1), wr = make(1);
  wl.position.set(-.14, y, z); wr.position.set(.14, y, z);
  wl.rotation.set(-.12, .38, -(baseZ || .18)); wr.rotation.set(-.12, -.38, (baseZ || .18));
  parent.add(wl); parent.add(wr);
  c.parts.wingL = wl; c.parts.wingR = wr;
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) {
    var f = Math.sin(t * (flapSpeed || 2.6) + ph) * (flapAmp || .16);
    wl.rotation.z = -(baseZ || .18) - f; wr.rotation.z = (baseZ || .18) + f;
    wl.rotation.x = -.12 + f * .35; wr.rotation.x = -.12 + f * .35;
  });
  return [wl, wr];
}
// Animal head (horse/dog/bull/lion...): skull, tapered muzzle, jaw, ears, eyes, fangs option.
function animalHead(c, o) {
  o = o || {};
  var m = c.mat(o.color || 0x8a6a4a, { rough: .86, tex: 'fur' });
  var dark = c.mat(o.dark || 0x3a2a1c, { rough: .62, tex: 'leather' });
  var g = c.grp(null, 0, 0, 0);
  var w = o.w || .17;
  c.ell(g, m, 0, .02, -.02, w, w * 1.05, w * 1.15);                              // skull
  c.ell(g, m, 0, .10, .06, w * .82, w * .62, w * .8);                            // forehead
  var mz = o.muzzle != null ? o.muzzle : .30;
  c.seg(g, 0, -.02, .08, 0, -.07, .08 + mz, w * .72, w * .42, m);                 // muzzle taper
  c.ell(g, o.noseColor ? c.mat(o.noseColor, { rough: .45 }) : dark, 0, -.06, .10 + mz, w * .40, w * .34, w * .30);
  [-1, 1].forEach(function (s) {
    c.ell(g, dark, s * w * .22, -.075, .13 + mz, .018, .014, .012);              // nostrils
    if (o.ears !== false && !o.simple) {
      c.m(g, c.g.cone, m, s * w * .72, w * 1.05, -.06, w * .34, w * (o.earLen || 1.0), w * .20, -.15, 0, s * -.35);
      c.m(g, c.g.cone, c.mat(shadeColor(o.color || 0x8a6a4a, .62), { rough: .9, tex: 'fur' }),
        s * w * .70, w * .98, -.015, w * .19, w * (o.earLen || 1.0) * .62, w * .10, -.15, 0, s * -.35);
    }
    if (!o.simple) c.ell(g, m, s * w * .66, w * .62, .10, w * .30, w * .16, w * .34, 0, 0, s * -.3); // brow ridge
    if (o.fangs)
      c.m(g, c.g.cone, c.mat(0xf2e8d0, { rough: .4 }), s * w * .42, -.19, .06 + mz * .8, .018, .085, .018, Math.PI);
  });
  c.seg(g, -w * .34, -.145, .10 + mz * .82, w * .34, -.145, .10 + mz * .82, .008, .008, dark); // mouth line
  var jaw = c.grp(g, 0, -.13, .02);
  c.seg(jaw, 0, 0, 0, 0, -.035, mz * .92, w * .5, w * .3, m);
  if (o.fangs) [-1, 1].forEach(function (s) {
    c.m(jaw, c.g.cone, c.mat(0xf2e8d0, { rough: .4 }), s * w * .30, .015, mz * .72, .016, .065, .016);
  });
  if (o.tongue) c.ell(jaw, c.mat(0xb84a5a, { rough: .45 }), 0, .015, mz * .55, w * .3, .018, mz * .34);
  jaw.rotation.x = o.jawOpen || .06;
  eyes(c, g, o.eyeColor || 0x1c120a, w * .68, .09, .10, .026, o.eyeGlow);
  if (o.horns) [-1, 1].forEach(function (s) {                                     // curved horns, 3 segments
    var hm = c.mat(o.hornColor || 0xd8c8a8, { rough: .5 });
    c.tube(g, [[s * w * .85, .14, -.03], [s * (w + .17), .26, -.05], [s * (w + .24), .44, -.02], [s * (w + .20), .58, .03]],
      .045, .008, hm, 14);
  });
  g.userData.jaw = jaw;
  return g;
}
// Quadruped body facing +Z: chest/rump ellipsoids, neck, 4 jointed legs, tail.
function quadruped(c, o) {
  o = o || {};
  var m = c.mat(o.color || 0x8a6a4a, { rough: .87, tex: 'fur' });
  var m2 = c.mat(o.color2 || o.color || 0x74563a, { rough: .89, tex: 'fur' });
  var root = c.grp(null, 0, 0, 0);
  var bodyY = o.bodyY || .78, len = o.len || .95, girth = o.girth || .30;
  var body = c.grp(root, 0, bodyY, 0);
  c.ell(body, m, 0, 0, .10, girth, girth * 1.02, len * .52);                      // barrel
  c.ell(body, m, 0, .03, len * .38, girth * .92, girth * 1.05, girth * 1.05);     // chest
  c.ell(body, m2, 0, .04, -len * .40, girth * .95, girth, girth);                 // rump
  if (o.belly) c.ell(body, c.mat(o.belly, { rough: .87, tex: 'fur' }), 0, -girth * .55, .05, girth * .8, girth * .55, len * .42);
  [-1, 1].forEach(function (sd) { // shoulder + haunch muscle masses
    c.ell(body, m, sd * girth * .72, -.02, len * .34, girth * .42, girth * .78, girth * .72, .25, 0, sd * .12);
    c.ell(body, m2, sd * girth * .74, .02, -len * .38, girth * .46, girth * .86, girth * .80, -.3, 0, sd * .1);
  });
  var neck = c.grp(body, 0, girth * .55, len * .52);
  neck.rotation.x = o.neckAngle != null ? o.neckAngle : -.55;
  c.tube(neck, [[0, -.16, -.08], [0, .10, -.01], [0, .36, .10]], girth * .60, girth * .42, m, 14, .16);
  var head = animalHead(c, o.head || o);
  head.position.set(0, .42, .14); head.rotation.x = o.headAngle != null ? o.headAngle : .5;
  neck.add(head);
  var legTop = bodyY - girth * .45;
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(function (q, i) {
    var s = q[0], front = q[1] > 0;
    var x = s * girth * .62, z = front ? len * .36 : -len * .38;
    var step = (i === 0 || i === 3) ? .07 : -.05;                                  // walking stance
    var kneeY = legTop * .52;
    c.seg(root, x, legTop + .10, z, x * 1.05, kneeY, z + step * .4, girth * .34, girth * .20, m);
    c.seg(root, x * 1.05, kneeY, z + step * .4, x * 1.05, .07, z + step, girth * .19, girth * .13, m2);
    if (o.hooves) c.m(root, c.g.cyl, c.mat(0x3a3230, { rough: .5 }), x * 1.05, .04, z + step + .01, girth * .17, .08, girth * .17);
    else { // paw + toes + claws
      c.ell(root, m2, x * 1.05, .045, z + step + .045, girth * .20, .045, girth * .30);
      for (var td = -1; td <= 1; td++)
        c.m(root, c.g.sphS, m2, x * 1.05 + td * girth * .13, .038, z + step + girth * .30, girth * .075, .034, girth * .11);
      if (o.claws) for (var k = -1; k <= 1; k++)
        c.m(root, c.g.cone, c.mat(0xe8dcc0, { rough: .45 }), x * 1.05 + k * girth * .13, .035, z + step + girth * .34, .016, .07, .016, 1.9);
    }
  });
  var tail = null;
  if (o.tail !== false) {
    tail = c.tube(root, [[0, bodyY + girth * .5, -len * .62], [.06, bodyY - .1, -len * .82],
      [.02, bodyY - (o.tailLen || .55), -len * .88]], girth * .20, .018, o.tailColor ? c.mat(o.tailColor, { rough: .9 }) : m2, 16);
    if (o.tailTuft) c.ell(root, c.mat(o.tailTuft, { rough: .9 }), .02, bodyY - (o.tailLen || .55) - .05, -len * .88, .06, .11, .06);
    c.sway(tail, 'y', .14, 2.1, 0);
  }
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) {
    body.position.y = bodyY + Math.sin(t * 1.8 + ph) * .016;                      // breathing
    body.scale.set(1 + Math.sin(t * 1.8 + ph) * .012, 1, 1);
    neck.rotation.y = Math.sin(t * .6 + ph) * .12;
    head.rotation.y = Math.sin(t * .75 + ph * 2) * .14;
  });
  return { group: root, body: body, neck: neck, head: head, tail: tail };
}
// Bird body: teardrop torso, head+beak, tail fan; wings attached by caller.
function bird(c, o) {
  o = o || {};
  var m = c.mat(o.color || 0xa85a34, { rough: .84, tex: 'feather' });
  var m2 = c.mat(o.color2 || o.color || 0x8a4526, { rough: .86, tex: 'feather' });
  var root = c.grp(null, 0, 0, 0);
  var body = c.grp(root, 0, o.bodyY || .72, 0); body.rotation.x = o.tilt != null ? o.tilt : .38;
  c.ell(body, m, 0, 0, 0, .26, .34, .42);
  c.ell(body, c.mat(o.breast || o.color2 || 0xc97a44, { rough: .84, tex: 'scale' }), 0, -.10, .22, .20, .26, .24);
  var head = c.grp(body, 0, .40, .26);
  c.ell(head, m, 0, .02, 0, .155, .17, .18);
  c.m(head, c.g.cone, c.mat(o.beak || 0xe8a83c, { rough: .4 }), 0, -.015, .24, .062, .24, .075, 1.85); // hooked beak
  c.m(head, c.g.cone, c.mat(o.beak || 0xe8a83c, { rough: .45 }), 0, -.09, .19, .045, .14, .05, 2.2);
  eyes(c, head, o.eyeColor || 0x1c120a, .105, .06, .115, .030, o.eyeGlow);
  [-1, 1].forEach(function (s) { c.ell(head, m2, s * .115, .10, .03, .045, .035, .09, 0, 0, s * .4); }); // brow tufts
  if (o.crest) for (var i = 0; i < 5; i++) {
    var a = (i - 2) * .34;
    c.ell(head, c.mat(o.crest, { rough: .8 }), Math.sin(a) * .09, .20 + Math.cos(a) * .05, -.06 - Math.abs(i - 2) * .02,
      .026, .17, .05, -.55, 0, -a * .8);
  }
  var tail = c.grp(body, 0, -.16, -.38);
  var tn = o.tailFeathers || 7;
  for (var j = 0; j < tn; j++) {
    var ta = (j - (tn - 1) / 2) * .20;
    c.ell(tail, j % 2 ? m2 : m, Math.sin(ta) * .30, -.10, -.30, .045, .05, (o.tailLen || .55),
      .5, ta, 0);
  }
  if (o.legs !== false) [-1, 1].forEach(function (s) {
    c.seg(root, s * .11, (o.bodyY || .72) - .22, .05, s * .12, .10, .06, .035, .026, c.mat(o.legColor || 0xc98a3c, { rough: .6 }));
    for (var k = -1; k <= 1; k++)
      c.m(root, c.g.cone, c.mat(0x2e2622, { rough: .45 }), s * .12 + k * .055, .035, .16, .018, .13, .018, 2.15, k * .5);
    c.m(root, c.g.cone, c.mat(0x2e2622, { rough: .45 }), s * .12, .035, -.015, .018, .11, .018, -2.0);
  });
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) {
    body.position.y = (o.bodyY || .72) + Math.sin(t * 2.2 + ph) * .025;
    head.rotation.y = Math.sin(t * .9 + ph) * .30;
    head.rotation.x = Math.sin(t * 1.7 + ph * 2) * .08;
    tail.rotation.x = Math.sin(t * 2.2 + ph + 1) * .07;
  });
  return { group: root, body: body, head: head, tail: tail };
}
// Serpent/dragon head on a neck tube end.
function serpentHead(c, o) {
  o = o || {};
  var m = c.mat(o.color || 0x4a7a5e, { rough: .5, tex: 'scale' });
  var belly = c.mat(o.belly || 0xd8c9a0, { rough: .62, tex: 'scale' });
  var g = c.grp(null, 0, 0, 0), w = o.w || .20;
  c.ell(g, m, 0, .02, -.03, w * .88, w * .82, w * 1.25);
  c.ell(g, m, 0, .13, .08, w * .95, w * .5, w * .85);                            // brow ridge
  c.seg(g, 0, -.03, .10, 0, -.08, .10 + w * 2.1, w * .68, w * .40, m);            // snout
  var jaw = c.grp(g, 0, -.14, .02); jaw.rotation.x = o.jawOpen != null ? o.jawOpen : .34;
  c.seg(jaw, 0, 0, 0, 0, -.03, w * 1.9, w * .48, w * .26, belly);
  c.ell(jaw, c.mat(0xb83a4e, { rough: .45 }), 0, .02, w * 1.05, w * .3, .02, w * .8); // tongue
  [-1, 1].forEach(function (sd) { // forked tongue tips + nostrils
    c.seg(jaw, 0, .02, w * 1.75, sd * w * .22, .015, w * 2.25, .008, .003, c.mat(0xc23b4e, { rough: .4 }));
    c.m(g, c.g.sphS, c.mat(0x1c2420, { rough: .6 }), sd * w * .20, .045, w * 2.02, .016, .013, .016);
  });
  [-1, 1].forEach(function (s) {
    for (var k = 0; k < 3; k++)
      c.m(g, c.g.cone, c.mat(0xf2e8d0, { rough: .4 }), s * w * (.30 + k * .1), -.20, w * (.7 + k * .55), .020, .10 - k * .018, .020, Math.PI);
    if (o.horns) c.tube(g, [[s * w * .7, .16, -.10], [s * w * 1.05, .34, -.34], [s * w * 1.0, .46, -.58]], .04, .006,
      c.mat(o.hornColor || 0xe8dcc0, { rough: .45 }), 12);
    if (o.fins) c.shape(g, [[0, .12], [s * .34, .30], [s * .26, .02], [s * .38, -.24], [0, -.18]],
      c.mat(o.finColor || o.color || 0x4a7a5e, { rough: .6, side: 1, opacity: .92 }), s * w * .8, 0, -.10, 0, s * .55);
  });
  eyes(c, g, o.eyeColor || 0xffc83c, w * .62, .10, w * .75, .034, true);
  if (o.noseHorn) c.m(g, c.g.cone, c.mat(0xe8dcc0, { rough: .45 }), 0, .10, w * 2.0, .04, .20, .04, -.5);
  g.userData.jaw = jaw;
  var ph = c.rng() * 6.28, baseJaw = jaw.rotation.x;
  c.anim.push(function (t) { jaw.rotation.x = baseJaw + Math.sin(t * 1.6 + ph) * .07; });
  return g;
}
// Snake hair: n animated snakes radiating from head.
function snakeHair(c, head, o) {
  o = o || {};
  var m = c.mat(o.color || 0x3e5e3a, { rough: .48, tex: 'scale' });
  var belly = c.mat(o.belly || 0xa8b87a, { rough: .6, tex: 'scale' });
  var snakes = [], n = o.n || 8;
  for (var i = 0; i < n; i++) {
    var a = (i / n) * Math.PI * 2 + .3;
    var x = Math.cos(a) * .13, z = Math.sin(a) * .11 - .02;
    var lift = .16 + (i % 3) * .07, out = .30 + (i % 2) * .10;
    var sg = c.grp(head, x, .12, z);
    c.tube(sg, [[0, 0, 0], [Math.cos(a) * out * .55, lift, Math.sin(a) * out * .55],
      [Math.cos(a) * out, lift - .10, Math.sin(a) * out]], .033, .019, m, 12);
    var sh = c.grp(sg, Math.cos(a) * out, lift - .08, Math.sin(a) * out);
    sh.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
    c.ell(sh, m, 0, 0, 0, .044, .037, .074);
    c.ell(sh, belly, 0, -.022, .02, .032, .02, .05);
    eyes(c, sh, 0xffd24a, .026, .016, .045, .009, true);
    c.seg(sh, 0, -.01, .06, 0, -.015, .13, .006, .002, c.mat(0xc23b4e, { rough: .4 })); // tongue
    snakes.push(sg);
    (function (sg2, k) {
      c.anim.push(function (t) {
        sg2.rotation.x = Math.sin(t * 2.1 + k * 1.3) * .13;
        sg2.rotation.z = Math.cos(t * 1.8 + k * 1.7) * .13;
      });
    })(sg, i);
  }
  c.ell(head, m, 0, .10, -.03, .165, .16, .17);                                   // hair mass under snakes
  return snakes;
}

/* ================= weapons & props ================= */
function spear(c, o) {
  o = o || {};
  var g = c.grp(null, 0, 0, 0), len = o.len || 2.1;
  c.seg(g, 0, -len * .42, 0, 0, len * .5, 0, .024, .020, c.mat(o.wood || 0x6a4a2c, { rough: .75 }));
  c.m(g, c.g.cone, c.mat(o.tip || 0xc8b088, { rough: .3, metal: .85 }), 0, len * .5 + .13, 0, .045, .28, .018);
  c.m(g, c.g.cyl, c.mat(0x8a6a34, { rough: .4, metal: .7 }), 0, len * .5 - .03, 0, .032, .07, .032);
  return g;
}
function trident(c, o) {
  o = o || {};
  var g = c.grp(null, 0, 0, 0), len = o.len || 2.3;
  var gold = c.mat(o.color || 0xc9973f, { rough: .3, metal: .88, emissive: 0x3a2204, ei: .4 });
  c.seg(g, 0, -len * .45, 0, 0, len * .38, 0, .030, .026, gold);
  c.m(g, c.g.tor, gold, 0, len * .30, 0, .055, .055, .055, Math.PI / 2);
  [-1, 0, 1].forEach(function (s) {
    if (s === 0) {
      c.seg(g, 0, len * .38, 0, 0, len * .55, 0, .024, .014, gold);
      c.m(g, c.g.cone, gold, 0, len * .55 + .09, 0, .040, .20, .020);
    } else {
      c.tube(g, [[0, len * .36, 0], [s * .17, len * .40, 0], [s * .19, len * .52, 0]], .022, .013, gold, 12);
      c.m(g, c.g.cone, gold, s * .19, len * .52 + .09, 0, .038, .20, .019);
      c.m(g, c.g.cone, gold, s * .155, len * .47, 0, .026, .11, .014, 0, 0, s * 2.6); // barb
    }
  });
  c.ell(g, c.mat(o.gem || 0x3fa7d6, { emissive: o.gem || 0x3fa7d6, ei: 1.6, rough: .2 }), 0, len * .30, .045, .035, .05, .03);
  return g;
}
function sword(c, o) {
  o = o || {};
  var g = c.grp(null, 0, 0, 0), len = o.len || 1.05;
  var steel = c.mat(o.blade || 0xd8dee6, { rough: .22, metal: .9, emissive: o.glow || 0, ei: .8 });
  c.m(g, c.g.box, steel, 0, len * .5 + .10, 0, .075, len, .016);
  c.m(g, c.g.cone, steel, 0, len + .19, 0, .038, .20, .010);
  c.m(g, c.g.box, c.mat(o.guard || 0xc9973f, { rough: .35, metal: .85 }), 0, .10, 0, .30, .045, .06);
  c.seg(g, 0, .08, 0, 0, -.14, 0, .026, .030, c.mat(0x3a2a1c, { rough: .7 }));
  c.ell(g, c.mat(o.guard || 0xc9973f, { rough: .35, metal: .85 }), 0, -.17, 0, .045, .045, .045);
  return g;
}
function shield(c, o) {
  o = o || {};
  var g = c.grp(null, 0, 0, 0), r = o.r || .42;
  var m = c.mat(o.color || 0xb08a3e, { rough: .32, metal: .85 });
  var disc = c.lathe(g, [[.02, .10], [r * .55, .085], [r * .9, .035], [r, -.02], [r * .97, -.07], [r * .6, -.09], [.02, -.09]],
    m, 0, 0, 0);
  disc.rotation.x = Math.PI / 2;
  c.m(g, c.g.tor, c.mat(o.rim || 0x8a6a34, { rough: .35, metal: .85 }), 0, 0, .0, r, r, r);
  c.ell(g, c.mat(o.boss || 0xd8b25e, { rough: .3, metal: .88 }), 0, 0, .10, r * .22, r * .22, r * .16);
  if (o.emblem) { // sun/star emblem
    var em = c.mat(o.emblem, { emissive: o.emblem, ei: .32, rough: .38, metal: .55, tex: 'metal' });
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * Math.PI * 2;
      c.m(g, c.g.cone, em, Math.cos(a) * r * .52, Math.sin(a) * r * .52, .075, .035, r * .34, .02, 0, 0, a - Math.PI / 2);
    }
  }
  return g;
}
function lightningBolt(c, o) {
  o = o || {};
  var g = c.grp(null, 0, 0, 0);
  var m = c.mat(o.color || 0xffe98a, { basic: true, emissive: o.color || 0xffe98a, ei: 2 });
  var h = o.h || 1.0, pts = [], x = 0;
  for (var i = 0; i <= 5; i++) { pts.push([x, h / 2 - i * h / 5, 0]); x += (i % 2 ? -1 : 1) * .11 * h; }
  for (var j = 0; j < pts.length - 1; j++)
    c.seg(g, pts[j][0], pts[j][1], 0, pts[j + 1][0], pts[j + 1][1], 0, .024 * h, .015 * h, m);
  c.m(g, c.g.cone, m, pts[5][0], -h / 2 - .08 * h, 0, .036 * h, .20 * h, .036 * h, Math.PI);
  g.traverse(function (o) { o.castShadow = false; });
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) { var s = 1 + Math.sin(t * 13 + ph) * .06; g.scale.set(s, 1, s); });
  return g;
}
function conch(c, o) {
  o = o || {};
  var g = c.grp(null, 0, 0, 0);
  var m = c.mat(o.color || 0xe8c9a8, { rough: .5 });
  var m2 = c.mat(o.color2 || 0xc98a6a, { rough: .55 });
  c.ell(g, m, 0, 0, 0, .13, .17, .13);
  for (var i = 0; i < 4; i++)
    c.m(g, c.g.tor, i % 2 ? m2 : m, 0, -.10 + i * .085, 0, .125 - i * .018, .125 - i * .018, .125 - i * .018, Math.PI / 2);
  c.m(g, c.g.cone, m2, 0, .24, 0, .07, .18, .07);
  for (var k = 0; k < 6; k++) {
    var a = k / 6 * Math.PI * 2;
    c.m(g, c.g.cone, m, Math.cos(a) * .12, .10, Math.sin(a) * .12, .028, .10, .028, Math.sin(a) * .7, 0, -Math.cos(a) * .7);
  }
  c.ell(g, c.mat(0xf6e3d0, { rough: .35 }), .05, -.14, .06, .085, .05, .06, .4); // lip
  return g;
}
function lantern(c, o) {
  o = o || {};
  var g = c.grp(null, 0, 0, 0);
  var iron = c.mat(0x2e2a30, { rough: .45, metal: .7 });
  c.m(g, c.g.cone, iron, 0, .16, 0, .11, .10, .11);
  c.m(g, c.g.torThin, iron, 0, .26, 0, .05, .05, .05);
  c.m(g, c.g.cyl, iron, 0, -.13, 0, .10, .035, .10);
  for (var i = 0; i < 4; i++) {
    var a = i / 4 * Math.PI * 2 + .4;
    c.seg(g, Math.cos(a) * .085, .12, Math.sin(a) * .085, Math.cos(a) * .085, -.12, Math.sin(a) * .085, .010, .010, iron);
  }
  var flame = c.ell(g, c.mat(o.flame || 0xffb84a, { basic: true, emissive: o.flame || 0xffb84a, ei: 2 }),
    0, -.01, 0, .045, .085, .045);
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) { flame.scale.set(.045 * (1 + Math.sin(t * 9 + ph) * .18), .085 * (1 + Math.sin(t * 11 + ph) * .22), .045); });
  return g;
}
function waveBase(c, o) { // foam-crested water mound under sea creatures
  o = o || {};
  var g = c.grp(null, 0, 0, 0);
  var water = c.mat(o.color || 0x2e7a9e, { rough: .28, opacity: .92, emissive: 0x0a2e42, ei: .5 });
  var foam = c.mat(0xeaf6fa, { rough: .55 });
  c.lathe(g, [[.62, 0], [.58, .10], [.42, .22], [.20, .30], [.02, .33]], water, 0, 0, 0, 1, 1, .9);
  for (var i = 0; i < 9; i++) {
    var a = i / 9 * Math.PI * 2 + c.rng() * .4, r = .48 + c.rng() * .14;
    c.ell(g, foam, Math.cos(a) * r, .10 + c.rng() * .10, Math.sin(a) * r * .9, .10, .06, .09);
  }
  c.bob(g, .02, 1.8, 0); c.sway(g, 'y', .05, .9, 0);
  return g;
}

/* ================= card builders ================= */
function setHumanParts(c, h) {
  c.parts.head = h.head; c.parts.armL = h.armL.sh; c.parts.armR = h.armR.sh;
  c.parts.torso = h.torso; return h;
}
var BUILDERS = {};

/* ---- Olympus ---- */
BUILDERS['sprite-petir'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var glow = c.mat(0x9fe4ff, { emissive: 0x2ea8d8, ei: 1.5, rough: .3 });
  var body = c.grp(root, 0, .78, 0);
  c.lathe(body, [[.02, -.42], [.13, -.26], [.17, -.05], [.15, .16], [.09, .30]], glow, 0, 0, 0, 1, 1, .85);
  var head = c.grp(body, 0, .46, 0);
  c.ell(head, c.mat(0xd8f4ff, { emissive: 0x54c8ff, ei: .9, rough: .35 }), 0, 0, 0, .15, .17, .15);
  eyes(c, head, 0x0a3a5e, .055, .01, .135, .024, true);
  for (var i = 0; i < 7; i++) { // spiky electric hair
    var a = (i - 3) * .42;
    c.m(head, c.g.cone, glow, Math.sin(a) * .11, .17, -Math.cos(a) * .05, .035, .24, .035, -.3, 0, -a);
  }
  [-1, 1].forEach(function (s) { // thin arms/legs
    c.seg(body, s * .14, .18, 0, s * .34, .02, .08, .035, .024, glow);
    c.seg(body, s * .34, .02, .08, s * .42, -.16, .14, .022, .016, glow);
    c.seg(body, s * .07, -.34, 0, s * .14, -.62, -.04, .04, .02, glow);
  });
  attachWings(c, body, .22, -.10, function (s) {
    return membraneWing(c, s, { span: .62, color: 0xaee6ff, bone: 0x2e7ab8, opacity: .7, emissive: 0x2ea8d8 });
  }, .5, 9, .5);
  var bolt = lightningBolt(c, { h: .8 }); bolt.position.set(.48, .75, .1); bolt.rotation.z = .25; root.add(bolt);
  var bolt2 = lightningBolt(c, { h: .55 }); bolt2.position.set(-.5, .95, -.05); bolt2.rotation.z = -.35; root.add(bolt2);
  c.parts.head = head; c.parts.weapon = bolt;
  c.bob(body, .09, 2.6, 0); c.sway(body, 'y', .18, 1.4, 0);
  c.particles(root, 46, 0x9fe4ff, .045, .55, 1.5, .1);
  return root;
};
BUILDERS['prajurit-perunggu'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.tan, armor: 0xb08a3e, cloth: 0x7a4a2c, skirt: 'pteruges',
    skirtColor: 0x6e4526, greaves: 0xb08a3e, cape: 0x8a3324, bulk: 1.05,
    pose: { armL: [.55, -.55, -.9], armR: [.28, -.15, -.5] } }));
  helmet(c, h.head, { color: 0xc09a4a, crestColor: 0x6e3a20 });
  var sp = spear(c, { len: 2.25 }); sp.position.set(0, .18, .02); sp.rotation.x = .12; h.armR.hd.add(sp);
  var sh = shield(c, { r: .40, color: 0xb08a3e, emblem: 0xc9973f });
  sh.position.set(-.16, -.27, .27); sh.rotation.set(.95, -.25, 0); h.armL.el.add(sh);
  c.parts.weapon = sp; c.parts.shield = sh;
  return h.group;
};
BUILDERS['pemanah-api'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.tan, cloth: 0x5e4a34, cloth2: 0x4a3826, skirt: 'cloth',
    bracers: 0x6e4526, legStance: .22, hairColor: 0x2a1c14,
    pose: { armL: [.08, -1.38, -.05], armR: [.32, -1.18, -2.28] } })); // bow arm out, draw arm back
  hairCap(c, h.head, 0x2a1c14, { locks: 3, len: .2, ponytail: true });
  beard(c, h.head, 0x2a1c14, .22, .85);
  var bow = c.grp(h.armL.hd, 0, -.05, .03); bow.rotation.set(.2, 1.15, .1);
  c.tube(bow, [[0, -.62, -.10], [.02, -.32, .05], [.03, 0, .10], [.02, .32, .05], [0, .62, -.10]],
    .020, .020, c.mat(0x4a2e1c, { rough: .6 }), 20);
  c.seg(bow, 0, -.62, -.10, -.30, 0, -.16, .004, .004, c.mat(0xe8dcc0, { rough: .6 }));
  c.seg(bow, -.30, 0, -.16, 0, .62, -.10, .004, .004, c.mat(0xe8dcc0, { rough: .6 }));
  var arrow = c.grp(bow, 0, 0, 0); arrow.rotation.z = Math.PI / 2; arrow.rotation.y = .0;
  c.seg(arrow, -.34, 0, -.14, .55, 0, .02, .011, .011, c.mat(0x8a6a44, { rough: .7 }));
  var flame = c.m(arrow, c.g.cone, c.mat(0xff7a26, { basic: true, emissive: 0xff7a26, ei: 2 }),
    .62, 0, .03, .05, .20, .05, 0, 0, -Math.PI / 2);
  c.anim.push(function (t) { flame.scale.set(.05 * (1 + Math.sin(t * 12) * .25), .20 * (1 + Math.sin(t * 14) * .2), .05); });
  var quiver = c.grp(h.torso, -.10, .34, -.24); quiver.rotation.z = .5;
  c.m(quiver, c.g.cylT, c.mat(0x6e4526, { rough: .8 }), 0, 0, 0, .085, .5, .085, Math.PI);
  for (var i = 0; i < 3; i++)
    c.seg(quiver, -.03 + i * .03, .2, 0, -.05 + i * .05, .48, -.02, .009, .009, c.mat(0x8a6a44, { rough: .7 }));
  c.parts.weapon = bow;
  c.particles(h.group, 26, 0xff9a4a, .04, .5, 1.5, .2);
  return h.group;
};
BUILDERS['pegasus'] = function (c) {
  var q = quadruped(c, { color: 0xf2ede2, color2: 0xe2dac8, bodyY: .92, len: 1.05, girth: .31,
    neckAngle: -.72, headAngle: .78, hooves: true, tailColor: 0xf6f1e4, tailLen: .72,
    head: { color: 0xf6f1e6, muzzle: .34, w: .155, earLen: .8, noseColor: 0xc9a898 } });
  for (var i = 0; i < 7; i++) { // flowing mane locks
    var t = i / 6;
    c.tube(q.neck, [[0, .38 - t * .42, -.10 - t * .02], [.05, .18 - t * .42, -.24], [.02, -.12 - t * .4, -.28]],
      .045, .012, c.mat(0xfbf7ec, { rough: .9 }), 10);
  }
  attachWings(c, q.body, .30, -.02, function (s) {
    return featherWing(c, s, { span: 1.25, color: 0xfbf7ec, color2: 0xe6dcc4 });
  }, .20, 2.4, .16);
  c.parts.head = q.head; c.parts.tail = q.tail;
  c.bob(q.group, .035, 2.4, 0);
  c.particles(q.group, 30, 0xffe9b8, .04, .8, 1.6, .3);
  return q.group;
};
BUILDERS['minotaur-muda'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: 0x7a5236, bareChest: true, cloth2: 0x4e3620, skirt: 'cloth',
    bulk: 1.28, legStance: .20, sandals: false,
    pose: { armL: [.42, -.2, -.45], armR: [.55, -.35, -.7] } }));
  h.head.visible = false;
  var bh = animalHead(c, { color: 0x6e4a30, dark: 0x2e1e12, muzzle: .30, w: .21, horns: true,
    hornColor: 0xe2d2ae, noseColor: 0x8a5a4a, eyeColor: 0x1c0f08, earLen: .7 });
  bh.position.set(0, .86, .02); bh.rotation.x = .12; h.torso.add(bh);
  c.m(bh, c.g.torThin, c.mat(0xc9973f, { rough: .3, metal: .88 }), 0, -.17, .40, .055, .055, .055); // nose ring
  for (var i = 0; i < 5; i++) // shaggy mane fringe
    c.ell(h.torso, c.mat(0x4e3620, { rough: .95 }), (i - 2) * .09, .66, -.10, .07, .16, .07, .3, 0, (i - 2) * .2);
  [-1, 1].forEach(function (s) { // hooves over feet
    c.m(h.group, c.g.cyl, c.mat(0x2e2622, { rough: .5 }), s * .20, .045, .06, .075, .09, .10);
  });
  var axe = c.grp(h.armR.hd, 0, -.02, .02); axe.rotation.x = .5;
  c.seg(axe, 0, -.42, 0, 0, .55, 0, .028, .024, c.mat(0x5a3d24, { rough: .75 }));
  [-1, 1].forEach(function (s) {
    c.shape(axe, [[0, .22], [s * .22, .34], [s * .25, .50], [s * .12, .58], [0, .54]],
      c.mat(0x9a7a44, { rough: .38, metal: .8, side: 1 }), 0, 0, 0);
  });
  var tail = c.tube(h.group, [[0, .95, -.22], [.10, .55, -.38], [.04, .22, -.34]], .035, .016,
    c.mat(0x5e4028, { rough: .9 }), 14);
  c.ell(h.group, c.mat(0x2e1e12, { rough: .95 }), .04, .16, -.34, .05, .10, .05);
  c.parts.head = bh; c.parts.weapon = axe; c.parts.tail = tail;
  c.sway(tail, 'y', .18, 2.2, 0);
  return h.group;
};
BUILDERS['hercules'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.tan, bareChest: true, cloth2: 0x8a6a34, skirt: 'cloth',
    bulk: 1.32, muscle: 1, legStance: .21, bracers: 0x6e4526, hairColor: 0x3a2618, grip: .8,
    pose: { armL: [.38, -.25, -.6], armR: [2.55, -.3, -.55] } })); // club raised
  hairCap(c, h.head, 0x3a2618, { locks: 5, len: .3 });
  beard(c, h.head, 0x3a2618, .34, .95);
  // Nemean lion pelt: hood with ears + mane fringe + paws over shoulders + drape
  var pelt = c.mat(0xc99a58, { rough: .92 }), peltD = c.mat(0xa87c40, { rough: .92 });
  c.ell(h.head, pelt, 0, .135, -.085, .180, .165, .175);
  [-1, 1].forEach(function (s) {
    c.ell(h.head, peltD, s * .138, .245, -.06, .040, .046, .018, -.35, 0, s * -.4);
    c.ell(h.torso, pelt, s * .262, .43, .135, .057, .138, .040, .2, 0, s * .18);     // front paws
    for (var k = 0; k < 3; k++)
      c.m(h.torso, c.g.cone, c.mat(0xe8dcc0, { rough: .45 }), s * .262 + (k - 1) * .035, .315, .165, .011, .045, .011, Math.PI);
  });
  for (var i = 0; i < 9; i++) {
    var a = (i / 8 - .5) * 2.4;
    c.ell(h.head, i % 2 ? peltD : pelt, Math.sin(a) * .195, .03 - Math.abs(i - 4) * .012, -Math.cos(a) * .11 - .07,
      .046, .12, .046, .2, 0, -a * .6);
  }
  var peltDrape = c.sculpt(h.group, c.mat(0xb98c4e, { rough: .92, tex: 'fur', vc: 1, side: 1 }),
    function (u, v) {
      var x = (u - .5) * (.58 + v * .30), fold = Math.sin(u * Math.PI * 7 + v * 2) * (.012 + v * .026);
      var shade = Math.min(1.05, Math.max(.7, 1 + fold * 7));
      return [x, 1.52 - v * 1.06, -.235 - v * .13 + fold, shade, shade, shade];
    }, 24, 16, false);
  c.sway(peltDrape, 'x', .03, 1.6, .4);
  for (var sp2 = 0; sp2 < 14; sp2++) // Nemean pelt spots
    c.m(h.group, c.g.sphS, c.mat(0x6e4a26, { rough: .92, tex: 'fur' }),
      (c.rng() - .5) * .62, 1.42 - c.rng() * .85, -.30 - c.rng() * .10, .028, .036, .012);
  var club = c.grp(h.armR.hd, 0, 0, .02); club.rotation.x = -.4;
  c.seg(club, 0, -.18, 0, 0, .52, 0, .035, .085, c.mat(0x6a4a2c, { rough: .85 }));
  for (var j = 0; j < 5; j++)
    c.ell(club, c.mat(0x5a3d24, { rough: .9 }), Math.cos(j * 2.4) * .06, .18 + j * .09, Math.sin(j * 2.4) * .06, .045, .05, .045);
  c.parts.weapon = club;
  return h.group;
};
BUILDERS['achilles'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.tan, armor: 0xc09a4a, cloth: 0x8a3324, skirt: 'pteruges',
    skirtColor: 0x7a3b22, greaves: 0xc09a4a, cape: 0x9e2f22, bulk: 1.12, legStance: .24,
    pose: { armL: [.6, -.6, -.95], armR: [1.9, -.5, -1.15] } })); // spear cocked to throw
  helmet(c, h.head, { color: 0xcfa856, crestColor: 0xb03a26 });
  var sp = spear(c, { len: 2.2, tip: 0xe8dcc0 });
  sp.position.set(0, .1, .02); sp.rotation.set(1.25, 0, .2); h.armR.hd.add(sp);
  var sh = shield(c, { r: .42, color: 0xc09a4a, emblem: 0xd8a84a });
  sh.position.set(-.16, -.27, .27); sh.rotation.set(1.0, -.2, 0); h.armL.el.add(sh);
  c.parts.weapon = sp; c.parts.shield = sh;
  return h.group;
};
BUILDERS['athena'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.light, female: true, armor: 0xc9a24e,
    cloth: 0xe8e0cc, skirt: 'pteruges', skirtColor: 0x8a5a34, greaves: 0xc9a24e,
    bulk: .98, hairColor: 0x4a3220, legStance: .19,
    pose: { armL: [.5, -.5, -.85], armR: [.30, -.2, -.45] } }));
  hairCap(c, h.head, 0x4a3220, { locks: 6, len: .4 });
  helmet(c, h.head, { color: 0xd8b25e, crestColor: 0x7a3b22 });
  var sp = spear(c, { len: 2.35, tip: 0xffe9b8 });
  sp.position.set(0, .22, .02); sp.rotation.x = .08; h.armR.hd.add(sp);
  var sh = shield(c, { r: .40, color: 0xc9a24e, boss: 0x8a6a34 });
  sh.position.set(-.16, -.27, .27); sh.rotation.set(.95, -.25, 0); h.armL.el.add(sh);
  // owl companion on left shoulder
  var owl = c.grp(h.torso, -.34, .62, .02);
  c.ell(owl, c.mat(0x8a6a4a, { rough: .9 }), 0, .10, 0, .085, .12, .09);
  c.ell(owl, c.mat(0xd8c9a8, { rough: .9 }), 0, .09, .055, .06, .09, .045);
  var oHead = c.grp(owl, 0, .26, .01);
  c.ell(oHead, c.mat(0x9a7a54, { rough: .9 }), 0, 0, 0, .085, .075, .075);
  [-1, 1].forEach(function (s) {
    c.ell(oHead, c.mat(0xf2e8d0, { rough: .8 }), s * .038, .01, .06, .038, .042, .02);
    c.ell(oHead, c.mat(0x1c120a, { rough: .3 }), s * .038, .01, .078, .017, .02, .01);
    c.m(oHead, c.g.cone, c.mat(0x6e5236, { rough: .9 }), s * .06, .085, 0, .025, .07, .02, 0, 0, s * -.4);
    c.ell(owl, c.mat(0x74563a, { rough: .9 }), s * .085, .10, -.01, .03, .11, .07, 0, 0, s * .25);
  });
  c.m(oHead, c.g.cone, c.mat(0xe8a83c, { rough: .5 }), 0, -.035, .075, .018, .04, .018, 2.4);
  c.anim.push(function (t) { oHead.rotation.y = Math.sin(t * .8) * .7; });
  c.parts.weapon = sp; c.parts.shield = sh; c.parts.companion = owl;
  c.particles(h.group, 24, 0xffe9b8, .04, .55, 1.7, .2);
  return h.group;
};
BUILDERS['phoenix'] = function (c) {
  var b = bird(c, { color: 0xc94e22, color2: 0xa83a18, breast: 0xe88a34, beak: 0xe8b84a,
    bodyY: .95, tilt: .30, crest: 0xffa83c, tailFeathers: 5, tailLen: .8, eyeColor: 0xffd24a, eyeGlow: true });
  attachWings(c, b.body, .16, -.04, function (s) {
    return featherWing(c, s, { span: 1.35, color: 0xe86a26, color2: 0xb83e16 });
  }, .24, 2.8, .55);
  // long flowing tail streamers
  for (var i = 0; i < 5; i++) {
    var x = (i - 2) * .09;
    var st = c.tube(b.group, [[x, .78, -.42], [x * 1.8, .42, -.78], [x * 2.4, .08, -1.0]],
      .035, .008, c.mat(i % 2 ? 0xff8a2e : 0xd84e1e, { rough: .7, emissive: 0x7a2404, ei: .7 }), 16);
    c.sway(st, 'y', .10, 2.4, i * .7);
  }
  c.parts.head = b.head; c.parts.tail = b.tail;
  c.bob(b.group, .05, 2.8, 0);
  c.particles(b.group, 70, 0xff9a3c, .05, .85, 1.9, .1);
  return b.group;
};
BUILDERS['zeus'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: 0xc99a6e, bareChest: true, muscle: 1,
    cloth: 0xb98a44, drapeColor: 0xc39a4e, cloth2: 0x2e5e8e, robe: true, cape: 0x2e5e8e,
    bulk: 1.24, hairColor: 0x8f8a82, eyeColor: 0x6a4a22, grip: .8,
    pose: { armL: [.45, -.35, -.5], armR: [2.75, -.25, -.30] } })); // arm raised to sky
  hairCap(c, h.head, 0x9d978e, { locks: 10, len: .38 });
  beard(c, h.head, 0xa8a29a, .46, .98);
  for (var i = 0; i < 11; i++) { // laurel wreath: paired green-gold leaves
    var a = (i / 10 - .5) * 2.3;
    [-1, 1].forEach(function (sd) {
      c.ell(h.head, c.mat(sd < 0 ? 0x6e7a3a : 0x8a9448, { rough: .5, metal: .3, tex: 'feather' }),
        Math.sin(a) * .150 + sd * .016, .178 - Math.abs(i - 5) * .012,
        Math.cos(a) * .118 - .008, .012, .034, .007, -1.0, a, -a * .9 + sd * .45);
    });
  }
  // gold brooch pinning the blue cloak at his left shoulder (card art)
  c.m(h.torso, c.g.sphS, c.mat(0xd8a84a, { rough: .28, metal: .9, tex: 'metal' }),
    -.205, .548, .128, .030, .030, .018);
  c.m(h.torso, c.g.sphS, c.mat(0x8a5a1e, { rough: .35, metal: .8, tex: 'metal' }),
    -.205, .548, .145, .014, .014, .009);
  var bolt = lightningBolt(c, { h: .95, color: 0xfff2b8 });
  bolt.position.set(0, .32, .05); bolt.rotation.z = -.5; h.armR.hd.add(bolt);
  var bolt2 = lightningBolt(c, { h: .5, color: 0xffe9a8 });       // lesser bolt, left hand
  bolt2.position.set(0, .05, .04); bolt2.rotation.z = .9; h.armL.hd.add(bolt2);
  c.parts.weapon = bolt;
  c.particles(h.group, 55, 0xffe98a, .045, .75, 2.2, .2);
  return h.group;
};
BUILDERS['petir-olympus'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var cloud = c.grp(root, 0, 1.72, 0);
  var cm = c.mat(0x3e4250, { rough: .95 }), cm2 = c.mat(0x565e70, { rough: .95 });
  [[0, 0, 0, .52, .30], [-.42, -.06, .05, .38, .24], [.44, -.04, -.02, .40, .25],
   [-.2, .14, -.08, .36, .26], [.24, .15, .06, .34, .24], [0, -.14, .12, .42, .22]].forEach(function (p, i) {
    c.ell(cloud, i % 2 ? cm2 : cm, p[0], p[1], p[2], p[3], p[4], p[3] * .8);
  });
  var bolt = lightningBolt(c, { h: 1.55 }); bolt.position.set(.05, .82, .05); root.add(bolt);
  var b2 = lightningBolt(c, { h: .8, color: 0xbfe4ff }); b2.position.set(-.48, 1.05, -.1); b2.rotation.z = .3; root.add(b2);
  var b3 = lightningBolt(c, { h: .65, color: 0xbfe4ff }); b3.position.set(.55, 1.15, -.15); b3.rotation.z = -.4; root.add(b3);
  for (var i = 0; i < 14; i++) { // rain streaks
    var x = (c.rng() - .5) * 1.5, z = (c.rng() - .5) * .7;
    c.seg(root, x, 1.45, z, x - .06, .95, z, .006, .004, c.mat(0x9fc8e8, { rough: .3, opacity: .55 }));
  }
  c.ell(root, c.mat(0xffe98a, { basic: true, emissive: 0xffe98a, ei: 1.6, opacity: .8 }), .05, .06, .05, .30, .07, .30);
  c.parts.weapon = bolt; c.parts.aura = cloud;
  c.bob(cloud, .05, 1.6, 0); c.sway(cloud, 'y', .08, .8, 0);
  c.particles(root, 40, 0xbfe4ff, .04, .8, 1.8, .1);
  return root;
};
BUILDERS['aegis'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var sh = shield(c, { r: .62, color: 0xb08a3e, rim: 0x8a6a34, boss: 0x9a7a3e });
  sh.position.y = 1.05; root.add(sh);
  for (var i = 0; i < 22; i++) { // laurel wreath around rim
    var a = i / 22 * Math.PI * 2;
    c.ell(sh, c.mat(0x7a8a3e, { rough: .6, metal: .35 }), Math.cos(a) * .55, Math.sin(a) * .55, .06,
      .035, .085, .02, 0, 0, a + .7);
  }
  // Medusa face boss
  var face = c.grp(sh, 0, 0, .13);
  c.ell(face, c.mat(0xc9a24e, { rough: .32, metal: .85 }), 0, 0, 0, .16, .19, .10);
  eyes(c, face, 0x3e5e2a, .06, .03, .085, .022, true);
  c.ell(face, c.mat(0xa8843e, { rough: .4, metal: .8 }), 0, -.09, .085, .05, .02, .02);
  snakeHair(c, face, { n: 7, color: 0x8a7a34, belly: 0xc9b25e });
  face.scale.setScalar(.9);
  c.parts.weapon = sh; c.parts.head = face;
  c.bob(sh, .07, 1.7, 0); c.sway(sh, 'y', .22, .9, 0);
  c.particles(root, 36, 0xffe9b8, .04, .7, 1.9, .2);
  return root;
};

/* ---- Sea ---- */
BUILDERS['nelayan-tombak'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.deep, cloth: 0x4a6a72, cloth2: 0x5e5240, skirt: 'cloth',
    legCloth: true, legStance: .20, sandals: false, bulk: .98, hairColor: 0x8a847c,
    pose: { armL: [.4, -.4, -.7], armR: [1.55, -.7, -.9] } })); // harpoon cocked
  hairCap(c, h.head, 0x4a423c, { locks: 5, len: .26 });
  beard(c, h.head, 0x8a847c, .36, .95);
  var sp = spear(c, { len: 2.15, wood: 0x7a5c38, tip: 0xd8dee6 });
  sp.position.set(0, .05, .02); sp.rotation.set(1.15, 0, .15); h.armR.hd.add(sp);
  // fishing net draped over left shoulder
  var net = c.lathe(h.torso, [[.30, -.3], [.26, -.05], [.17, .28]], c.mat(0xb8a888, { rough: .9, opacity: .5, side: 1 }),
    -.20, .30, .02, 1, 1, .8);
  c.sway(net, 'x', .04, 1.8, 0);
  for (var i = 0; i < 4; i++)
    c.m(h.torso, c.g.torThin, c.mat(0x8a7a5e, { rough: .9 }), -.20, .12 + i * .13, .02, .27 - i * .035, .27 - i * .035, .27 - i * .035, Math.PI / 2);
  var basket = c.grp(h.group, .42, 0, .18);
  c.lathe(basket, [[.13, 0], [.17, .12], [.19, .26]], c.mat(0xa8845a, { rough: .9 }), 0, 0, 0);
  c.ell(basket, c.mat(0x9fc4cc, { rough: .35, metal: .4 }), .03, .27, 0, .05, .035, .13, .3); // caught fish
  c.m(basket, c.g.cone, c.mat(0x7aa8b4, { rough: .4 }), .03, .30, -.15, .05, .10, .015, -1.2);
  c.parts.weapon = sp;
  return h.group;
};
BUILDERS['kepiting-karang'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var shell = c.mat(0xa84e34, { rough: .52, tex: 'scale' }), shellD = c.mat(0x7e3a26, { rough: .58, tex: 'scale' });
  var body = c.grp(root, 0, .42, 0);
  c.ell(body, shell, 0, 0, 0, .52, .26, .42);
  c.ell(body, shellD, 0, .10, -.05, .44, .20, .35);
  for (var i = 0; i < 9; i++) { // shell spikes + coral bits
    var a = (i / 8 - .5) * 2.2;
    c.m(body, c.g.cone, shellD, Math.sin(a) * .42, .20, -Math.cos(a) * .18, .035, .13, .035, -.3, 0, -a * .7);
  }
  [[-.3, .22, -.15], [.26, .24, -.2], [.05, .27, -.28]].forEach(function (p) {
    c.ell(body, c.mat(0xe88aa0, { rough: .7 }), p[0], p[1], p[2], .07, .06, .07);
    c.m(body, c.g.cone, c.mat(0xf2a8bc, { rough: .7 }), p[0] + .04, p[1] + .07, p[2], .03, .11, .03, 0, 0, -.4);
  });
  [-1, 1].forEach(function (s) { // eye stalks
    c.seg(body, s * .13, .14, .34, s * .17, .34, .44, .028, .022, shellD);
    c.ell(body, c.mat(0x1c120a, { rough: .25 }), s * .17, .37, .46, .045, .05, .045);
    c.ell(body, c.mat(0xffffff, { rough: .2 }), s * .155, .39, .50, .014, .014, .01);
  });
  var claws = [];
  [-1, 1].forEach(function (s) { // big claws
    var claw = c.grp(body, s * .42, -.02, .30);
    c.seg(claw, 0, 0, 0, s * .18, .10, .22, .085, .07, shell);
    c.ell(claw, shell, s * .24, .16, .34, .15, .19, .20, .3, s * .3, s * -.3);
    c.m(claw, c.g.cone, shellD, s * .30, .30, .50, .07, .26, .09, 1.15, 0, s * -.25);   // fixed finger
    var pin = c.m(claw, c.g.cone, shellD, s * .16, .26, .52, .055, .22, .07, 1.3, 0, s * .35);
    claws.push(claw);
    c.anim.push(function (t) { pin.rotation.z = s * (.35 + Math.sin(t * 2.6 + s) * .16); });
    c.sway(claw, 'x', .07, 2.0, s);
  });
  for (var l = 0; l < 3; l++) [-1, 1].forEach(function (s) { // walking legs
    var z = .22 - l * .24;
    c.seg(root, s * .44, .40, z, s * .78, .52, z - .06, .045, .034, shellD);
    c.seg(root, s * .78, .52, z - .06, s * .94, .03, z - .12, .032, .012, shell);
  });
  c.parts.armL = claws[0]; c.parts.armR = claws[1]; c.parts.head = body;
  c.bob(body, .025, 2.2, 0); c.sway(body, 'y', .06, 1.3, 0);
  c.particles(root, 22, 0x9fe4ff, .035, .8, .8, .05);
  return root;
};
function mermaidTail(c, root, o) { // coiled fish tail from hipY down, returns tail group
  o = o || {};
  var m = c.mat(o.color || 0x2e8a8e, { rough: .44, metal: .12, tex: 'scale' });
  var tail = c.grp(root, 0, 0, 0);
  c.tube(tail, [[0, .98, 0], [.10, .68, .06], [-.16, .42, .14], [.24, .22, .10], [.42, .14, -.14], [.18, .10, -.40]],
    .20, .055, m, 34, .12);
  var curve = tail.children[0].userData.curve;
  var bandM = c.mat(o.band || shadeColor(o.color || 0x2e8a8e, .68), { rough: .5, tex: 'scale' });
  for (var bi = 1; bi <= 8; bi++) { // scale band rings following the coil
    var bt = bi / 9, bp = curve.getPointAt(bt), btang = curve.getTangentAt(bt);
    var ring = c.m(tail, c.g.torThin, bandM, bp.x, bp.y, bp.z, 1, 1, 1);
    var br = (.20 + (.055 - .20) * bt) * 1.04;
    ring.scale.set(br, br, br);
    ring.quaternion.setFromUnitVectors(new c.T.Vector3(0, 0, 1), btang);
  }
  var finM = c.mat(o.fin || 0x7fd4c8, { rough: .45, tex: 'feather', side: 1, opacity: .9, emissive: 0x14565e, ei: .5 });
  [-1, 1].forEach(function (s) {
    c.shape(tail, [[0, 0], [s * .34, .16], [s * .40, -.06], [s * .20, -.20], [0, -.12]], finM, .16, .12, -.42, .4, s * .5, s * .3);
    c.shape(tail, [[0, 0], [s * .26, -.10], [s * .30, -.30], [0, -.22]], finM, s * .16, .52, -.02, 0, s * .7, s * .2);
  });
  c.sway(tail, 'y', .07, 1.7, 0);
  return tail;
}
BUILDERS['siren'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var tail = mermaidTail(c, root, { color: 0x2e7a8e, fin: 0x8fd8d0 });
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.light, female: true, cloth: 0x2e6a7e, robe: false,
    skirt: null, sandals: false, pose: { armL: [1.15, -.7, -.4], armR: [1.3, -.55, -.55] } }));
  h.group.children.forEach(function (ch) { if (ch !== h.torso) ch.visible = false; }); // hide legs
  root.add(h.group); h.group.position.y = .06;
  h.head.rotation.x = -.32; // singing, face raised
  hairCap(c, h.head, 0x1e2a30, { locks: 9, len: .62 });
  [-1, 1].forEach(function (s) { // shell top
    c.ell(h.torso, c.mat(0xe8c9a8, { rough: .45 }), s * .085, .38, .13, .08, .085, .055);
  });
  var notes = c.grp(root, 0, 1.95, .3);
  for (var i = 0; i < 4; i++) {
    var n = c.grp(notes, (i - 1.5) * .24, Math.sin(i * 1.7) * .1, 0);
    c.ell(n, c.mat(0xbfeaff, { basic: true, emissive: 0x7fd4ff, ei: 1.4, opacity: .9 }), 0, 0, 0, .045, .035, .02, 0, 0, -.4);
    c.seg(n, .04, .01, 0, .04, .17, 0, .008, .008, c.mat(0xbfeaff, { basic: true, opacity: .9 }));
    c.bob(n, .06, 2.0, i * 1.1);
  }
  var wb = waveBase(c, {}); wb.scale.setScalar(.85); root.add(wb);
  c.parts.tail = tail;
  c.particles(root, 34, 0x9fe4ff, .04, .65, 1.8, .15);
  return root;
};
BUILDERS['hippocampus'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var m = c.mat(0x7ab8a8, { rough: .45, metal: .12 }), m2 = c.mat(0x4a8a7e, { rough: .5 });
  var body = c.grp(root, 0, .86, .12); body.rotation.x = -.28;
  c.ell(body, m, 0, 0, 0, .27, .32, .44);
  c.ell(body, c.mat(0xcfe4d8, { rough: .55 }), 0, -.14, .16, .20, .22, .30);
  var neck = c.grp(body, 0, .24, .34); neck.rotation.x = -.62;
  c.seg(neck, 0, -.14, -.04, 0, .36, .08, .185, .125, m);
  var head = animalHead(c, { color: 0x8ac4b2, muzzle: .34, w: .15, earLen: .85, noseColor: 0x5e8a7e });
  head.position.set(0, .46, .12); head.rotation.x = .72; neck.add(head);
  for (var i = 0; i < 7; i++) { // fin mane
    var t = i / 6;
    c.shape(neck, [[0, 0], [.02, .30 - t * .1], [.16, .18], [.05, -.02]],
      c.mat(0x2e7a8e, { rough: .5, side: 1, opacity: .92 }), 0, .36 - t * .5, -.13 - t * .03, -.25, 0, 0);
  }
  [-1, 1].forEach(function (s) { // front legs ending in fins
    c.seg(root, s * .16, .78, .38, s * .20, .44, .48, .075, .05, m);
    c.shape(root, [[0, 0], [s * .20, -.16], [s * .24, -.36], [s * .05, -.30], [0, -.16]],
      c.mat(0x2e7a8e, { rough: .5, side: 1, opacity: .92 }), s * .20, .46, .50, .2, s * .3);
  });
  var tail = c.tube(root, [[0, .72, -.28], [.08, .44, -.62], [-.14, .24, -.86], [.22, .16, -1.02], [.44, .22, -.80]],
    .20, .05, m2, 32, .1);
  [-1, 1].forEach(function (s) {
    c.shape(root, [[0, 0], [s * .32, .18], [s * .38, -.04], [s * .16, -.22], [0, -.12]],
      c.mat(0x7fd4c8, { rough: .45, side: 1, opacity: .9 }), .42, .22, -.80, .3, s * .6, s * .35);
  });
  for (var j = 0; j < 5; j++) // dorsal fin spikes
    c.m(root, c.g.cone, c.mat(0x2e7a8e, { rough: .5 }), 0, 1.06 - j * .11, .02 - j * .17, .035, .20 - j * .02, .07, -.45);
  var wb = waveBase(c, {}); root.add(wb);
  c.parts.head = head; c.parts.tail = tail;
  c.bob(root, .04, 2.0, 0); c.sway(neck, 'y', .12, .8, 0); c.sway(tail, 'y', .08, 1.8, 1);
  c.particles(root, 36, 0x9fe4ff, .04, .75, 1.7, .15);
  return root;
};
BUILDERS['nereid'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.light, female: true, cloth: 0x7fc4c8, cloth2: 0x4a9aa8,
    robe: true, sash: 0xe8f4f2, bulk: .94,
    pose: { armL: [.5, -.75, -1.15], armR: [.42, -.55, -.8] } }));
  hairCap(c, h.head, 0x2e5e6e, { locks: 9, len: .58 });
  for (var i = 0; i < 7; i++) { // pearl circlet
    var a = (i / 6 - .5) * 1.9;
    c.ell(h.head, c.mat(0xf6f0e2, { rough: .25, metal: .3 }), Math.sin(a) * .16, .17, Math.cos(a) * .11, .026, .026, .026);
  }
  var sh = conch(c, {}); sh.position.set(0, -.08, .06); sh.rotation.set(.6, 0, .8); h.armL.hd.add(sh);
  var wb = waveBase(c, { color: 0x3a8aae }); wb.scale.setScalar(.8); h.group.add(wb);
  c.parts.weapon = sh;
  c.particles(h.group, 44, 0xbfeaff, .04, .6, 1.9, .15); // bubbles
  return h.group;
};
BUILDERS['scylla'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var tail = mermaidTail(c, root, { color: 0x3e6e5e, fin: 0x6ea88a, band: 0x2a4e42 });
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.light, female: true, cloth: 0x3e5e52, skirt: null,
    sandals: false, pose: { armL: [.85, -.5, -.7], armR: [.7, -.65, -.5] } }));
  h.group.children.forEach(function (ch) { if (ch !== h.torso) ch.visible = false; });
  root.add(h.group); h.group.position.y = .10;
  hairCap(c, h.head, 0x1c2420, { locks: 9, len: .55 });
  var dogs = [];
  for (var i = 0; i < 5; i++) { // dog heads on necks around her waist
    var a = (i / 5) * Math.PI * 2 + .5;
    var x = Math.cos(a) * .34, z = Math.sin(a) * .30;
    var neckG = c.grp(root, x * .5, .82, z * .5);
    c.tube(neckG, [[0, 0, 0], [x * .55, .16, z * .55], [x * .8, .38, z * .8]], .075, .05,
      c.mat(0x4a6e5a, { rough: .6 }), 14);
    var dh = animalHead(c, { color: 0x5e4a38, muzzle: .20, w: .105, fangs: true, tongue: true, simple: true,
      eyeColor: 0xff5a3c, eyeGlow: true, earLen: .8 });
    dh.position.set(x * .85, .52, z * .85); dh.scale.setScalar(1.18); dh.rotation.y = Math.atan2(x, z); dh.rotation.x = .25;
    neckG.add(dh); dogs.push(neckG);
    (function (g2, k) {
      c.anim.push(function (t) {
        g2.rotation.x = Math.sin(t * 2.3 + k * 1.4) * .10;
        g2.rotation.y = Math.cos(t * 1.9 + k * 2.1) * .12;
      });
    })(neckG, i);
  }
  c.parts.tail = tail; c.parts.tentacles = dogs;
  c.particles(root, 30, 0x9fd8c8, .04, .8, 1.8, .15);
  return root;
};
BUILDERS['triton'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var tail = mermaidTail(c, root, { color: 0x2e6e8e, fin: 0x6ec4d8, band: 0x1e4e6a });
  var h = setHumanParts(c, humanoid(c, { skin: 0xb87a52, bareChest: true, skirt: null, sandals: false,
    bulk: 1.18, hairColor: 0x24343e, pose: { armL: [.35, -1.15, -1.5], armR: [.35, -1.05, -1.65] } })); // both hands to conch
  h.group.children.forEach(function (ch) { if (ch !== h.torso) ch.visible = false; });
  root.add(h.group); h.group.position.y = .08;
  hairCap(c, h.head, 0x1e2e38, { locks: 7, len: .42 });
  beard(c, h.head, 0x24343e, .40, 1.05);
  [-1, 1].forEach(function (s) { // fin ears
    c.shape(h.head, [[0, .06], [s * .17, .14], [s * .13, -.02], [s * .18, -.14], [0, -.08]],
      c.mat(0x3a9ab8, { rough: .5, side: 1, opacity: .92 }), s * .14, 0, -.02, 0, s * .4);
  });
  var sh = conch(c, { color: 0xf0d0ae, color2: 0xc97a5a });
  sh.scale.setScalar(1.15); sh.position.set(.06, 1.70, .36); sh.rotation.set(-.55, .3, 1.15); root.add(sh);
  c.bob(sh, .02, 2.0, 0);
  var wb = waveBase(c, {}); wb.scale.setScalar(.9); root.add(wb);
  c.parts.tail = tail; c.parts.weapon = sh;
  c.particles(root, 38, 0x9fe4ff, .04, .7, 2.0, .15);
  return root;
};
BUILDERS['charybdis'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var water = c.mat(0x2a6e8e, { rough: .3, opacity: .94, emissive: 0x0a2e42, ei: .6 });
  var water2 = c.mat(0x3a92b4, { rough: .28, opacity: .92, emissive: 0x0e3a52, ei: .6 });
  var vortex = c.grp(root, 0, 0, 0);
  c.lathe(vortex, [[.16, .08], [.30, .34], [.52, .68], [.76, .98], [.84, 1.10]], water, 0, 0, 0, 1, 1, 1);
  c.lathe(vortex, [[.80, 1.06], [.62, .82], [.42, .52], [.24, .26]], water2, 0, 0, 0, 1, 1, 1);
  var spiralPts = [];
  for (var j = 0; j <= 26; j++) {
    var a = j / 26 * Math.PI * 5.2, r2 = .80 - (j / 26) * .58;
    spiralPts.push([Math.cos(a) * r2, 1.12 - (j / 26) * .92, Math.sin(a) * r2]);
  }
  c.tube(vortex, spiralPts, .085, .04, water2, 60);
  for (var k = 0; k < 12; k++) { // foam crest
    var a2 = k / 12 * Math.PI * 2;
    c.ell(vortex, c.mat(0xeaf6fa, { rough: .55 }), Math.cos(a2) * .80, 1.12 + (k % 3) * .04, Math.sin(a2) * .80, .11, .07, .10);
  }
  // toothy maw at the centre
  var maw = c.grp(vortex, 0, .98, 0);
  c.m(maw, c.g.cyl, c.mat(0x14262e, { rough: .7 }), 0, -.06, 0, .30, .16, .30);
  for (var q = 0; q < 14; q++) {
    var a3 = q / 14 * Math.PI * 2;
    c.m(maw, c.g.cone, c.mat(0xf2e8d0, { rough: .4 }), Math.cos(a3) * .27, .06, Math.sin(a3) * .27,
      .032, .17, .032, Math.sin(a3) * .55, 0, -Math.cos(a3) * .55 + Math.PI);
  }
  c.anim.push(function (t) { vortex.rotation.y = t * 1.5; maw.position.y = .98 + Math.sin(t * 2.2) * .035; });
  c.parts.aura = vortex; c.parts.head = maw;
  c.particles(root, 55, 0xbfeaff, .045, .95, 1.5, .1);
  return root;
};
BUILDERS['kraken'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var skin = c.mat(0x4a5e72, { rough: .48, tex: 'leather' }), skinD = c.mat(0x36485c, { rough: .54, tex: 'leather' });
  var wb = waveBase(c, { color: 0x1e4e6a }); wb.scale.set(1.25, 1, 1.25); root.add(wb);
  var head = c.grp(root, 0, 1.02, -.08);
  c.ell(head, skin, 0, .22, 0, .44, .58, .42);                                    // mantle
  c.ell(head, skinD, 0, .62, -.04, .30, .34, .30);
  c.ell(head, c.mat(0x6e8aa2, { rough: .5 }), 0, -.16, .16, .36, .30, .30);       // face mass
  [-1, 1].forEach(function (s) {
    c.ell(head, c.mat(0xf2e8c8, { rough: .3 }), s * .24, .02, .34, .062, .072, .05);
    c.ell(head, c.mat(0x10161e, { rough: .2 }), s * .24, .02, .39, .034, .046, .026);
    c.ell(head, skinD, s * .26, .16, .30, .11, .05, .07, 0, 0, s * -.35);         // angry brow
    c.shape(head, [[0, .1], [s * .34, .26], [s * .30, -.02], [s * .36, -.28], [0, -.18]],
      c.mat(0x5e7a92, { rough: .55, side: 1 }), s * .40, .30, -.05, 0, s * .5);   // side fins
  });
  c.m(head, c.g.cone, c.mat(0x2a343e, { rough: .45 }), 0, -.34, .30, .09, .20, .09, 2.6); // beak
  var tentacles = [];
  for (var i = 0; i < 8; i++) {
    var a = (i / 8) * Math.PI * 2 + .35;
    var x = Math.cos(a), z = Math.sin(a);
    var tg = c.grp(root, x * .30, .62, z * .28 - .02);
    var lift = .55 + (i % 3) * .34;
    c.tube(tg, [[0, 0, 0], [x * .42, -.34, z * .42], [x * .72, -.30 + lift * .45, z * .72],
      [x * .62, lift, z * .62], [x * .40, lift + .30, z * .40]], .115, .028, i % 2 ? skinD : skin, 30, .15);
    for (var j = 0; j < 5; j++) { // suckers on the rising stretch
      var t = j / 4;
      c.ell(tg, c.mat(0xd8c9b8, { rough: .6 }), x * (.70 - t * .26), -.18 + t * (lift + .35), z * (.70 - t * .26),
        .045 - t * .018, .03, .045 - t * .018);
    }
    tentacles.push(tg);
    (function (g2, k) {
      c.anim.push(function (t) {
        g2.rotation.x = Math.sin(t * 1.7 + k * 1.15) * .11;
        g2.rotation.z = Math.cos(t * 1.45 + k * 1.6) * .11;
      });
    })(tg, i);
  }
  c.parts.head = head; c.parts.tentacles = tentacles;
  c.bob(head, .05, 1.6, 0); c.sway(head, 'y', .10, .7, 0);
  c.particles(root, 48, 0x9fe4ff, .045, .95, 1.9, .1);
  return root;
};
BUILDERS['poseidon'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.tan, bareChest: true, muscle: .95,
    cloth: 0x2e6a8e, drapeColor: 0x35748f, robe: true, bulk: 1.24, hairColor: 0x8a8a86,
    pose: { armL: [.5, -.4, -.55], armR: [.34, -.18, -.4] } }));
  hairCap(c, h.head, 0x8a8a86, { locks: 8, len: .40 });
  beard(c, h.head, 0x9a9a94, .50, 1.0);
  for (var i = 0; i < 7; i++) { // coral/gold crown spikes
    var a = (i / 6 - .5) * 2.0;
    c.m(h.head, c.g.cone, c.mat(0xc9973f, { rough: .32, metal: .85 }),
      Math.sin(a) * .155, .225, Math.cos(a) * .09 - .02, .034, .125, .034, -.25, 0, -a * .55);
  }
  var tr = trident(c, { len: 2.5 });
  tr.position.set(0, .30, .03); tr.rotation.x = .06; h.armR.hd.add(tr);
  var wb = waveBase(c, {}); wb.scale.setScalar(.95); h.group.add(wb);
  c.parts.weapon = tr;
  c.particles(h.group, 52, 0x9fe4ff, .045, .8, 2.2, .15);
  return h.group;
};
BUILDERS['gelombang-pasang'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var water = c.mat(0x2e7aa8, { rough: .26, opacity: .94, emissive: 0x0e3a52, ei: .65 });
  var water2 = c.mat(0x4aa8cc, { rough: .24, opacity: .92, emissive: 0x14506e, ei: .65 });
  var wave = c.grp(root, 0, 0, 0); wave.rotation.y = 1.25;
  // curling barrel: tube sweeping up and over, wide in X via scaled copies
  [-.42, -.21, 0, .21, .42].forEach(function (x, i) {
    c.tube(wave, [[x, .08, .55], [x, .55, .34], [x, 1.18, .02], [x, 1.52, -.38], [x, 1.30, -.72], [x, .95, -.78]],
      .30 - Math.abs(i - 2) * .035, .13, i % 2 ? water2 : water, 30, .18);
  });
  c.lathe(wave, [[.85, 0], [.78, .14], [.5, .26], [.15, .32]], water, 0, 0, .18, 1, 1, .85);
  for (var i = 0; i < 16; i++) { // foam along crest + lip
    var x = (i / 15 - .5) * 1.25;
    c.ell(wave, c.mat(0xf2fafc, { rough: .5 }), x, 1.56 + Math.sin(i * 2.2) * .06, -.42, .11, .085, .11);
    if (i % 2 === 0) c.ell(wave, c.mat(0xe2f2f8, { rough: .55 }), x * .9, 1.02, -.80, .085, .07, .085);
  }
  c.anim.push(function (t) {
    wave.rotation.x = Math.sin(t * 1.5) * .045; wave.rotation.y = 1.25 + Math.sin(t * .8) * .06;
    wave.position.y = Math.sin(t * 1.9) * .04;
  });
  c.parts.aura = wave;
  c.particles(root, 60, 0xbfeaff, .05, .95, 1.8, .1);
  return root;
};
BUILDERS['trisula-poseidon'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var tr = trident(c, { len: 2.15, color: 0xd8a84a });
  tr.position.y = 1.12; root.add(tr);
  var ring = c.m(root, c.g.torThin, c.mat(0x6ec4e8, { basic: true, emissive: 0x3fa7d6, ei: 1.5, opacity: .85 }),
    0, .55, 0, .55, .55, .55, Math.PI / 2);
  var wb = waveBase(c, {}); wb.scale.setScalar(.8); root.add(wb);
  c.bob(tr, .08, 1.8, 0); c.sway(tr, 'y', .3, .8, 0);
  c.anim.push(function (t) { ring.rotation.z = t * 1.2; });
  c.parts.weapon = tr; c.parts.aura = ring;
  c.particles(root, 42, 0x9fe4ff, .04, .65, 2.1, .15);
  return root;
};

/* ---- Underworld ---- */
function hoodedRobe(c, o) { // ghost/ferryman/death base: tattered robe, shadow face, glowing eyes
  o = o || {};
  var h = setHumanParts(c, humanoid(c, { skin: o.skin || 0x8a7a6a, cloth: o.cloth || 0x2e2a38,
    robe: true, sleeves: true, bulk: o.bulk || 1, sash: o.sash, pose: o.pose }));
  var hoodM = c.mat(o.cloth || 0x2e2a38, { rough: .92, side: 1 });
  c.ell(h.head, hoodM, 0, .06, -.055, .20, .235, .20);                            // hood shell
  c.m(h.head, c.g.tor, hoodM, 0, .02, .085, .155, .175, .155);                    // hood rim
  c.ell(h.head, c.mat(0x0c0a12, { rough: .9 }), 0, .035, .085, .115, .105, .10); // shadowed brow/eyes
  eyes(c, h.head, o.eyeColor || 0xbfeaff, .052, .03, .17, .020, true);
  if (o.beard) beard(c, h.head, o.beard, .5, 1.05);
  for (var i = 0; i < 9; i++) { // tattered hem spikes
    var a = i / 9 * Math.PI * 2;
    c.m(h.group, c.g.cone, hoodM, Math.cos(a) * .42, .10, Math.sin(a) * .35, .075, .30, .075, Math.PI + Math.sin(a) * .2, 0, -Math.cos(a) * .2);
  }
  return h;
}
BUILDERS['roh-pengembara'] = function (c) {
  var h = hoodedRobe(c, { cloth: 0x35303e, eyeColor: 0xaef2d8,
    pose: { armL: [.3, -.3, -.4], armR: [.45, -.95, -.35] } }); // lantern arm extended
  var lan = lantern(c, { flame: 0xaef2c8 });
  lan.position.set(0, -.34, .04); h.armR.hd.add(lan);
  c.sway(lan, 'x', .14, 2.0, 0); c.sway(lan, 'z', .10, 1.7, 1);
  c.bob(h.group, .06, 1.8, 0);
  c.parts.weapon = lan;
  c.particles(h.group, 34, 0xaef2d8, .04, .55, 1.6, .1);
  return h.group;
};
BUILDERS['prajurit-tulang'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var bone = c.mat(0xd8cbb0, { rough: .68, tex: 'stone' }), boneD = c.mat(0xb8a888, { rough: .74, tex: 'stone' });
  var skel = c.grp(root, 0, 0, 0);
  // legs: femur/shin bones with joint knobs
  [-1, 1].forEach(function (s) {
    c.seg(skel, s * .11, .92, 0, s * .17, .50, .04, .042, .034, bone);
    c.ell(skel, boneD, s * .17, .50, .04, .055, .05, .055);
    c.seg(skel, s * .17, .50, .04, s * .16, .09, -.01, .034, .026, bone);
    c.ell(skel, bone, s * .16, .035, .06, .045, .03, .105);
    c.seg(skel, s * .09, .95, 0, s * .05, .80, .02, .05, .04, boneD);             // pelvis
  });
  c.seg(skel, 0, .92, -.03, 0, 1.42, -.03, .045, .04, boneD);                     // spine
  for (var i = 0; i < 5; i++) { // ribcage arcs
    var r = .20 - Math.abs(i - 2) * .022;
    var rib = c.m(skel, c.g.tor, bone, 0, 1.16 + i * .085, .01, r, r * 1.06, r, Math.PI / 2.25);
    rib.scale.z = .8;
  }
  c.seg(skel, 0, 1.14, .155, 0, 1.50, .13, .028, .024, bone);                     // sternum
  var arms = {};
  [-1, 1].forEach(function (s) {
    var sh = c.grp(skel, s * .24, 1.46, 0);
    c.ell(sh, boneD, 0, 0, 0, .06, .055, .06);
    c.seg(sh, 0, 0, 0, s * .05, -.30, .02, .034, .027, bone);
    var el = c.grp(sh, s * .05, -.30, .02);
    c.ell(el, boneD, 0, 0, 0, .045, .042, .045);
    c.seg(el, -.02, 0, 0, -.025, -.27, .02, .020, .016, bone);
    c.seg(el, .025, 0, 0, .02, -.27, .02, .020, .016, bone);
    for (var f = 0; f < 4; f++)
      c.seg(el, -.035 + f * .023, -.28, .02, -.04 + f * .026, -.38, .045, .009, .006, bone);
    sh.rotation.set(s < 0 ? -.55 : -.25, 0, s * (s < 0 ? .55 : .35));
    el.rotation.x = s < 0 ? -.9 : -.55;
    arms[s < 0 ? 'L' : 'R'] = { sh: sh, el: el };
  });
  var head = c.grp(skel, 0, 1.68, .01);
  c.ell(head, bone, 0, .03, -.01, .145, .175, .16);                               // cranium
  c.ell(head, boneD, 0, -.13, .045, .10, .09, .105);                              // jaw
  [-1, 1].forEach(function (s) {
    c.ell(head, c.mat(0x14100c, { rough: .9 }), s * .055, .015, .135, .038, .045, .03); // sockets
    c.ell(head, c.mat(0x9fe8ff, { basic: true, emissive: 0x54c8ff, ei: 2 }), s * .055, .015, .155, .016, .016, .012);
    c.ell(head, boneD, s * .115, -.07, .09, .04, .05, .05);                       // cheekbones
  });
  c.m(head, c.g.cone, c.mat(0x241c14, { rough: .9 }), 0, -.06, .15, .028, .06, .02, Math.PI); // nose hole
  for (var tI = 0; tI < 6; tI++)
    c.m(head, c.g.box, bone, -.05 + tI * .02, -.185, .115, .016, .045, .02);       // teeth
  // tattered cloak + rusty sword & shield
  var cloak = c.shape(root, [[-.28, 0], [.28, 0], [.42, -.8], [.18, -1.05], [0, -.88], [-.2, -1.1], [-.42, -.75]],
    c.mat(0x3e3644, { rough: .95, side: 1 }), 0, 1.52, -.17, .09);
  c.sway(cloak, 'x', .05, 1.6, 0);
  var sw = sword(c, { len: .78, blade: 0x9aa2ae, guard: 0x6e5236 });
  sw.position.set(0, -.34, .03); sw.rotation.x = .5; arms.R.el.add(sw);
  var sh2 = shield(c, { r: .34, color: 0x6e6258, rim: 0x4e443c, boss: 0x8a7a62 });
  sh2.position.set(-.08, -.30, .14); sh2.rotation.set(.95, -.3, 0); arms.L.el.add(sh2);
  c.parts.head = head; c.parts.armL = arms.L.sh; c.parts.armR = arms.R.sh; c.parts.weapon = sw;
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) {
    skel.position.y = Math.sin(t * 2.4 + ph) * .02;
    head.rotation.y = Math.sin(t * .7 + ph) * .22;
    head.rotation.z = Math.sin(t * 1.1 + ph) * .05;
  });
  c.particles(root, 24, 0x9fe8ff, .035, .5, 1.7, .1);
  return root;
};
BUILDERS['anjing-kubur'] = function (c) {
  var q = quadruped(c, { color: 0x2c2c34, color2: 0x1e1e26, bodyY: .62, len: .92, girth: .26,
    neckAngle: -.22, headAngle: .30, claws: true, tailLen: .5, tailTuft: 0x14141a,
    head: { color: 0x34343e, muzzle: .26, w: .145, fangs: true, tongue: true,
      eyeColor: 0xffb84a, eyeGlow: true, earLen: .75 } });
  for (var i = 0; i < 6; i++) // hackle ridge
    c.m(q.body, c.g.cone, c.mat(0x14141a, { rough: .95 }), 0, .30, .34 - i * .15, .04, .17, .09, -.5);
  var collar = c.m(q.neck, c.g.tor, c.mat(0x5e4632, { rough: .6 }), 0, .10, .02, .20, .20, .20, Math.PI / 2.4);
  for (var k = 0; k < 8; k++) {
    var a = k / 8 * Math.PI * 2;
    c.m(q.neck, c.g.cone, c.mat(0xb8bcc4, { rough: .3, metal: .8 }),
      Math.cos(a) * .20, .10 + Math.sin(a) * .20, .05, .02, .08, .02, 0, 0, a - Math.PI / 2);
  }
  // small tombstone prop at its feet
  var tomb = c.grp(q.group, -.55, 0, -.35); tomb.rotation.z = .1;
  c.m(tomb, c.g.box, c.mat(0x6e6a72, { rough: .95 }), 0, .26, 0, .34, .52, .09);
  c.ell(tomb, c.mat(0x7c7882, { rough: .95 }), 0, .52, 0, .17, .10, .045);
  c.parts.head = q.head; c.parts.tail = q.tail;
  c.particles(q.group, 26, 0x8a9ab8, .04, .7, 1.1, .05);
  return q.group;
};
BUILDERS['harpy'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.tan, female: true, cloth: 0x5e4a3a, skirt: null,
    sandals: false, pose: { armL: [.7, -.4, -.8], armR: [.7, -.4, -.8] } }));
  h.group.children.forEach(function (ch) { if (ch !== h.torso) ch.visible = false; });
  hairCap(c, h.head, 0x2a2018, { locks: 8, len: .5 });
  [-1, 1].forEach(function (s) { // feather top + clawed fingers
    c.ell(h.torso, c.mat(0x6e563e, { rough: .9 }), s * .085, .38, .125, .082, .09, .06);
    for (var f = 0; f < 3; f++)
      c.m(h[s < 0 ? 'armL' : 'armR'].hd, c.g.cone, c.mat(0x2e2622, { rough: .45 }),
        (f - 1) * .035, -.20, .05, .014, .10, .014, 2.2);
  });
  // feather skirt + bird legs with talons
  for (var i = 0; i < 10; i++) {
    var a = i / 10 * Math.PI * 2;
    c.ell(h.torso, c.mat(i % 2 ? 0x4e3e30 : 0x6e563e, { rough: .9 }),
      Math.cos(a) * .19, -.16, Math.sin(a) * .15, .05, .20, .025, Math.sin(a) * .35, -a, -Math.cos(a) * .35);
  }
  [-1, 1].forEach(function (s) {
    c.seg(h.group, s * .11, .92, 0, s * .15, .48, .05, .065, .045, c.mat(0xc9a86a, { rough: .65 }));
    c.seg(h.group, s * .15, .48, .05, s * .16, .10, .0, .040, .030, c.mat(0xb08a4e, { rough: .6 }));
    for (var k = -1; k <= 1; k++)
      c.m(h.group, c.g.cone, c.mat(0x2e2622, { rough: .45 }), s * .16 + k * .055, .04, .14, .018, .14, .018, 2.15, k * .5);
  });
  attachWings(c, h.torso, .48, -.14, function (s) {
    return featherWing(c, s, { span: 1.15, color: 0x5e4a38, color2: 0x3e3026 });
  }, .22, 2.7, .38);
  var tail = c.grp(h.torso, 0, -.05, -.20);
  for (var j = 0; j < 5; j++)
    c.ell(tail, c.mat(0x4e3e30, { rough: .9 }), (j - 2) * .07, -.22, -.16, .04, .05, .34, .65, (j - 2) * .18);
  c.parts.tail = tail;
  c.bob(h.group, .04, 2.7, 0);
  return h.group;
};
BUILDERS['gorgon-muda'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: SKIN.light, female: true, cloth: 0x5e6e4e, cloth2: 0x42543a,
    robe: true, sash: 0xc9b25e, bulk: .95, eyeColor: 0x7ae88a, eyeGlow: true,
    pose: { armL: [.45, -.4, -.6], armR: [.5, -.55, -.75] } }));
  var snakes = snakeHair(c, h.head, { n: 7, color: 0x4e7040, belly: 0xa8c47a });
  c.parts.tentacles = snakes;
  c.particles(h.group, 26, 0xa8e8a0, .035, .55, 1.8, .15);
  return h.group;
};
BUILDERS['strix'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var branch = c.grp(root, 0, .30, 0);
  c.seg(branch, -.62, 0, 0, .62, .06, .04, .055, .04, c.mat(0x4a3826, { rough: .95 }));
  c.seg(branch, .3, .03, .02, .58, .22, -.06, .03, .012, c.mat(0x4a3826, { rough: .95 }));
  var b = bird(c, { color: 0x6e563e, color2: 0x4e3c2a, breast: 0xc9b294, beak: 0x3a3230,
    bodyY: .86, tilt: .16, tailFeathers: 6, tailLen: .42, legColor: 0xc9a86a });
  b.head.scale.setScalar(1.35);
  [-1, 1].forEach(function (s) { // facial disc + huge amber eyes + ear tufts
    c.ell(b.head, c.mat(0xe2d2b2, { rough: .9 }), s * .062, .015, .125, .072, .085, .035);
    c.ell(b.head, c.mat(0xffb84a, { emissive: 0xd88a1a, ei: 1.1, rough: .25 }), s * .062, .02, .155, .034, .038, .02);
    c.ell(b.head, c.mat(0x140e08, { rough: .2 }), s * .062, .02, .172, .017, .02, .01);
    c.m(b.head, c.g.cone, c.mat(0x4e3c2a, { rough: .9 }), s * .115, .20, -.02, .04, .17, .03, -.15, 0, s * -.45);
  });
  for (var i = 0; i < 12; i++) // speckled breast
    c.ell(b.body, c.mat(0x5e4a34, { rough: .9 }), (c.rng() - .5) * .26, -.22 + c.rng() * .3, .36, .028, .04, .015);
  attachWings(c, b.body, .14, -.06, function (s) {
    return featherWing(c, s, { span: 1.02, color: 0x7a6248, color2: 0x54402e });
  }, .13, 2.0, .30);
  root.add(b.group); b.group.position.y = .06;
  c.parts.head = b.head; c.parts.tail = b.tail;
  c.particles(root, 24, 0xb8a8d8, .035, .65, 1.6, .2);
  return root;
};
BUILDERS['charon'] = function (c) {
  var h = hoodedRobe(c, { cloth: 0x3a3630, beard: 0x8a847c, eyeColor: 0xffd98a, bulk: 1.05,
    pose: { armL: [.35, -.55, -.7], armR: [.4, -.75, -.5] } });
  var pole = c.grp(h.armR.hd, 0, .1, .02); pole.rotation.x = .18;
  c.seg(pole, 0, -1.15, 0, 0, 1.05, 0, .026, .022, c.mat(0x5a4630, { rough: .85 }));
  c.ell(pole, c.mat(0x6e563e, { rough: .85 }), 0, -1.28, 0, .07, .18, .025);       // oar blade
  var pouch = c.grp(h.torso, .20, .02, .16);
  c.ell(pouch, c.mat(0x6e4a2c, { rough: .85 }), 0, -.07, 0, .075, .09, .06);
  c.ell(pouch, c.mat(0xd8b25e, { rough: .3, metal: .85 }), .02, .015, .03, .035, .012, .035, .4); // coin
  var hull = c.grp(h.group, 0, .02, .1);
  c.lathe(hull, [[.04, 0], [.34, .05], [.44, .20]], c.mat(0x4a3a2a, { rough: .9, side: 1 }), 0, 0, 0, 1, 1, 1.6);
  c.parts.weapon = pole;
  c.bob(h.group, .03, 1.5, 0); c.sway(h.group, 'z', .015, 1.2, 0);
  c.particles(h.group, 30, 0x8ab8c8, .04, .65, 1.5, .05);
  return h.group;
};
BUILDERS['thanatos'] = function (c) {
  var h = hoodedRobe(c, { cloth: 0x1e1c28, eyeColor: 0xc9a8ff, bulk: 1.08,
    pose: { armL: [.55, -.35, -.5], armR: [.62, -.45, -.65] } });
  attachWings(c, h.torso, .50, -.16, function (s) {
    return featherWing(c, s, { span: 1.45, color: 0x2c2a3c, color2: 0x181622 });
  }, .17, 2.1, .48);
  var scythe = c.grp(h.armR.hd, 0, .05, .02); scythe.rotation.x = .25;
  c.seg(scythe, 0, -.85, 0, 0, 1.0, 0, .024, .020, c.mat(0x3a3230, { rough: .8 }));
  c.shape(scythe, [[0, .98], [.55, 1.06], [.92, .88], [.98, .66], [.62, .82], [.18, .84], [0, .86]],
    c.mat(0xc9d2de, { rough: .22, metal: .9, side: 1, emissive: 0x4a3a6e, ei: .5 }), 0, 0, 0);
  c.ell(scythe, c.mat(0x9b6dd6, { emissive: 0x7a3dff, ei: 1.8, rough: .2 }), 0, .95, .03, .04, .055, .035);
  c.parts.weapon = scythe;
  c.bob(h.group, .07, 1.9, 0);
  c.particles(h.group, 46, 0x9b6dd6, .045, .8, 2.1, .1);
  return h.group;
};
BUILDERS['medusa'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var tail = mermaidTail(c, root, { color: 0x3e5e34, fin: 0x7aa85e, band: 0x2a4424 });
  var h = setHumanParts(c, humanoid(c, { skin: 0xdfc0a4, female: true, cloth: 0x5e6e42, skirt: null, hairColor: 0x2a3026,
    sandals: false, eyeColor: 0xaef28a, eyeGlow: true, lips: true,
    pose: { armL: [.62, -.45, -.7], armR: [.68, -.6, -.55] } }));
  h.group.children.forEach(function (ch) { if (ch !== h.torso) ch.visible = false; });
  root.add(h.group); h.group.position.y = .10;
  drape(c, h.torso, 0x71804e, 1, .185);
  var snakes = snakeHair(c, h.head, { n: 11, color: 0x46683a, belly: 0xb8cc82 });
  [-1, 1].forEach(function (s) { // gold armbands
    c.m(h[s < 0 ? 'armL' : 'armR'].sh, c.g.tor, c.mat(0xc9973f, { rough: .32, metal: .85 }),
      s * .015, -.16, .005, .068, .068, .068, Math.PI / 2.15);
  });
  c.parts.tail = tail; c.parts.tentacles = snakes;
  c.particles(root, 40, 0xa8e88a, .04, .75, 2.0, .15);
  return root;
};
BUILDERS['cerberus'] = function (c) {
  var q = quadruped(c, { color: 0x40342c, color2: 0x2c231d, bodyY: .80, len: 1.05, girth: .34,
    neckAngle: -.30, headAngle: .34, claws: true, tailLen: .55,
    head: { color: 0x483a30, muzzle: .28, w: .165, fangs: true, tongue: true,
      eyeColor: 0xff4a2e, eyeGlow: true, earLen: .8 } });
  var heads = [q.head];
  [-1, 1].forEach(function (s) { // two extra heads on side necks
    var neckG = c.grp(q.body, s * .26, .22, .48);
    c.seg(neckG, 0, -.1, -.05, s * .14, .22, .16, .135, .10, c.mat(0x2e2622, { rough: .85 }));
    var dh = animalHead(c, { color: 0x483a30, muzzle: .27, w: .155, fangs: true, tongue: true,
      eyeColor: 0xff4a2e, eyeGlow: true, earLen: .8 });
    dh.position.set(s * .20, .34, .24); dh.rotation.set(.30, s * .42, s * .08);
    neckG.add(dh); heads.push(dh);
    (function (g2, k) {
      c.anim.push(function (t) {
        g2.rotation.y = Math.sin(t * 1.5 + k * 2.2) * .14;
        g2.rotation.x = Math.sin(t * 2.0 + k * 1.3) * .06;
      });
    })(neckG, s);
  });
  // spiked collars on all three necks + snake tail
  heads.forEach(function (hd) {
    c.m(hd, c.g.tor, c.mat(0x4e3620, { rough: .6 }), 0, -.10, -.14, .185, .185, .185, Math.PI / 2.5);
  });
  var snakeTail = c.tube(q.group, [[0, .95, -.68], [.14, .72, -.98], [.30, .95, -1.12]], .05, .028,
    c.mat(0x3e5e34, { rough: .55 }), 16);
  var stHead = c.grp(q.group, .32, 1.0, -1.14);
  c.ell(stHead, c.mat(0x46683a, { rough: .55 }), 0, 0, 0, .055, .045, .085);
  eyes(c, stHead, 0xffd24a, .032, .02, .055, .011, true);
  c.sway(snakeTail, 'y', .16, 2.3, 0);
  if (q.tail) q.tail.visible = false;
  c.parts.head = q.head; c.parts.heads = heads; c.parts.tail = snakeTail;
  c.particles(q.group, 36, 0xff7a4a, .04, .8, 1.6, .1);
  return q.group;
};
BUILDERS['hades'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: 0xc9a888, cloth: 0x241e33, robe: true,
    cape: 0x171226, bulk: 1.2, eyeColor: 0xc9a8ff, eyeGlow: true, hairColor: 0x1c1826, sleeves: true,
    pose: { armL: [.42, -.35, -.5], armR: [.34, -.2, -.42] } }));
  hairCap(c, h.head, 0x1c1826, { locks: 7, len: .44 });
  beard(c, h.head, 0x241e30, .48, 1.0);
  for (var i = 0; i < 7; i++) { // dark crown
    var a = (i / 6 - .5) * 2.0;
    c.m(h.head, c.g.cone, c.mat(0x3a3450, { rough: .35, metal: .8, emissive: 0x4a2a7a, ei: .25 }),
      Math.sin(a) * .155, .25, Math.cos(a) * .09 - .02, .032, .18, .032, -.25, 0, -a * .55);
  }
  c.m(h.head, c.g.tor, c.mat(0x8a7ab8, { rough: .32, metal: .85 }), 0, .155, 0, .17, .17, .17, Math.PI / 2.15);
  var bident = c.grp(h.armR.hd, 0, .28, .03); bident.rotation.x = .06;
  c.seg(bident, 0, -1.05, 0, 0, .72, 0, .026, .022, c.mat(0x2e2a3c, { rough: .45, metal: .6 }));
  [-1, 1].forEach(function (s) {
    c.tube(bident, [[0, .66, 0], [s * .15, .78, 0], [s * .16, 1.02, 0]], .020, .012,
      c.mat(0x9a8ac9, { rough: .3, metal: .85, emissive: 0x5a3a9e, ei: .7 }), 12);
    c.m(bident, c.g.cone, c.mat(0xb8a8e8, { rough: .28, metal: .85, emissive: 0x6a4ab8, ei: .8 }),
      s * .16, 1.10, 0, .036, .18, .018);
  });
  c.ell(bident, c.mat(0xc9a8ff, { emissive: 0x8b3dff, ei: 2, rough: .2 }), 0, .68, .04, .045, .06, .04);
  // skull at his feet
  var skull = c.grp(h.group, -.42, .13, .34); skull.rotation.y = .5;
  c.ell(skull, c.mat(0xd8cbb0, { rough: .7 }), 0, 0, 0, .115, .135, .13);
  c.ell(skull, c.mat(0xb8a888, { rough: .75 }), 0, -.10, .04, .08, .07, .085);
  [-1, 1].forEach(function (s) {
    c.ell(skull, c.mat(0x9b6dd6, { basic: true, emissive: 0x7a3dff, ei: 1.6 }), s * .045, .01, .115, .026, .032, .02);
  });
  c.parts.weapon = bident;
  c.particles(h.group, 52, 0x9b6dd6, .045, .8, 2.2, .1);
  return h.group;
};
BUILDERS['kabut-styx'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var fogM = c.mat(0x9aa8b4, { rough: 1, opacity: .42 });
  var fogM2 = c.mat(0xb8c4cc, { rough: 1, opacity: .32 });
  var fog = c.grp(root, 0, 0, 0);
  for (var i = 0; i < 11; i++) {
    var a = c.rng() * Math.PI * 2, r = c.rng() * .55;
    c.ell(fog, i % 2 ? fogM2 : fogM, Math.cos(a) * r, .28 + c.rng() * .75, Math.sin(a) * r,
      .42 + c.rng() * .3, .24 + c.rng() * .18, .38 + c.rng() * .25);
  }
  // ghost wisps rising through the fog
  var wisps = [];
  [[-.34, .2], [.28, -.12], [.02, .34]].forEach(function (p, i) {
    var w = c.grp(root, p[0], .75 + i * .22, p[1]);
    var wm = c.mat(0xd8f2e8, { rough: .6, opacity: .55, emissive: 0x5e9e8a, ei: .8 });
    c.lathe(w, [[.01, -.34], [.10, -.18], [.13, .02], [.09, .20]], wm, 0, 0, 0, 1, 1, .85);
    c.ell(w, wm, 0, .30, 0, .095, .11, .095);
    eyes(c, w, 0x2a5e4e, .036, .31, .082, .014, true);
    wisps.push(w);
    c.bob(w, .09, 1.6, i * 2.1); c.sway(w, 'y', .25, .9, i);
  });
  // dead branch
  c.seg(root, -.55, 0, -.3, -.42, .85, -.34, .05, .028, c.mat(0x2e2a30, { rough: .95 }));
  c.seg(root, -.46, .6, -.33, -.72, .95, -.3, .026, .008, c.mat(0x2e2a30, { rough: .95 }));
  c.seg(root, -.44, .72, -.34, -.20, 1.02, -.38, .022, .007, c.mat(0x2e2a30, { rough: .95 }));
  c.anim.push(function (t) { fog.rotation.y = t * .22; });
  c.parts.aura = fog; c.parts.tentacles = wisps;
  c.particles(root, 40, 0xbfe8d8, .04, .85, 1.7, .1);
  return root;
};
BUILDERS['helm-hades'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var holder = c.grp(root, 0, 1.08, 0); holder.scale.setScalar(2.15);
  var ghostHead = humanHead(c, { skin: 0x1a1626, eyeColor: 0xc9a8ff, eyeGlow: true });
  holder.add(ghostHead);
  helmet(c, ghostHead, { color: 0x6a6080, crestColor: 0x3a2a5e });
  var smoke = c.grp(root, 0, .45, 0);
  for (var i = 0; i < 6; i++) {
    var a = i / 6 * Math.PI * 2;
    c.ell(smoke, c.mat(0x6a5a8e, { rough: 1, opacity: .35 }), Math.cos(a) * .34, c.rng() * .3, Math.sin(a) * .3, .26, .18, .24);
  }
  c.bob(holder, .07, 1.7, 0); c.sway(holder, 'y', .28, .85, 0);
  c.anim.push(function (t) { smoke.rotation.y = -t * .5; });
  c.parts.head = ghostHead; c.parts.aura = smoke;
  c.particles(root, 42, 0x9b6dd6, .04, .65, 2.0, .15);
  return root;
};

/* ---- Fusion ---- */
BUILDERS['naga-aether'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var scale = c.mat(0x3e6e7a, { rough: .42, metal: .22, tex: 'scale', emissive: 0x123a42, ei: .6 });
  var scaleD = c.mat(0x2a4e5c, { rough: .48, metal: .2 });
  var belly = c.mat(0x8fb4c0, { rough: .6 });
  var body = c.tube(root, [[0, .18, .30], [.16, .62, .12], [-.18, 1.05, -.02], [.10, 1.48, -.10], [.42, 1.82, -.14]],
    .30, .155, scale, 40, .14);
  var tail = c.tube(root, [[-.05, .22, .34], [-.62, .14, .62], [-1.0, .12, .18], [-.78, .16, -.34], [-.30, .30, -.48]],
    .17, .035, scale, 34);
  c.m(root, c.g.cone, belly, -.24, .40, -.50, .13, .36, .05, .5, 0, -.7);          // tail spade
  var curve = body.userData.curve;
  for (var i = 2; i <= 11; i++) { // back spikes + belly plates
    var t = i / 13, p = curve.getPointAt(t);
    c.m(root, c.g.cone, c.mat(0xe8dcc0, { rough: .45 }), p.x, p.y + .24 - t * .08, p.z - .16, .05, .24 - t * .08, .05, -.55);
    c.ell(root, belly, p.x, p.y - .10, p.z + .15 - t * .05, .11 - t * .04, .06, .05, .3);
  }
  attachWings(c, root, 1.42, -.18, function (s) {
    var w = membraneWing(c, s, { span: 1.5, color: 0x4a7a8e, bone: 0x243e4a, emissive: 0x2a5e7a, opacity: .96 });
    return w;
  }, .15, 2.3, .30);
  [-1, 1].forEach(function (s) { // clawed arms + gripping legs
    var arm = c.grp(root, s * .30, 1.34, .06); arm.rotation.set(-.55, 0, s * .8);
    c.seg(arm, 0, 0, 0, s * .04, -.42, .02, .085, .062, scale);
    var fo = c.grp(arm, s * .04, -.42, .02); fo.rotation.x = -1.05;
    c.seg(fo, 0, 0, 0, 0, -.36, .02, .058, .042, scale);
    for (var f = 0; f < 3; f++)
      c.m(fo, c.g.cone, c.mat(0xe8dcc0, { rough: .45 }), (f - 1) * .07, -.46, .06, .026, .18, .026, 2.5);
    c.seg(root, s * .30, .42, .30, s * .52, .16, .48, .115, .075, scale);
    for (var k = 0; k < 3; k++)
      c.m(root, c.g.cone, c.mat(0xe8dcc0, { rough: .45 }), s * .54 + (k - 1) * .08, .07, .62, .028, .18, .028, 2.0);
  });
  var head = serpentHead(c, { color: 0x457888, belly: 0xc9b8d8, w: .21, horns: true, fins: true,
    finColor: 0x6ea8bc, noseHorn: true, eyeColor: 0xc9a8ff, jawOpen: .42 });
  head.position.set(.58, 1.98, -.10); head.rotation.set(.28, .45, -.05); head.scale.setScalar(1.15);
  root.add(head);
  c.ell(root, c.mat(0xc9a8ff, { emissive: 0x8b3dff, ei: 2.2, rough: .2 }), .02, 1.30, .20, .09, .13, .06, .3); // aether crystal
  c.parts.head = head; c.parts.tail = tail;
  c.bob(root, .045, 2.1, 0); c.sway(head, 'y', .10, .9, 0);
  c.particles(root, 70, 0xc9a8ff, .05, .95, 2.3, .1);
  return root;
};
BUILDERS['griffin-badai'] = function (c) {
  var q = quadruped(c, { color: 0xb8925e, color2: 0x9a7848, bodyY: .84, len: 1.02, girth: .31,
    neckAngle: -.62, headAngle: .68, claws: true, tailLen: .58, tailTuft: 0x6e5230,
    head: { color: 0xe8e2d4, muzzle: .10, w: .16, ears: false, eyeColor: 0xffb84a, eyeGlow: true } });
  // eagle beak over the muzzle
  c.m(q.head, c.g.cone, c.mat(0xe8a83c, { rough: .4 }), 0, -.03, .30, .075, .30, .09, 1.95);
  c.m(q.head, c.g.cone, c.mat(0xc98a2e, { rough: .45 }), 0, -.13, .24, .052, .18, .06, 2.35);
  for (var i = 0; i < 6; i++) // white head feather crest
    c.ell(q.head, c.mat(0xf2ecdc, { rough: .9 }), (i - 2.5) * .045, .16, -.10 - Math.abs(i - 2.5) * .02,
      .028, .15, .05, -.7, 0, (i - 2.5) * -.22);
  [-1, 1].forEach(function (s) { // front talon feet (over paws)
    for (var k = -1; k <= 1; k++)
      c.m(q.group, c.g.cone, c.mat(0x2e2622, { rough: .45 }), s * .20 + k * .06, .04, .62, .02, .15, .02, 2.15, k * .5);
  });
  attachWings(c, q.body, .30, -.04, function (s) {
    return featherWing(c, s, { span: 1.38, color: 0x8a7a68, color2: 0x5e5244 });
  }, .20, 2.6, .44);
  var bolt = lightningBolt(c, { h: .6, color: 0xd8ecff });
  bolt.position.set(.75, 1.55, .2); bolt.rotation.z = .3; q.group.add(bolt);
  c.parts.head = q.head; c.parts.tail = q.tail;
  c.bob(q.group, .04, 2.6, 0);
  c.particles(q.group, 44, 0xbfe4ff, .04, .9, 2.0, .2);
  return q.group;
};
BUILDERS['hydra-api'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var scale = c.mat(0x3e5e4a, { rough: .46, metal: .12, tex: 'scale', emissive: 0x2a1408, ei: .5 });
  var scaleD = c.mat(0x2c4636, { rough: .52 });
  c.ell(root, scale, 0, .42, -.15, .52, .44, .58);                                // bulky body mass
  c.ell(root, scaleD, 0, .30, .18, .44, .34, .42);
  var coil = c.tube(root, [[-.4, .22, .3], [-.78, .14, -.1], [-.45, .12, -.62], [.25, .14, -.78], [.72, .20, -.4]],
    .17, .05, scale, 34);
  [-1, 1].forEach(function (s) { // stubby clawed legs
    c.seg(root, s * .38, .48, .22, s * .56, .14, .38, .11, .075, scaleD);
    for (var k = 0; k < 3; k++)
      c.m(root, c.g.cone, c.mat(0xe8dcc0, { rough: .45 }), s * .58 + (k - 1) * .07, .06, .52, .026, .15, .026, 2.0);
  });
  var heads = [], necks = [];
  var spots = [[0, 1.95, .05, 1.05], [-.48, 1.68, -.02, .92], [.48, 1.72, -.02, .92], [-.78, 1.30, -.18, .8], [.80, 1.34, -.18, .8]];
  spots.forEach(function (sp, i) {
    var neckG = c.grp(root, sp[0] * .35, .72, sp[2] - .05);
    c.tube(neckG, [[0, 0, 0], [sp[0] * .45, (sp[1] - .72) * .55, .06], [sp[0] * .68, sp[1] - .80, .10]],
      .115, .07, i % 2 ? scaleD : scale, 22, .1);
    for (var j = 0; j < 3; j++)
      c.m(neckG, c.g.cone, c.mat(0xd8c9a0, { rough: .5 }), sp[0] * (.2 + j * .22), .3 + j * (sp[1] - .9) * .3, -.08,
        .035, .15, .035, -.5);
    var hd = serpentHead(c, { color: 0x466e54, belly: 0xd8b878, w: .17, horns: i === 0,
      eyeColor: 0xff9a2e, jawOpen: .5 });
    hd.position.set(sp[0] * .70, sp[1] - .72, .14);
    hd.rotation.set(.30, sp[0] * .55, 0); hd.scale.setScalar(sp[3]);
    neckG.add(hd); heads.push(hd); necks.push(neckG);
    var flame = c.ell(hd, c.mat(0xff7a26, { basic: true, emissive: 0xff7a26, ei: 1.8, opacity: .85 }),
      0, -.10, .42, .055, .04, .10);
    (function (g2, k, fl) {
      c.anim.push(function (t) {
        g2.rotation.x = Math.sin(t * 1.8 + k * 1.35) * .075;
        g2.rotation.y = Math.cos(t * 1.5 + k * 1.9) * .09;
        var s2 = 1 + Math.sin(t * 11 + k * 2.4) * .3;
        fl.scale.set(.055 * s2, .04 * s2, .10 * (1 + Math.sin(t * 9 + k) * .25));
      });
    })(neckG, i, flame);
  });
  c.parts.head = heads[0]; c.parts.heads = heads; c.parts.tentacles = necks; c.parts.tail = coil;
  c.particles(root, 64, 0xff9a3c, .05, .95, 2.2, .1);
  return root;
};
BUILDERS['leviathan-es'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var ice = c.mat(0xa8d4e4, { rough: .32, metal: .1, emissive: 0x2a5e7a, ei: .55 });
  var iceD = c.mat(0x6ea8c4, { rough: .38, emissive: 0x1c4258, ei: .5 });
  var body = c.tube(root, [[-.55, .16, .55], [.30, .20, .30], [.52, .62, -.05], [.05, 1.15, -.18],
    [-.30, 1.62, -.05], [-.05, 2.0, .12]], .24, .14, ice, 44, .12);
  var curve = body.userData.curve;
  for (var i = 2; i <= 12; i++) { // ice crystal spines
    var t = i / 14, p = curve.getPointAt(t);
    c.m(root, c.g.octa, c.mat(0xd8f2fc, { rough: .18, emissive: 0x6ec4e8, ei: 1.0, opacity: .94 }),
      p.x, p.y + .22 - t * .06, p.z - .14, .055, .20 - t * .06, .055, -.4, 0, (i % 2 ? .18 : -.18));
    c.ell(root, c.mat(0xd8ecf6, { rough: .5 }), p.x, p.y - .12, p.z + .13 - t * .04, .10 - t * .03, .05, .045, .3);
  }
  [-1, 1].forEach(function (s) { // side fins
    c.shape(root, [[0, .12], [s * .42, .30], [s * .36, .0], [s * .46, -.30], [0, -.20]],
      c.mat(0x8ecce4, { rough: .4, side: 1, opacity: .9, emissive: 0x2a5e7a, ei: .5 }), s * .34, .78, -.08, 0, s * .5, s * .2);
  });
  var head = serpentHead(c, { color: 0xb8deee, belly: 0xeaf6fc, w: .20, horns: true, hornColor: 0xeaf6fc,
    fins: true, finColor: 0x8ecce4, eyeColor: 0x54c8ff, jawOpen: .48 });
  head.position.set(.02, 2.12, .20); head.rotation.set(.34, .30, 0); head.scale.setScalar(1.1);
  root.add(head);
  for (var j = 0; j < 7; j++) { // ice shards at base
    var a = j / 7 * Math.PI * 2;
    c.m(root, c.g.octa, c.mat(0xc9ecfa, { rough: .2, emissive: 0x54a8cc, ei: .8, opacity: .95 }),
      Math.cos(a) * .62, .16, Math.sin(a) * .55 + .1, .09, .30 + (j % 3) * .1, .09, Math.sin(a) * .3, 0, -Math.cos(a) * .3);
  }
  var wb = waveBase(c, { color: 0x2a6e8e }); wb.scale.setScalar(.9); root.add(wb);
  c.parts.head = head; c.parts.tail = body;
  c.bob(root, .04, 1.7, 0); c.sway(head, 'y', .12, .8, 0);
  c.particles(root, 56, 0xbfeaff, .045, .9, 2.3, .1);
  return root;
};
BUILDERS['ksatria-eclipse'] = function (c) {
  var h = setHumanParts(c, humanoid(c, { skin: 0x8a7a72, armor: 0x2c2c38, cloth: 0x1c1c26, skirt: 'pteruges',
    skirtColor: 0x24242f, greaves: 0x343442, cape: 0x14141f, pauldron: 0x3a3a4c, bulk: 1.18, legStance: .20,
    pose: { armL: [.42, -.35, -.55], armR: [.30, -.55, -.35] } }));
  // full helm with glowing visor slit + plume
  var helmM = c.mat(0x343442, { rough: .3, metal: .88 });
  c.ell(h.head, helmM, 0, .03, -.01, .185, .225, .195);
  c.ell(h.head, c.mat(0x0c0c14, { rough: .6 }), 0, -.06, .115, .125, .14, .09);
  c.m(h.head, c.g.box, c.mat(0xffc83c, { basic: true, emissive: 0xff9a1a, ei: 2.2 }), 0, .015, .185, .17, .022, .02);
  for (var i = 0; i < 4; i++)
    c.m(h.head, c.g.box, c.mat(0x14141c, { rough: .6 }), -.045 + i * .03, -.13, .175, .014, .09, .015);
  for (var j = 0; j < 9; j++) {
    var a = (j / 8 - .5) * 2.4;
    c.ell(h.head, c.mat(0x8a2e3e, { rough: .9 }), 0, .26 - Math.abs(j - 4) * .018, -Math.sin(a) * .16,
      .03, .13, .07, a * .8);
  }
  // eclipse halo behind head: dark disc + gold corona ring
  var halo = c.grp(h.torso, 0, .88, -.30);
  c.m(halo, c.g.disc, c.mat(0x0c0c16, { rough: .5 }), 0, 0, 0, .34, .34, .34, Math.PI / 2).scale.set(.34, .05, .34);
  c.m(halo, c.g.torThin, c.mat(0xffc83c, { basic: true, emissive: 0xff9a1a, ei: 1.8 }), 0, 0, .01, .36, .36, .36);
  for (var k = 0; k < 12; k++) {
    var a2 = k / 12 * Math.PI * 2;
    c.m(halo, c.g.cone, c.mat(0xffb84a, { basic: true, emissive: 0xff9a1a, ei: 1.4, opacity: .9 }),
      Math.cos(a2) * .42, Math.sin(a2) * .42, 0, .028, .13, .028, 0, 0, a2 - Math.PI / 2);
  }
  c.anim.push(function (t) { halo.rotation.z = t * .35; });
  var sw = sword(c, { len: 1.25, blade: 0xe8ecf4, guard: 0xc9973f, glow: 0x6a4ab8 });
  sw.position.set(0, -.05, .03); sw.rotation.x = 2.85; h.armR.hd.add(sw);         // point-down greatsword
  var sh = shield(c, { r: .40, color: 0x2c2c38, rim: 0xc9973f, boss: 0x14141f, emblem: 0xffc83c });
  sh.position.set(-.16, -.27, .27); sh.rotation.set(.95, -.25, 0); h.armL.el.add(sh);
  c.parts.weapon = sw; c.parts.shield = sh; c.parts.aura = halo;
  c.particles(h.group, 40, 0xc9a8ff, .04, .7, 2.1, .15);
  return h.group;
};
BUILDERS['titan-aether'] = function (c) {
  var root = c.grp(null, 0, 0, 0);
  var rock = c.mat(0x5e5a62, { rough: .95, flat: true, tex: 'stone' });
  var rockD = c.mat(0x44424c, { rough: .97, flat: true, tex: 'stone' });
  var glowM = c.mat(0x6fe3ff, { basic: true, emissive: 0x2ea8d8, ei: 2 });
  var titan = c.grp(root, 0, 0, 0);
  [-1, 1].forEach(function (s) { // massive legs
    c.m(titan, c.g.dode, rock, s * .30, .78, 0, .30, .42, .32);
    c.m(titan, c.g.dode, rockD, s * .34, .34, .03, .26, .36, .28);
    c.m(titan, c.g.dode, rock, s * .35, .08, .10, .27, .11, .36);
    for (var k = 0; k < 3; k++)
      c.m(titan, c.g.octa, glowM, s * .34 + (k - 1) * .09, .52 - k * .16, .26, .022, .09, .022, .5, 0, (k - 1) * .4);
  });
  var torso = c.grp(titan, 0, 1.06, 0);
  c.m(torso, c.g.dode, rock, 0, .34, 0, .56, .52, .42);
  c.m(torso, c.g.dode, rockD, 0, -.08, .02, .44, .30, .36);
  [-1, 1].forEach(function (s) {
    c.m(torso, c.g.dode, rock, s * .34, .52, .14, .28, .30, .24);                  // pecs/shoulders mass
    c.m(torso, c.g.octa, glowM, s * .30, .30, .34, .03, .16, .03, .4, 0, s * .5);  // glowing cracks
    c.m(torso, c.g.octa, glowM, s * .12, .02, .36, .025, .13, .025, .3, 0, -s * .6);
  });
  var core = c.ell(torso, c.mat(0x9feaff, { emissive: 0x2ea8d8, ei: 2.6, rough: .15 }), 0, .34, .36, .11, .15, .07);
  c.anim.push(function (t) { var s2 = 1 + Math.sin(t * 2.2) * .16; core.scale.set(.11 * s2, .15 * s2, .07); });
  for (var i = 0; i < 5; i++) // crystal spines on back
    c.m(torso, c.g.octa, c.mat(0x8ad8f2, { rough: .25, emissive: 0x2ea8d8, ei: 1.2, opacity: .95 }),
      (i - 2) * .16, .78 - Math.abs(i - 2) * .07, -.30, .07, .30 - Math.abs(i - 2) * .05, .07, -.45, 0, (i - 2) * .22);
  var arms = {};
  [-1, 1].forEach(function (s) {
    var sh = c.grp(torso, s * .62, .58, 0);
    c.m(sh, c.g.dode, rockD, s * .06, .02, 0, .30, .28, .30);                      // boulder pauldron
    c.m(sh, c.g.dode, rock, s * .10, -.34, .02, .22, .34, .23);
    var el = c.grp(sh, s * .12, -.62, .03); el.rotation.x = -.35;
    c.m(el, c.g.dode, rockD, 0, -.26, .02, .24, .32, .25);
    c.m(el, c.g.dode, rock, 0, -.62, .06, .26, .24, .28);                          // huge fist
    for (var f = 0; f < 4; f++)
      c.m(el, c.g.dode, rockD, -.14 + f * .09, -.80, .14, .055, .09, .07);
    c.m(el, c.g.octa, glowM, s * .16, -.30, .20, .025, .14, .025, .4, 0, s * .4);
    sh.rotation.z = s * .22;
    arms[s < 0 ? 'L' : 'R'] = sh;
    c.sway(sh, 'x', .05, 1.4, s);
  });
  var head = c.grp(torso, 0, .98, .04);
  c.m(head, c.g.dode, rockD, 0, 0, 0, .21, .23, .22);
  c.m(head, c.g.dode, rock, 0, .13, .06, .22, .10, .18);                           // heavy brow
  c.m(head, c.g.dode, rock, 0, -.17, .08, .15, .10, .14);                          // jaw
  eyes(c, head, 0x6fe3ff, .075, .015, .185, .028, true);
  for (var j = 0; j < 4; j++)
    c.m(head, c.g.octa, c.mat(0x8ad8f2, { rough: .25, emissive: 0x2ea8d8, ei: 1.1 }),
      (j - 1.5) * .09, .26, -.06, .04, .17 - Math.abs(j - 1.5) * .03, .04, -.35, 0, (j - 1.5) * .25);
  c.parts.head = head; c.parts.armL = arms.L; c.parts.armR = arms.R; c.parts.torso = torso;
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) {
    titan.position.y = Math.sin(t * 1.3 + ph) * .02;
    torso.rotation.x = Math.sin(t * 1.3 + ph) * .018;
    head.rotation.y = Math.sin(t * .45 + ph) * .14;
  });
  c.particles(root, 58, 0x6fe3ff, .05, .95, 2.5, .1);
  return root;
};

/* ================= registry / API ================= */
// slug -> [rarity, faction] (mirrors data.js; data.js wins when loaded)
var META = {
  'sprite-petir': ['Common', 'Olympus'], 'prajurit-perunggu': ['Common', 'Olympus'],
  'pemanah-api': ['Rare', 'Olympus'], 'pegasus': ['Rare', 'Olympus'],
  'minotaur-muda': ['Rare', 'Olympus'], 'hercules': ['Epic', 'Olympus'],
  'achilles': ['Epic', 'Olympus'], 'athena': ['Epic', 'Olympus'],
  'phoenix': ['Legendary', 'Olympus'], 'zeus': ['Legendary', 'Olympus'],
  'petir-olympus': ['Rare', 'Olympus'], 'aegis': ['Epic', 'Olympus'],
  'nelayan-tombak': ['Common', 'Sea'], 'kepiting-karang': ['Common', 'Sea'],
  'siren': ['Rare', 'Sea'], 'hippocampus': ['Rare', 'Sea'], 'nereid': ['Rare', 'Sea'],
  'scylla': ['Epic', 'Sea'], 'triton': ['Epic', 'Sea'], 'charybdis': ['Epic', 'Sea'],
  'kraken': ['Legendary', 'Sea'], 'poseidon': ['Legendary', 'Sea'],
  'gelombang-pasang': ['Rare', 'Sea'], 'trisula-poseidon': ['Epic', 'Sea'],
  'roh-pengembara': ['Common', 'Underworld'], 'prajurit-tulang': ['Common', 'Underworld'],
  'anjing-kubur': ['Common', 'Underworld'], 'harpy': ['Rare', 'Underworld'],
  'gorgon-muda': ['Rare', 'Underworld'], 'strix': ['Rare', 'Underworld'],
  'charon': ['Epic', 'Underworld'], 'thanatos': ['Epic', 'Underworld'],
  'medusa': ['Legendary', 'Underworld'], 'cerberus': ['Legendary', 'Underworld'],
  'hades': ['Legendary', 'Underworld'], 'kabut-styx': ['Rare', 'Underworld'],
  'helm-hades': ['Epic', 'Underworld'],
  'naga-aether': ['Legendary', 'Fusion'], 'griffin-badai': ['Epic', 'Fusion'],
  'hydra-api': ['Legendary', 'Fusion'], 'leviathan-es': ['Epic', 'Fusion'],
  'ksatria-eclipse': ['Epic', 'Fusion'], 'titan-aether': ['Legendary', 'Fusion']
};
var RARITY_SCALE = { Common: .78, Rare: .95, Epic: 1.18, Legendary: 1.45 };
var RARITY_COLOR = { Common: 0xb8bcc4, Rare: 0x4aa8e8, Epic: 0xc94f6d, Legendary: 0xffc83c };
var FACTION_COLOR = { Olympus: 0xf2b33d, Sea: 0x3fa7d6, Underworld: 0x9b6dd6, Fusion: 0xff7ad9 };

function buildModel(cardId, THREE) {
  if (!THREE && typeof globalThis !== 'undefined') THREE = globalThis.THREE;
  if (!THREE) throw new Error('buildModel(cardId, THREE): THREE is required');
  var id = String(cardId || '').toLowerCase().trim();
  var meta = META[id];
  var dataCard = null;
  if (typeof window !== 'undefined' && window.AD && window.AD.DATA && window.AD.DATA.bySlug)
    dataCard = window.AD.DATA.bySlug[id];
  var rarity = (dataCard && dataCard.rarity) || (meta && meta[0]) || 'Rare';
  var faction = (dataCard && dataCard.faction) || (meta && meta[1]) || 'Olympus';
  var seed = 7;
  for (var i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) % 2147483646;
  var c = makeCtx(THREE, seed + 11);
  var builder = BUILDERS[id];
  var inner;
  if (builder) inner = builder(c);
  else { // unknown id: honest fallback wisp, never a crash
    if (typeof console !== 'undefined') console.warn('[models] unknown card id "' + id + '", using fallback wisp');
    inner = BUILDERS['roh-pengembara'](c);
  }
  var root = new THREE.Group();
  root.name = 'model:' + id;
  root.add(inner);
  // rarity aura ring at base (faction-tinted inner ring)
  var aura = new THREE.Group();
  var ring = new THREE.Mesh(G(THREE).torThin, mat(THREE, RARITY_COLOR[rarity] || 0xffffff,
    { basic: true, emissive: RARITY_COLOR[rarity] || 0xffffff, ei: 1.2, opacity: .75 }));
  ring.rotation.x = Math.PI / 2; ring.scale.set(.62, .62, .62); ring.position.y = .035; ring.castShadow = false;
  var ring2 = new THREE.Mesh(G(THREE).torThin, mat(THREE, FACTION_COLOR[faction] || 0xffffff,
    { basic: true, emissive: FACTION_COLOR[faction] || 0xffffff, ei: 1.0, opacity: .5 }));
  ring2.rotation.x = Math.PI / 2; ring2.scale.set(.5, .5, .5); ring2.position.y = .05; ring2.castShadow = false;
  aura.add(ring); aura.add(ring2); root.add(aura);
  c.parts.aura = c.parts.aura || aura;
  c.parts.inner = inner;
  var scale = RARITY_SCALE[rarity] || 1;
  if (faction === 'Fusion') scale *= 1.09;
  if (id === 'titan-aether') scale *= 1.12;
  root.scale.setScalar(scale);
  var meshes = 0, triangles = 0;
  root.traverse(function (o) {
    if (o.isMesh || o.isPoints) meshes++;
    if (o.isMesh && o.geometry) {
      var g = o.geometry;
      triangles += Math.round((g.index ? g.index.count : g.attributes.position.count) / 3);
    }
  });
  // compatibility aliases (models3d-style consumers: parts.arms/wings/tails, stats)
  c.parts.arms = [c.parts.armL, c.parts.armR].filter(Boolean);
  c.parts.wings = [c.parts.wingL, c.parts.wingR].filter(Boolean);
  c.parts.tails = c.parts.tail ? [c.parts.tail] : [];
  c.parts.body = inner; c.parts.chest = c.parts.torso || inner;
  var anim = c.anim;
  root.userData = {
    cardId: id, slug: id, rarity: rarity, faction: faction,
    parts: c.parts,
    idle: function (t) {
      for (var k = 0; k < anim.length; k++) anim[k](t);
      ring.rotation.z = t * .8; ring2.rotation.z = -t * 1.15;
      var pulse = .62 * (1 + Math.sin(t * 2.4) * .03);
      ring.scale.set(pulse, pulse, pulse);
    },
    meta: { id: id, rarity: rarity, faction: faction, scale: scale,
      height: 2.0 * scale, meshes: meshes, drawCalls: meshes, triangles: triangles },
    stats: { meshes: meshes, triangles: triangles }
  };
  return root;
}

function animateModel(root, t, attackT, mode) {
  if (!root || !root.userData) return;
  if (root.userData.idle) root.userData.idle(t);
  var inner = root.userData.parts && root.userData.parts.inner;
  if (inner && mode === 'attack' && attackT != null) {
    var k = Math.sin(Math.min(1, Math.max(0, attackT)) * Math.PI);
    inner.position.z = k * .38; inner.rotation.x = k * .16;
  } else if (inner) { inner.position.z = 0; inner.rotation.x = 0; }
}
return {
  buildModel: buildModel,
  animateModel: animateModel,
  MODEL_IDS: Object.keys(META),
  META: META,
  RARITY_SCALE: RARITY_SCALE,
  RARITY_COLOR: RARITY_COLOR,
  FACTION_COLOR: FACTION_COLOR,
  _cacheStats: function () {
    return { materials: Object.keys(MATC).length, geometries: Object.keys(GEOC).length };
  }
};
});
