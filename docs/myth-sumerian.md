# Aether Duel — Mythology Expansion: Sumerian

Module: `game/src/myth-sumerian.js` (plain script, browser `window.AD.MYTH_SUMERIAN`
+ Node `module.exports`, same convention as the other myth modules).
This expansion adds **only** these two files. No art was generated, no engine
file was touched, nothing was committed. Card art paths follow the existing
convention (`assets/art/<id>.jpg`, `assets/cards/<id>.jpg`) for the coordinator
to produce from the 2D specs below.

## Roster (8 = Common 2 / Rare 2 / Epic 2 / Legendary 2, 1 Spell + 1 Artefact)

| ID | Name | Rarity | Type | Cost | ATK/HP | Effect (fx) |
|---|---|---|---|---|---|---|
| `abgal-eridu` | Abgal Eridu | Common | Unit | 2 | 1/4 | Sembuhkan kristal 1 (`healCrystal`) |
| `air-abzu` | Air Abzu | Common | Spell | 2 | – | Sembuhkan kristal 2, tarik 1 kartu (`spellAbzu`*) |
| `huwawa` | Huwawa | Rare | Unit | 5 | 5/6 | Tujuh teror: musuh segaris −1 ATK (`sirenAura`) |
| `tiang-gelagah-eanna` | Tiang Gelagah Eanna | Rare | Artefact | 3 | – | Unit Sumeria +1 HP (`artEanna`*) |
| `enki` | Enki | Epic | Unit | 6 | 3/7 | Tarik 2 kartu, sembuhkan kristal 2 (`enkiAbzu`*) |
| `bilgames` | Bilgames | Epic | Unit | 6 | 6/6 | Damage ke kristal +2 (`crystalBonus`) |
| `inanna` | Inanna | Legendary | Unit | 8 | 5/7 | Turun ke Kur: bangkit sekali dengan 3 HP (`revive3`) |
| `enlil` | Enlil | Legendary | Unit | 8 | 6/8 | Badai Ekur: tarik 2 unit musuh ke jalurnya (`enlilWind`*) |

\* new fx key for the engine; nearest existing fallbacks until implemented:
`spellAbzu` → `healCrystal` (lose the draw), `artEanna` → `tritonBuff`
retargeted to Sumerian, `enkiAbzu` → `deathDraw`+`healCrystal` combined is
not expressible, so implement properly or drop to draw-only,
`enlilWind` → `pull` (1 unit instead of 2). Effect values below price the
full intended effect, so a fallback makes the card slightly weak, never broken.

Identity: control + sustain + lane displacement (Enlil wind, Huwawa aura),
card advantage (Enki, Abzu), one renown finisher (Bilgames), one
descent-and-return legendary (Inanna). No direct lane damage — that is
Ishtar/Zeus territory and keeps this set distinct.

## Anti-duplication vs the Mesopotamian set

The existing Mesopotamian set (`myth-celtic-meso-slavic-poly.js`) already has
Gilgamesh + Ishtar (Legendary), Enkidu, Pazuzu, lamassu, scorpion-men,
Tablet of Destinies and the Utnapishtim flood. This Sumerian set therefore
uses the **earlier Sumerian names, episodes and iconography**, with different
mechanics:

- **Inanna ≠ Ishtar card**: Sumerian Descent through seven gates + return
  (`revive3`), reed-gatepost emblem, lion at foot — vs Ishtar's star-arrow
  lane damage. 
- **Bilgames ≠ Gilgamesh card**: Sumerian name form, five Sumerian poems,
  young renown-seeking king, crystal damage — vs the Akkadian epic king's
  multi-attack. Epic here, Legendary there.
- **Huwawa** is the Sumerian spelling/form of Humbaba (not in the other set).
- Enlil, Enki, abgal, Abzu water and the Eanna gatepost have no counterpart
  in the Mesopotamian set; Enlil explicitly does **not** carry the Tablet of
  Destinies (that artefact stays Mesopotamian).

Hard deck rule exported as `UNIQUE_GROUPS`: a deck may contain only one of
`inanna`/`ishtar` and only one of `bilgames`/`gilgamesh`. The coordinator
must enforce this in the deckbuilder; without it the two era-versions could
stack, which is the one real duplication risk.

## Balance

Formula (blueprint): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10. Recomputed by
`validateExpansion()` in Node — returns `[]`, including a collision check
against the Celtic/Mesopotamian/Slavic/Polynesian and Norse/Egyptian/Japanese
catalogues.

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Abgal Eridu | 5.00 | 4.80 | 1.042 |
| Air Abzu | 4.60 | 4.80 | 0.958 |
| Huwawa | 11.20 | 11.10 | 1.009 |
| Tiang Gelagah Eanna | 6.30 | 6.90 | 0.913 |
| Enki | 12.80 | 13.20 | 0.970 |
| Bilgames | 12.80 | 13.20 | 0.970 |
| Inanna | 16.40 | 17.40 | 0.943 |
| Enlil | 16.40 | 17.40 | 0.943 |

Mean 0.968, min 0.913, max 1.042 — same shape as the base catalogue
(commons efficient, legendaries paying for game-shaping effects).
No AI-vs-AI simulation was run for this set; ratios are formula-checked
only. Watchlist for the engine sim: Enlil's 2-unit pull and Inanna's
revive are the two effects whose `effectValue` is least certain.

## Hero power, arena, voice, fusion

- **Hero power — Titah Enlil** (2 energy): geser 1 unit musuh ke jalur
  sebelahnya; tanpa unit musuh, tarik 1 kartu. Lane control with no damage,
  benchmarked against Zeus (3 dmg) / Poseidon (wave+heal) / Hades (token):
  comparable swing, useless when the enemy is already where it wants to be.
  Faction colour `#2f8f83` (reed/Abzu teal, distinct from Mesopotamian gold).
- **Arena — Eanna Uruk & Rawa Gelagah** (unlock: menang melawan kubu
  Sumeria): mudbrick + cone-mosaic (red/black/white clay cones) rim walls,
  looped reed gateposts framing the far crystals, canal + reed beds + date
  palms beyond the rim, whitewashed terrace temple small in the far
  background. Deliberately **not** the Mesopotamian set's lapis ziggurat
  gate. Palette fields match `arenas.js` exactly; pillars stay on the rim
  following the lanes, plinths sunk into the floor, never in a lane or
  before a crystal. Arena is visual only, no balance effect.
- **Voices** (`audio.js` `{f,t}` shape): Sumerian 139 Hz triangle;
  Inanna 247 triangle (bright commanding alto), Enlil 82 sawtooth
  (storm-wind bass), Enki 117 sine (calm counsellor), Bilgames 110 square
  (young king), Huwawa 73 sawtooth (flood-roar bass).
- **Fusion recipes** into the existing pool (no new fusion card):
  Naga Aether = Inanna + Phoenix (descent-and-return + rebirth);
  Titan Aether = Bilgames + Hercules (two renown-seeking hero-kings).
  Both `minCombinedCost 9`, `energyCost 1`.

## Canonical forms — research summary (2D + 3D must match)

Full per-card sheet is `RESEARCH` in the module (form/head/body/limbs/
clothing/weapons/symbols/colours/variants/limits/mustNotChange + `art2d`
composition). Key decisions:

- **Inanna**: horned cap, tiered flounced robe, eight-pointed Venus star,
  lion at her foot, looped reed gatepost (her earliest emblem, on the Uruk
  Vase). Robed warrior-queen only — the nude love aspect and bearded warrior
  aspect exist in ancient art and are **excluded**; never sexualised.
  Descent is shown as the **return** at dawn, not the corpse on a hook.
- **Enlil**: chief god of Nippur, wind/air/storm, Ekur "Mountain House".
  Iconography often represents him by the horned cap alone (up to seven
  superimposed horn pairs) rather than anthropomorphically; the card/model
  combine the enthroned statuette tradition with a multi-tier horned cap
  (3D caps visual tiers at 4 for readability, spec records 7) and visible
  wind ribbons. **No lightning bolt** — that would clone Zeus.
- **Enki**: bearded, horned cap, flounced robe, twin streams of water with
  fish flowing from his shoulders / a held vase (Adda seal tradition),
  goat-fish at his feet, E-abzu at Eridu. Counsellor, not trickster caricature.
- **Bilgames**: Sumerian name form; king of Uruk of the five Sumerian poems
  (Aga, Huwawa, Bull of Heaven, Netherworld, Death), son of Lugalbanda in
  Sumerian poetry. Beard, axe, cedar log, Uruk wall. Later Assyrian
  Master-of-Animals reliefs are not the source here.
- **Huwawa**: guardian of the Cedar Forest appointed by Enlil; Sumerian
  description is a dragon maw / lion grimace / flood chest, with seven
  terrors (auras/cloaks in later versions). Later clay masks render his face
  as one coiled line like entrails — the model layers that coil over the
  lion face. He pleads for his life in the Sumerian poem: guardian, not
  gore monster; no severed head.
- **Abgal**: one of the Seven Sages created by Enki, fish-like bringers of
  civilisation from the Abzu. Fish-cloak form with bucket + cone purifier
  comes from later Assyrian reliefs (flagged as such in the sheet); human
  face visible inside the fish hood. Generic and unnamed — not labelled
  Uanna/Adapa.
- **Air Abzu / Tiang Gelagah**: place/emblem spells, no deity portrait.
  Abzu is the subterranean sweet-water source (spring pool + reeds + fish),
  never ocean waves. The gatepost is abstract bound reeds with a looped
  top; **no fake cuneiform lettering** anywhere in art or arena.

General art rules (blueprint anti-slop): one clear subject/story moment,
correct anatomy/hands/weapons, one light source, restrained glow, varied
composition per card, text/numbers typeset by UI never baked into art.
`artFocus` per card is set so the UI crop does not chop the subject.

## 3D emergence

`buildModel(id, THREE)` returns a living procedural model per card
(base y=0, faces +Z, `userData.idle(t)`, `parts`, `meta`; lathe/ellipsoid/
tube/segment forms only, **no BoxGeometry**), matching the 2D spec:
fish cloak + bucket/cone (Abgal), rising twin streams + fish + reeds
(Air Abzu), lion/coiled face + 7 aura rings + cedars (Huwawa), reed
gatepost pair + cross-pole + offering vessel (Tiang Gelagah), horned cap +
flounced tiers + shoulder streams + goat-fish (Enki), axe + cedar log
(Bilgames), star + lion + reed posts + bow (Inanna), throne/dais +
multi-tier horned cap + wind ribbons (Enlil). Rarity scale Common 0.78 /
Rare 0.95 / Epic 1.18 / Legendary 1.45, legendary arrival cinematic per
blueprint. Verified in Node against `game/vendor/three.min.js`: all 8
models build and `idle(t)` runs (26–71 meshes each). Not visually
rendered/QC'd in a browser — coordinator should screenshot each model
against its 2D panel before shipping, per blueprint.

## Sources

Primary texts are cited by ETCSL number (Electronic Text Corpus of
Sumerian Literature, Oxford) as referenced in the secondary sources below:
*Inana and Enki* (1.3.1), *Inana and Ebih* (1.3.2), *Inana's Descent*
(1.4.1), *Enki and the World Order* (1.1.3), Bilgames poems (1.8.1.x).

- Ancient Mesopotamian Gods and Goddesses (ORACC), Inana/Ištar —
  iconography: reed gatepost, horned cap, flounced robe, shoulder weapons,
  lion, eight-pointed star, red/lapis colours.
  http://oracc.ub.uni-muenchen.de/amgg/listofdeities/inanaitar/index.html
- Ancient Mesopotamian Gods and Goddesses (ORACC), Enki/Ea — Abzu, Eridu,
  E-abzu, flowing stream with fish (Adda seal), ram-headed staff, goat-fish,
  turtle. https://oracc.museum.upenn.edu/amgg/Listofdeities/Enki/index.html
- Enlil — wind/air/storm, Nippur, Ekur, horned cap of up to seven horn
  pairs, often not anthropomorphic. https://en.wikipedia.org/wiki/Enlil
- Gilgamesh — Sumerian form Bilgames, king of Uruk, five Sumerian poems,
  Lugalbanda as father in Sumerian poetry.
  https://en.wikipedia.org/wiki/Gilgamesh
- Humbaba/Huwawa — Sumerian *Bilgames and Huwawa*, seven terrors, dragon
  maw/lion face/flood chest, Enlil-appointed cedar guardian, coiled-line
  clay-mask face. https://unseenlegions.com/near-east/humbaba/
- Apkallu/Abgal — Seven Sages, part man part fish/bird, wisdom bringers.
  https://en.wikipedia.org/wiki/Apkallu
- Uruk/Eanna — Eanna precinct of Inanna, cone-mosaic walls, White Temple
  terrace, Uruk Vase reed posts.
  https://nerd.wwnorton.com/ebooks/epub/histartglobal/EPUB/content/1.3.0.2-chapter03.xhtml

## Limits / open items for the coordinator

1. Art panels + framed cards do not exist yet (2-file scope); generate from
   `RESEARCH[id].art2d` + `mustNotChange`, QC each at full and hand size.
2. Four new fx keys need engine work or the documented fallbacks.
3. `UNIQUE_GROUPS` must be enforced in deckbuilding (Inanna/Ishtar,
   Bilgames/Gilgamesh).
4. No balance simulation run; formula ratios only (0.913–1.042, mean 0.968).
5. 3D models are code-verified in Node, not visually rendered; Enlil's
   seven horn tiers are visually capped at four in the model.
6. Historical compression is deliberate and labelled in the sheet: abgal
   fish-cloak/bucket details are later Assyrian, Huwawa's coiled face is a
   later omen-mask tradition, Enlil's enthroned body follows statuette
   tradition while pure iconography is often the cap alone.
