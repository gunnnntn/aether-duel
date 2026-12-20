# Aether Duel — Arena Theme System (all mythology factions)

Code: `game/src/mythology-arenas.js`, layered on `game/src/arenas.js`.
`arenas.js` still owns the deck, lanes, crystals, pillars, braziers, sky,
lights and the five Greek/neutral arenas. This module adds the seven
expansion-faction arenas as (1) palette objects in the exact `arenas.js`
`ARENAS` field shape and (2) a dressing overlay (props, pillar motifs,
backdrop, particles) built on top of the base arena.

Ids, names, unlock strings and palettes are taken from the specs already
declared in `myth-norse-egypt-japan.js` and `myth-celtic-meso-slavic-poly.js`
— one source of truth per arena, no competing redefinition.

## Arena list (12) and unlock order

| # | id | name | faction | unlock |
|---|----|------|---------|--------|
| 1 | `sunset` | Batu Melayang Senja | neutral | Arena awal |
| 2 | `olympus` | Kuil Langit Olympus | Olympus | Menang melawan kubu Olympus |
| 3 | `sea` | Laut Dalam | Sea (Laut) | Menang melawan kubu Laut |
| 4 | `underworld` | Dunia Bawah Styx | Underworld (Dunia Bawah) | Menang melawan kubu Dunia Bawah |
| 5 | `asgard` | Jembatan Bifrost Asgard | Norse | Menang melawan kubu Norse |
| 6 | `nil` | Tepi Nil & Piramida | Egyptian (Mesir) | Menang melawan kubu Mesir |
| 7 | `sakura` | Kuil Sakura | Japanese (Jepang) | Menang melawan kubu Jepang |
| 8 | `celtic` | Lingkaran Batu Berkabut | Celtic | Menang melawan kubu Celtic |
| 9 | `mesopotamian` | Gerbang Ziggurat Lapis | Mesopotamian | Menang melawan kubu Mesopotamia |
| 10 | `slavic` | Hutan Pinus Bersalju | Slavic | Menang melawan kubu Slavic |
| 11 | `polynesian` | Laguna Vulkanik | Polynesian | Menang melawan kubu Polinesia |
| 12 | `volcano` | Vulkanik Obsidian | Fusion (boss Kael) | Menang melawan boss fusion Kael |

Order rationale: the existing Greek ladder (1–4) is untouched so saved
progress keeps its meaning; the seven faction arenas follow in expansion
order; `volcano` stays last so the Kael finale is never demoted.
`AD.ARENA_ORDER` / `AD.FACTION_ARENA` export this mapping
(`Fusion -> volcano`, every other faction -> its own arena).

## Integration (coordinator)

```html
<script src="src/arenas.js"></script>
<script src="src/mythology-arenas.js"></script>  <!-- after arenas.js -->
```

```js
// Registration is automatic on load (and idempotent):
AD.registerMythologyArenas(AD);        // merges into AD.ARENAS / AD.ARENA_LIST
const arena = AD.buildMythologyArena('asgard', THREE); // dressed arena
// …or the plain base arena, now also valid for the seven new ids:
const plain = AD.buildArena('asgard', THREE);
```

`buildMythologyArena` returns the **same object shape** as `buildArena`
(`{id,name,group,lights,fog,lanes,slotPositions,crystals,pillars,floorY,
stripY,setCrystalHP,update,dispose}`) plus `{faction, theme, overlay,
stats()}`. `update`/`dispose` wrap the base ones. Greek/neutral/unknown ids
delegate to `buildArena` untouched, so `main.js` can route every arena id
through `buildMythologyArena` with no other change. The coordinator still
needs to add the seven ids to `data.js` `ARENAS` (menu/unlock UI) — that
file is outside this module's scope.

## Per-arena theme

Palette fields per arena: `sky{low,mid,top,sunDir,sunCol}`, `fog`, `hemi`,
`sun`, `fill`, `stone{h,s,l}`, `marble`, `rock{h,s,l}`, `trim`,
`trimEmissive`, `rune`, `heart`, `heartEmissive`, `flame`, `flameLight`,
`clouds`, `cloudOpacity`, `ambient`, `pillarH`, optional `lintel`.
Overlay-only fields: `faction`, `motif`, `backdrop`, `particle{color,count,
size,fall,opacity}`, `laneFrame`, `props[]`.

| arena | palette identity | pillar motif | rim props | backdrop (z ≤ −26) | particles |
|-------|------------------|--------------|-----------|--------------------|-----------|
| asgard | steel blue, aurora teal flame | knotwork bands + snow caps | snow pines, snow drifts | 3-band Bifrost arc + aurora ribbons | snowfall 180 |
| nil | sandstone/gold, brightest floor | lotus capital flare + gold bands | papyrus clusters, sand drifts | pyramids + winged sun disc on lintel | dust motes 120 |
| sakura | dusk rose, vermilion trim | vermilion bands, torii lintel dressing | sakura trees, stone lanterns, bamboo | shrine-roof silhouettes | falling petals 200 |
| celtic | mist green, bronze | moss caps (abstract spiral, no ogham text) | dark canopy trees, standing stones | monolith ring + low mist ring | wisps 150 |
| mesopotamian | dusk amber, lapis trim | lapis bands + stepped capital (abstract wedge band, no readable cuneiform) | date palms | stepped ziggurat + gate towers | embers 140 |
| slavic | winter blue, red trim | snow caps + red bands | snow pines, snow drifts | pine ring + izba silhouette (lit window) | snowfall 220 |
| polynesian | lagoon teal, lava heart | smooth basalt collar (no sacred carving copied) | palms | basalt columns, volcano + glowing lagoon ring | sea spray 160 |

Respectful-depiction notes carried from the faction specs: no readable
sacred/historical script baked into geometry (Celtic spiral and
Mesopotamian wedge bands are abstract), no copied Polynesian carving,
torii/shrine forms are generic architecture, no deity figures in props.

## Pillars integrated with the floor

The base pillar system is reused, not duplicated: three mirrored pairs
(back ±6.4/−7.7, side-back ±9.8/−3.2, broken side-front ±10.0/+1.8) plus
the brazier pair (±8.9/+5.2), each on a two-step plinth whose bottom step
is sunk 0.14 into the floor (top steps y 0.41 / 0.71), torus base moulding,
and a baked radial contact-shadow (AO) disc — so nothing reads as floating,
including at the nonagon rim.

The overlay follows the identical seating language for every added prop:
same sunk two-step plinth, same AO disc recipe, prop base at plinth top
y = 0.71. Pillar dressing hugs the shaft (bands at 30 %/72 % height,
radius interpolated 0.46→0.38 + 0.035) and capital treatments sit on the
existing capital slab (`0.82 + h·pillarH + 0.60`). Floor props keep
|x| ≥ 7.4 — lane strips end at |x| = 6.85 — so nothing stands in a lane or
in front of a crystal. This is machine-checked (see Verification).

## Lane readability — Api / Es / Badai

Invariants in every arena, owned by `arenas.js` and never themed:
lane x −4.9 / 0 / +4.9; colours Api `0xff6a26`, Es `0x3ec6e0`,
Badai `0xb478ff`; emissive lane edges, slot rings, arrows, name sprites,
crystal colours and HP labels identical. Arena identity comes from sky,
fog, masonry tint, trim, heart/flame colour and props — never from lane
colour, so readability and balance cannot drift with arena choice.

The one real risk is bright floors washing out the strip (Nil sandstone
`stone.l = 52`, Slavic snow accents), especially Es cyan. Mitigation: the
overlay adds a dark outline frame under each lane strip (4.16 × 12.86,
top y = 0.145, i.e. 0.125 below the strip top 0.27 — the strip itself is
never covered, only a 0.13 border shows). Frame opacity (`laneFrame`) is
per-arena: Nil 0.46 and Slavic 0.42 (brightest), Celtic 0.30 (darkest),
0.34–0.38 elsewhere. `validateMythologyArenas()` enforces the rule
"bright stone ⇒ strong frame".

## Backdrop specification

- Placement: z ≤ −26 (behind opponent crystals at −6.55), mirrored about
  x = 0, front/camera side always open.
- Material: fog-tinted silhouette (`fog.color`), `flatShading`, no shadow
  cast/receive — backdrops read as distance, never compete with units.
- Sightline: heights capped so opponent crystal HP labels (y 4.55,
  z −5.45) stay against sky from the game camera (0, 11.8, 17.6 → lookAt
  0, 0.6, −2.2, fov 47), not against a dark silhouette.
- Exceptions that glow (Bifrost arc, aurora, lagoon ring, crater, izba
  window) are additive/emissive, translucent or small, and outside the
  lane columns' sightlines.

## Performance budget (measured, overlay only)

Budget: ≤ 80 extra meshes, ≤ 14 materials, **0 extra lights** (brazier and
crystal lights are reused), 1 `Points` cloud ≤ 220 particles, no per-frame
allocation in `update` (preallocated buffers, seeded RNG per arena id so
layout is deterministic).

| arena | overlay meshes | materials | particles | total arena meshes* |
|-------|---------------:|----------:|----------:|--------------------:|
| asgard | 57 | 13 | 180 | 346 |
| nil | 55 | 9 | 120 | 345 |
| sakura | 60 | 9 | 200 | 349 |
| celtic | 51 | 9 | 150 | 339 |
| mesopotamian | 75 | 9 | 140 | 363 |
| slavic | 63 | 9 | 220 | 349 |
| polynesian | 70 | 10 | 160 | 359 |

\* Base arena alone is ~288–293 meshes / 11 lights; overlay adds no lights.
`arena.stats()` returns the live counts. One deliberate correction: the
base particle cloud is coloured by hard-coded id in `arenas.js` (sea /
underworld, ember-orange otherwise), which would rain embers over Asgard,
Sakura, Celtic, Slavic and Polynesia — the overlay hides that cloud and
runs one correctly coloured cloud instead (snowfall/petals fall, the rest
rise). Nil keeps its base cloud sprites and adds dust motes.

## Verification

- `AD.validateMythologyArenas()` → `[]` (palette shape, particle/laneFrame
  budgets, bright-floor rule, faction mapping, 12-arena order with
  `sunset` first / `volcano` last).
- Node harness with stubbed THREE/document executing the real
  `arenas.js` + `mythology-arenas.js`: all 7 arenas build, `update(t)` and
  `setCrystalHP` run, lanes/slots identical to base (`api@-4.9 es@0
  badai@4.9`, player slots y 0.27), exactly one visible particle cloud per
  arena, registration idempotent (12 entries), Greek/unknown ids delegate.
- Lane-intrusion check over every shadow-casting overlay mesh: none inside
  the lane band except the lintel row at z = −7.7 (behind the crystals).
- Headless-Chromium render of all seven arenas with the vendored Three.js
  at the game camera: see coordinator QA screenshots (not committed here).
