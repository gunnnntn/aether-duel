# Aether Duel — Mythology Expansion: INCA

Module: `game/src/myth-inca.js` (plain script, `window.AD.MYTH_INCA` in the
browser, `module.exports` under Node — same convention as `data.js` /
`arenas.js` / the other `myth-*.js` expansions). This agent created **only**
this doc and that module: no engine/data/art files were touched, nothing was
committed or pushed. Art paths in the cards (`assets/art/<slug>.jpg`,
`assets/cards/<slug>.jpg`) are the spec for the coordinator/art pass; the
paintings do not exist yet.

## Roster (8 faction + 2 fusion)

8 Inca cards = Common 2 / Rare 2 / Epic 2 / Legendary 2, including
1 Spell + 1 Artefact (6 Units). Plus 2 invented cross-mythology Fusion
cards, labelled as inventions in `RESEARCH`. Rarity is deck frequency,
not lore rank.

| Card | Rarity | Type | Cost | ATK/HP | Effect | fx |
|---|---|---|---|---|---|---|
| Kuntur | Common | Unit | 2 | 2/2 | Terbang: lewati unit darat | `flying` (existing) |
| Inti Raymi | Common | Spell | 3 | – | Sembuhkan kristal 3, unit segaris +1 ATK | `spellIntiRaymi` (new) |
| Illapa | Rare | Unit | 4 | 4/4 | Umban petir: 1 damage ke jalur lawan | `illapaSling` (new) |
| Quipu Tawantinsuyu | Rare | Artefact | 4 | – | Unit Inca +1 HP | `artQuipu` (new) |
| Mama Quilla | Epic | Unit | 5 | 3/6 | Kalender bulan: bekukan 1 unit, sembuhkan kristal 2 | `mamaQuilla` (new) |
| Supay | Epic | Unit | 6 | 5/5 | Jemput bayangan: bunuh unit HP<=2 | `execute` (existing) |
| Inti | Legendary | Unit | 8 | 6/7 | Sinar matahari: 2 damage semua jalur | `intiSun` (new) |
| Viracocha | Legendary | Unit | 8 | 5/8 | Ciptakan kembali: bangkitkan unit epic, tarik 1 kartu | `viracochaCreate` (new) |
| Amaru Petir | Epic | Fusion | 6 | 5/6 | Arus bawah tanah: tarik musuh ke jalurnya | `pull` (existing) |
| Kuntur Surya | Legendary | Fusion | 7 | 6/7 | Terbang: 1 damage ke jalur lawan | `griffin` (existing) |

Identity: sun/moon calendar + highland reciprocity — heal/buff from the
sky (Inti, Mama Quilla, Inti Raymi), thunder-rain pressure (Illapa),
shadow execution from below (Supay), creation/revival (Viracocha).
Deliberately not a Zeus clone: Inti's lane damage is wide-and-shallow
(2 to all lanes, like Poseidon's wave) and the faction's swing comes
from healing/buffing its own board, not single-target bolts.

### New fx keys — engine fallbacks until implemented

| New fx | Intended behaviour | Nearest existing fallback |
|---|---|---|
| `spellIntiRaymi` | heal crystal 3 + lane unit +1 ATK | `healCrystal` (heal only) |
| `illapaSling` | 1 damage to opposing lane on play | `burn` |
| `artQuipu` | Inca units +1 HP (passive, 1 artefact slot) | `artTrisula` pattern (+1 ATK) |
| `mamaQuilla` | freeze 1 + heal crystal 2 | `freeze1` |
| `intiSun` | 2 damage all lanes | `poseidonWave` (identical numbers) |
| `viracochaCreate` | revive epic + draw 1 | `reviveEpic` |

## Balance (blueprint formula, recomputed by `validate()`)

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`,
target ratio 0.90–1.10. Verified by importing the module in Node:
`validate()` returns `[]`.

| Card | Cost | Value | Budget | Ratio |
|---|---|---|---|---|
| Kuntur | 2 | 5.0 | 4.8 | 1.042 |
| Inti Raymi | 3 | 6.6 | 6.9 | 0.957 |
| Illapa | 4 | 8.6 | 9.0 | 0.956 |
| Quipu Tawantinsuyu | 4 | 8.4 | 9.0 | 0.933 |
| Mama Quilla | 5 | 10.6 | 11.1 | 0.955 |
| Supay | 6 | 12.2 | 13.2 | 0.924 |
| Inti | 8 | 16.2 | 17.4 | 0.931 |
| Viracocha | 8 | 16.2 | 17.4 | 0.931 |
| Amaru Petir (fusion) | 6 | 12.2 | 13.2 | 0.924 |
| Kuntur Surya (fusion) | 7 | 14.2 | 15.3 | 0.928 |

Range 0.924–1.042, mean 0.948. Commons sit at the top of the band
(efficient but fragile: Kuntur 2/2), legendaries at 0.931 (paying for
game-ending effects), fusions cheapest on paper because they also
consume 2 board units + 1 energy — same shape as the Greek catalogue.
No AI-vs-AI sim was run for this faction (the existing sims are
directional only); watchlist for the real engine sim: Inti Raymi
heal+buff at cost 3 and Viracocha revive+draw are the two effects
whose `effectValue` is most judgement-based. First levers if Inca
lands >55%: Inti Raymi heal 3→2, then hero power damage 2→1. If
<45%: Supay HP 5→6 (ratio 0.973), Illapa HP 4→5 (1.044).

## Hero power, arena, voice, fusion

- **Hero power — Sinar Inti** (cost 2, god Inti, colour `#e0a83c`):
  2 damage to one enemy unit + heal your weakest crystal 1; with no
  enemy unit, heal weakest crystal 3. Benchmarked against Zeus
  (3 damage), Poseidon (wave 1 + heal 2) and Hades (token): comparable
  swing, split between damage and healing so it is never strictly
  better than either.
- **Arena — Qorikancha, Pelataran Emas** (`ARENAS.qorikancha`, palette
  fields match `arenas.js` exactly; unlock: beat the Inca faction).
  Gold sun disc + smaller silver moon disc on the far lintel,
  Sacsayhuaman-style zigzag ashlar wall silhouette, stepped terraces
  (andenes) with ichu grass on the rim rocks, circling condor, puma
  statue pair by the player crystals, serpent relief band on the floor
  edge (the condor/puma/serpent three-realm reading), miniature gold
  maize + gold llama figures in side niches after the Coricancha
  accounts, snow-capped peaks in high-altitude dawn. Pillars keep the
  existing rim/plinth seating (never in a lane or before a crystal);
  shafts get trapezoidal niche recesses (canonical Inca doorway/niche
  profile) and an abstract tocapu-square capital band. Lane colours
  unchanged, so readability/balance never change with arena.
- **Voices** (`VOICES`, `audio.js` `{f, t}` shape + timbre note):
  Inti 147 Hz triangle (bright solar tenor), Viracocha 82 Hz sine
  (ancient distant creator), Mama Quilla 220 Hz sine (calm silver
  alto), Supay 73 Hz sine (shadow whisper, ambivalent not snarling),
  Illapa 104 Hz sawtooth (thunder baritone), Inca faction 131 Hz
  triangle.
- **Fusion recipes** (`FUSIONS`, +1 energy, engine fallback
  `minCombinedCost` as in `cards.js`): Amaru Petir = Illapa +
  Hippocampus (Inca × Sea, thunder + sea-horse = rain serpent);
  Kuntur Surya = Kuntur + Phoenix (Inca × Olympus, condor + fire
  bird = golden dawn condor).

## Canonical research (done before roster/art/model)

Underlying record: Inca religion is known from colonial chronicles,
the Huarochirí Manuscript (Quechua, c. 1598, pre-Inca Andean myth),
iconography and living Quechua/Aymara tradition; the Spanish conquest
destroyed much of the record, and local/regional traditions overlap
and sometimes contradict. `RESEARCH[id]` in the module is the full
per-card sheet (form/head/body/limbs/clothing/weapons/symbols/colours/
variants/limits/mustNotChange); the load-bearing facts:

- **Inti** — sun god, ranking deity of the state pantheon, divine
  ancestor of the Sapa Inca, warmth that matures crops; represented
  with a human face on a ray-splayed gold disc, also as a boy/young
  man with rays from the head (the Punchao idol). Gold was "sweat of
  the sun". Chief temple: Coricancha, the Golden Enclosure in Cusco,
  with a great sun image and gold models of maize, llamas and earth.
  Card/model: youthful god before a gold ray disc with face motif,
  gold ear spools, unku with abstract tocapu-square band. The
  mascapaycha forehead fringe is the Sapa Inca ruler's insignia and
  is deliberately **not** used, so god ≠ emperor.
- **Viracocha (Wiraqucha)** — creator of earth, humans and animals,
  culture hero/teacher, titles include Lord Instructor of the World,
  the Ancient One, Old Man of the Sky; emerged from Lake Titicaca,
  made sun/moon/stars, travelled teaching, departed over the sea;
  represented in Cusco by a gold figure "about the size of a
  10-year-old child". The bearded pale-skinned portrait is a
  colonial-era layer. Card/model: elder Andean creator in a long
  cream unku with a staff on the Titicaca shore at first dawn —
  never a European saint/coloniser.
- **Mama Quilla (Mama Killa)** — Moon Mother, wife/sister of Inti,
  regulator of calendars and women's cycles; silver disc with human
  features (silver = tears of the moon); the Coya queen was her
  daughter and leader of moon worship; her silver image stood in
  Coricancha opposite Inti's gold. Card/model: dignified woman in
  anaku dress + red lliclla shawl with tupu pin before a silver disc.
- **Illapa (Inti-Illapa, Apu Illapu)** — thunder/lightning/rain god,
  third of the great triad, prayed to by commoners for rain; visualised
  as a man wearing/whirling a sling (the crack is thunder), in shining
  garments, sometimes with a club (the bolt) or pouring rain from the
  Milky Way. Card/model: sling whirling overhead + lightning + rain.
  No hammer — he is not a Thor clone.
- **Supay** — Quechua *supay*, "shadow": originally an **ambivalent**
  spirit, lord of Ukhu Pacha (the inner/below world of the dead,
  ancestors, fertility and metals), guide of the dead, propitiated
  rather than simply evil. Spanish missionaries took the word for
  "devil" (already shifting in Domingo de Santo Tomás' 1560
  dictionary); the horned fanged devil image is the colonial
  Diablada/miners' El Tío layer. **No pre-conquest image of Supay
  survives.** Card/model: shadowy feline-eared figure with star-like
  eyes emerging from a cave, serpent of the below world at his feet,
  mineral glints in the rock, small horns kept as the labelled
  colonial layer. Never red devil, pitchfork or hellfire.
- **Kuntur** — Andean condor, sacred bird of Hanan Pacha (upper
  world) in the familiar condor/puma/serpent three-realm reading
  (condor = above, puma = Kay Pacha the living world, serpent/amaru
  = Ukhu Pacha below); Temple of the Condor rock wings at Machu
  Picchu. Adult form: black plumage, white upper-wing patches, white
  neck ruff, bald pink-grey head, hooked beak, blunt talons
  (scavenger, not an eagle). The trilogy is a familiar interpretation
  and is labelled as such, not claimed as a universal ancient key.
- **Inti Raymi** — festival of the sun at the June solstice, the great
  state festival of Cusco (Coricancha/Sacsayhuaman); the modern
  re-enactment is a living festival. Card/model shows the place at
  dawn — terraces, zigzag ashlar wall, gold disc, gold maize — with
  **no people, no sacrifice, no mummies**.
- **Quipu (khipu)** — knotted-cord recording device of Tawantinsuyu:
  a primary cord with pendant cords in ordered groups, knots at
  measured heights, subsidiary branches; census/tribute/labour
  records kept by quipukamayuq specialists; cotton/camelid fibre,
  dyed colours. Card/model: still life on a stone ledge over woven
  textile. Not a dreamcatcher, no fake readable code claimed.
- **Amaru** (fusion base) — sacred serpent associated with wisdom,
  water, earth and the underworld; forms vary widely, no single
  canonical portrait. Fusion keeps a coiled water serpent with rain;
  no European dragon wings/horns.
- **Dress/textiles** — unku tunic (rectangular woven piece, neck
  slit), tocapu abstract geometric squares on elite/royal tunics
  (individual motif meanings unresolved — used as abstract geometry
  only, no invented glyphs), anaku + lliclla + tupu pin for women,
  gold ear spools for elite men. **Chakana**: the stepped-cross form
  predates the empire and its popular "three worlds" meaning is a
  modern interpretation not supported by scholarly literature, so
  art/arena use stepped terraces + trapezoidal niches instead of
  claiming chakana lore.

## 2D art spec (`ART_SPECS` in module)

Flat 2D painted panels facing the screen, UI-typeset text/numbers
(nothing baked into art), one clear subject and story moment per card,
correct anatomy/hands/weapons, one light source, restrained glow,
varied composition per card (soaring condor / dawn terraces / low-angle
sling / quipu still life / moon-disc portrait / cave shadow / sun-disc
portrait / lakeshore creator / lake serpent / banking golden condor),
inspected at full size and hand size before acceptance. `artFocus`
focal points are set per card so the UI crop does not chop subjects.
Each spec lists composition, palette, must-have canonical markers and
must-not items (e.g. Inti: no mascapaycha, no cartoon sun; Supay: no
red devil; Viracocha: no European saint; quipu: no dreamcatcher).

## 3D spec + models (`MODEL_SPECS` + `buildModel`)

Every card emerges alive from its card, matching the art's creature,
pose language, colours and symbols; rarity scales size/drama
(Common 0.82 simple, Rare 0.98 clear, Epic 1.20 dramatic,
Legendary/Fusion 1.45 cinematic — `emergenceFor`). Procedural
ellipsoid/lathe/tube/segment forms only, **no BoxGeometry**, base at
y=0, faces +Z, `userData {idle(t), parts, meta}` like `models.js`:
idle breathing/bob, head turns, condor soaring rock (not flapping),
whirling sling, rain/lightning particles, disc auras, quipu sway.
Identity props are built in: Inti's gold ray disc with face motif,
Mama Quilla's silver disc, Illapa's sling + bolt, Viracocha's staff +
lake, Supay's cave + serpent + mineral glints, Kuntur's white ruff/
patches/bald head, quipu's primary + pendant cords with knot groups,
Inti Raymi's terraces + zigzag wall + gold maize, Amaru's coils +
rain, Kuntur Surya's gold flame feather edges + sun disc.

Verified in Node with the repo's `game/vendor/three.min.js` (r160):
all 10 models build, `idle(t)` runs at two timestamps, 0 box
geometries; mesh counts 31–97, emerged heights 1.52 (Kuntur, Common)
to 2.97 (Inti/Viracocha, Legendary).

## Integration notes for the coordinator

1. Append `CARDS` to the catalogue (fields match `cards.js` exactly);
   merge `FACTION_INFO.Inca` into `data.js` FACTIONS, `VOICES` into
   `audio.js` VOICES, `ARENAS.qorikancha` palette into `arenas.js`
   ARENAS (+ props/pillar notes), `FUSIONS` into the fusion pool.
2. `registerModels(registry)` adds slug→builder entries, or call
   `buildModel(slug, THREE)` directly.
3. Implement the 6 new fx keys or map them to the fallbacks above.
4. Art pass: paint 10 panels per `ART_SPECS` + `RESEARCH`, save to
   `assets/art/<slug>.jpg`, compose framed cards with `artFocus`.

## Sources

- Encyclopaedia Britannica, "Inca religion" — pantheon headed by Inti,
  Viracocha creator/culture hero, Mama Quilla Moon Mother, Apu Illapu
  rain giver, Coricancha golden enclosure:
  https://www.britannica.com/topic/Inca-religion
- Encyclopaedia Britannica, "Pre-Columbian civilizations — Inca
  religion" — Viracocha titles and gold figure, Inti ray-splayed disc,
  Illapu's Milky Way rain, Mama Quilla, Sun Temple/Coricancha:
  https://www.britannica.com/topic/pre-Columbian-civilizations/Inca-religion
- "Religion in the Inca Empire" (Wikipedia, synthesising chronicle
  scholarship) — Inti gold disc with face/boy form and Punchao,
  Mamaquilla silver disc and calendar, Illapa as man with a sling,
  Coricancha gold maize:
  https://en.wikipedia.org/wiki/Inca_Religion
- "Inca mythology" (Wikipedia) — Huarochirí Manuscript as pre-Inca
  record, Amaru sacred serpent, Pachacuti Yamqui cosmology drawing
  (Inti/Mama Killa/Illapa/Pachamama), chakana meaning not supported
  by scholarly literature, condor/puma/snake as realm representatives:
  https://en.wikipedia.org/wiki/Incan_mythology
- "Supay" (Wikipedia) — ambivalent shadow spirit, lord of Ukhu/Hurin
  Pacha, 1560 dictionary good/bad angel senses, colonial devil
  reframing, horned/fanged description, Diablada festival form:
  https://en.wikipedia.org/wiki/Supay
- Epoch Institute, "Inca and Andean Mythology" and "Supay" — three
  pachas and condor/puma/snake realms, five paramount entities in
  Cusco, Supay ambivalence and El Tío:
  https://the-epoch-institute.org/mythology/inca-and-andean-mythology
  and https://the-epoch-institute.org/god/supay
- "Inca artifacts and art" (museum-object synthesis) — unku tunics,
  khipu pendant cords with knot groups, tocapu bands and unresolved
  motif meanings, Met/Cleveland examples:
  https://precolumbian.com/guides/inca-art-and-artifacts.html
- LibreTexts, "Inca (1438–1533)" — Tawantinsuyu, quipu records,
  Coricancha as Golden Enclosure and Inti Raymi, unku construction,
  mortarless ashlar masonry:
  https://human.libretexts.org/Courses/Gavilan_College/Art_of_the_Ancient_Americas/09%3A_Chapter_Nine_-_The_Most_Powerful_Civilizations_(1000_CE__1500_CE)/9.05%3A_Inca_(1438_CE_-_1533_CE)

Source-quality note: Britannica is the strongest source used; the
rest are secondary syntheses of chronicle/archaeological scholarship,
cross-checked against each other for every load-bearing claim above.
Where the record is colonial, modern or disputed (Supay's image,
Viracocha's portrait, chakana meaning, the three-realm trilogy,
tocapu meanings), the doc and module say so instead of presenting
the popular version as canonical.

## Limits

- No art files, engine wiring, fx implementation, sim run, commit or
  push — files-only scope (`docs/myth-inca.md` +
  `game/src/myth-inca.js`); integration steps are listed above.
- Balance is formula-verified only; `effectValue` for heal/buff/revive
  effects is judgement-based (watchlist + levers above).
- Depictions are respectful interpretations for a game, not ritual
  objects: no sacrifice, mummies, sacred text, or living-festival
  re-enactment scenes; Supay/Viracocha colonial layers are labelled.
