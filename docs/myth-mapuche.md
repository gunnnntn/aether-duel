# Aether Duel — Mapuche Expansion (8 cards)

Module: `game/src/myth-mapuche.js` (plain script, `window.AD.MYTH_MAPUCHE` /
`module.exports`, same contract as `myth-norse-egypt-japan.js` and
`myth-celtic-meso-slavic-poly.js`). Coordinator wires it in; this task touched
only this doc and that module. No art generated — `ART_SPECS` in the module is
the 2D brief, art paths are reserved (`assets/art/<slug>.jpg`,
`assets/cards/<slug>.jpg`).

## Respect first: a living culture

The Mapuche are a living Indigenous people of Wallmapu (south-central Chile
and southwestern Argentina); Mapuche religion is practised today, has no
formal hierarchy, and varies internally. There are no pre-Spanish written
records — tradition is oral, and early written accounts come through Spanish
chroniclers/missionaries, who demonised some figures (notably pillán) and may
have amplified others (notably Cherufe sacrifice). Design rules applied:

- Generic, dignified figures only. No portrait of a real machi, no copied
  family silverwork, no copied kultrún cosmogram of a named machi (abstract
  four-quadrant lines only), no rewe (sacred stepped altar) or chemamüll
  (funerary carved figure) used as arena decoration or pillars.
- Ngenechen is shown in the fourfold form (old man / old woman / young man /
  young woman), never as a single Christian-style old-man god: no halo, cross,
  church robe. Scholars note the Ngenechen name/form developed in the 19th
  century and is sometimes equated with the Christian God, while
  traditionalists distinguish them — the card does not take that side.
- Cherufe: no sacrifice, no victim, no flaming heads. That detail is treated
  in sources as a later/European-flavoured embellishment.
- Wekufe/pillán are not absolute evil/good in Mapuche thought; no Christian
  demon anatomy (horns/wings/pitchfork) anywhere.
- Voice is procedural tone only: never sample or imitate Mapudungun prayer or
  chant. Spellings vary (Ngenechen/Ngünechen, pillán, kultrún/kultrun,
  Kai-Kai/Caicai, Tren Tren/Trentren); card names use the task/common forms.
- Before any commercial/public release, Mapuche consultant review is the
  honest next step; this expansion is a respectful draft, not an endorsement.

## Roster & balance

Formula (blueprint): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10. Recomputed by importing
the module in Node; `validate()` returns `[]`.

| Card | Rarity | Type | Cost | ATK/HP | Eff | Value | Budget | Ratio |
|---|---|---|---|---|---|---|---|---|
| Ngen-ko — Penjaga Mata Air | Common | Unit | 2 | 2/3 | 0.6 | 5.00 | 4.80 | 1.042 |
| Wekufe — Roh Pengganggu | Common | Unit | 2 | 3/2 | 0.4 | 5.00 | 4.80 | 1.042 |
| Machi — Penyembuh & Perantara | Rare | Unit | 3 | 2/4 | 1.4 | 6.60 | 6.90 | 0.957 |
| Air Kai-Kai — Kai-Kai Vilu Mengangkat Laut | Rare | Spell | 4 | — | 8.2 | 8.20 | 9.00 | 0.911 |
| Cherufe — Penghuni Danau Lava | Epic | Unit | 6 | 5/7 | 2.2 | 12.80 | 13.20 | 0.970 |
| Kultrún — Genderang Empat Arah | Epic | Artefact | 4 | — | 8.5 | 8.50 | 9.00 | 0.944 |
| Pillán — Leluhur Gunung & Guntur | Legendary | Unit | 7 | 6/6 | 3.6 | 14.40 | 15.30 | 0.941 |
| Ngenechen — Empat Wajah Penjaga Manusia | Legendary | Unit | 8 | 5/8 | 4.6 | 16.00 | 17.40 | 0.920 |

Split: Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Units + 1 Spell +
1 Artefact. Mean ratio 0.966, min 0.911 (spell, tempo), max 1.042 (commons,
efficient-but-fragile, matching the base catalogue pattern). Identity:
guardianship/reciprocity + healing (ngen, machi, kultrún, Ngenechen) against
volcano/flood/thunder pressure (wekufe, Cherufe, Kai-Kai, pillán) — a
defensive-heal faction with two heavy finishers, distinct from Olympus burst
and Underworld revive. No simulation was run for this single-faction draft;
ratios sit inside the established band and no card exceeds its Greek
benchmark analogue (spell = Gelombang Pasang stats, artefact = Aegis/Trisula
stats, commons = Prajurit Perunggu/Anjing Kubur stats).

Effects / fx keys: `shield`, `burn`, `spellWave` already exist. New keys for
the engine, with nearest fallback until implemented: `machiHeal` (heal crystal
2 + lane ally 1; fallback `healCrystal`), `artKultrun` (allies heal 1/turn;
fallback `artCauldron` from the Celtic set / `artAegis`), `pillanStorm`
(2 damage one lane; fallback `zeusLane`, retune 3→2), `ngenechenBless` (heal
all crystals 2, allies +1 HP; fallback `amaterasuDawn` from the NEJ set).

## Hero power, arena, voice, fusion

- **Hero power** (faction god Ngenechen, colour `#2e7a6a`): *Tren Tren
  Mengangkat Tanah*, cost 2 — weakest ally +2 HP (the hill rises to protect),
  or heal weakest crystal 3 if no ally. Benchmarked against Zeus/Poseidon/
  Hades hero powers: comparable swing, defensive instead of damage/token.
  Tren Tren Vilu, the land serpent who raises hills against Kai-Kai's flood,
  enters here and in the spell art/arena ridge rather than as a ninth card.
- **Arena** `wallmapu` — *Lereng Pewen Wallmapu* (unlock: beat Mapuche).
  Palette fields match `arenas.js` exactly. Snow volcano (smoke wisp, no
  eruption), pewen (Araucaria araucana) umbrella silhouettes on rim rocks,
  river band, canelo shrubs, sparse red copihue. Pillars: plain basalt
  columns, abstract stepped capital, restrained blue-white woven band,
  silver-grey trim, on the existing rim/plinth seating rules — explicitly no
  rewe/chemamüll copies. Lane colours/readability unchanged.
- **Voice** (`VOICES`, audio.js `{f,t}` shape): ngenechen 196 Hz triangle
  (four layered elder/young male/female voices in calm unison — single-tone
  fallback in the map), pillán 82 sawtooth (ancestral thunder rumble),
  cherufe 65 sawtooth (magma growl), machi 220 sine (warm steady alto, no
  chant imitation), wekufe 330 sine (shifting whisper), Mapuche faction 147
  triangle (grounded calm, soft drum-like pulse in the mix — never a ceremony
  recording).
- **Fusion recipes** into the existing pool (invented cross-mythology,
  labelled): Hydra Api = Cherufe + Phoenix; Titan Aether = Pillán + Hercules;
  Leviathan Es = Ngen-ko + Hippocampus. `minCombinedCost` fallbacks included
  so a pure Mapuche deck is never locked out.

## Canonical forms (research → 2D art → 3D model)

Per-card `RESEARCH` (form/head/body/limbs/clothing/weapons/symbols/colours/
variants/limits/mustNotChange), `ART_SPECS` (2D brief) and `MODEL_SPECS` +
`buildModel()` (living procedural 3D, ellipsoid/lathe/tube forms, no boxes)
live in the module and agree with each other. Summary:

- **Ngen-ko** — ngen are spirit-owners/guardians of places/elements
  (ngen-ko water, ngen-mawida forest, ngen-wingkul hills/volcanoes,
  ngen-lawen medicinal herbs); they take human/animal/plant forms, require
  permission/reciprocity, punish transgression, may leave a destroyed domain.
  Art/3D: translucent water-formed guardian rising from a spring pool, canelo
  leaf crown, reeds, stones. Never a cute fairy.
- **Wekufe** — a category of harmful spirits/forces, not one creature; no
  fixed form (invisible, odd animal, fireball/comet-like), blamed for illness
  and misfortune, often worked by a kalku. Art/3D: amorphous charcoal smoke
  mass, ember core, two ember eyes, tendrils, araucaria silhouettes. No demon
  anatomy. Named wekufe (sumpall, witranalwe…) deliberately not used.
- **Machi** — healer/mediator, predominantly women, called by dream/illness,
  initiated (machiluwün), leads healing and joins ngillatún; kultrún and
  canelo are central. Art/3D: dignified adult woman, long black hair, dark
  woven dress/shawl, restrained generic silver chest ornament
  (trapelakucha-style) and headband (trarilonko-style), kultrún at waist,
  canelo branch. Museo Chileno de Arte Precolombino documents rutran
  silverwork (trapelakucha, trarilonko, chaway) and woven makuñ; designs here
  stay generic. No trance spectacle, no real-person likeness.
- **Air Kai-Kai** — Kai-Kai Vilu, great sea serpent, raises the sea; Tren Tren
  Vilu raises hills to save people/animals; flood explains southern Chile /
  Chiloé geography; oldest written version Diego de Rosales c.1674, variants
  differ. Art/3D spell: serpent head/coil inside a towering wave, green hill
  holding at the edge, birds escaping. No victims.
- **Cherufe** — humanoid of rock crystals and magma in volcano magma pools;
  source of eruptions/earthquakes; classed among harmful wekufe, opposed by
  pillán forces. Art/3D: cracked-basalt humanoid half-sunk in a crater lava
  pool, magma fissures, crystal shards on back/shoulders, ash. Reptilian/
  dragon form is a later mistaken interpretation — not used. No sacrifice.
- **Kultrún** — shallow ceremonial drum of the machi; painted membrane is a
  cosmogram of four quarters/directions (meli witran mapu); wooden bowl,
  laced rim. Art/3D: still-life drum on a plain stand, abstract quadrant
  cross + stepped ticks in restrained red/blue. Each machi's painting is
  personal — none is copied; sacred contents never shown.
- **Pillán** — class of powerful ancestral spirits (masculine), thunder/
  volcano/earthquake/war, dwelling in high cordillera/volcanoes and wenu
  mapu; honoured dead as nature-powers and intermediaries. Art/3D: elder
  ancestral figure in generic woven makuñ poncho above a snow peak, storm
  cloud wreath, lightning from raised hand. No horns, no named ancestor.
- **Ngenechen** — supreme deity, fourfold old man/old woman/young man/young
  woman, governor/owner of people, abundance and protection. Art/3D: exactly
  four figures in an arc around calm dawn light, plain woven garments, river
  and araucaria valley below, protective open gestures. No Christian imagery.

2D rules (blueprint anti-AI-slop): flat card facing screen, one subject,
correct anatomy/hands, one light source, restrained glow/saturation, varied
composition, text typeset by UI (never baked), inspect full-size and
hand-size. 3D rules: every card emerges alive matching the art (same form,
colours, items), idle breathing/sway/particles, rarity-scaled arrival
(common simple → legendary cinematic zoom-shake); spell/artefact manifest as
3D effect/object. Verified: all 8 `buildModel()` forms build under the repo's
THREE r160, `idle(t)` runs, 0 BoxGeometry.

## Sources

- Mapuche religion overview, Ngünechen fourfold + 19th-c. note, pillán/
  wangulén, ngen, wekufe, wenu/minche mapu, ngillatún:
  https://en.wikipedia.org/wiki/Mapuche_religion
- Mapuche mythology summary (ngenechen components, spirit groups, legend list):
  https://encyclopedia.thefreedictionary.com/Mapuche+mythology
- Ngen types (ngen-ko, ngen-mawida, ngen-wingkul…) and permission/reciprocity:
  https://encyclopedia.thefreedictionary.com/NGEN
- Ngen as spirit-owners, Grebe 1993 summary, ask-permission practice:
  https://www.academia.edu/85131841/The_land_inside_Mapuche_memory_and_territory_in_Adriana_Paredes_Pinda_s_Parias_Zugun
- Trentren/Caicai flood myth, variants, Chiloé/Millalobo:
  https://en.wikipedia.org/wiki/Legend_of_Trentren_Vilu_and_Caicai_Vilu
- Flood versions from Rosales c.1674 onward, Tren Tren hills practice:
  https://americaensusurros.com/en/stories/tren-tren-and-kai-kai-the-two-serpents-of-the-mapuche-flood/
- Cherufe humanoid rock/magma, volcano dwelling; sacrifice caution:
  https://en.wikipedia.org/wiki/Cherufe and
  https://www.crazyalchemist.com/bestiary/cherufe/
- Silverwork (trapelakucha/trarilonko/chaway), weaving, kultrún four-part
  design, chemamüll/rewe as ritual objects (museum):
  https://precolombino.cl/wp/en/culturas-americanas/pueblos-originarios-de-chile/mapuche/
- Kultrún cosmogram / meli witran mapu, rewe, ngillatún:
  http://www.serindigena.org/index.php/en/mapuche-region?start=10
- Pillán as ancestral/volcano/thunder spirits, wekufe category, machi role:
  https://godsandmonsters.info/welcome-to-gods-and-monsters/andes-mythology/
- Spanish-language cosmology (Ngenechen four attributes, pillán, wekufe,
  rewe orientation): https://www.cuco.com.ar/cosmovision_mapuche.htm and
  https://revistas.ucm.es/index.php/ASEM/article/download/ASEM9292220783A/17618/18550

## Limits / open items for the coordinator

1. No art files yet (paths reserved); generate/paint from `ART_SPECS`, then
   QC full-size + hand-size before acceptance. 3D forms currently match the
   brief, not a finished painting — re-check colours/pose against final art.
2. Four new fx keys need engine implementation or the documented fallbacks.
3. Fusion ingredients Phoenix/Hercules/Hippocampus live outside this module;
   validate against the full catalogue when wiring.
4. No AI-vs-AI simulation run for Mapuche vs existing factions; balance rests
   on the ratio band + benchmark analogues. Watch heal-stacking
   (machi + kultrún + hero power + Ngenechen) in the real engine sim — first
   lever if games stall: kultrún heal 1/turn → heal on play only, or hero
   power +2 HP → +1 HP, not unit stats.
5. Living-culture review: obtain Mapuche consultant feedback before public/
   commercial release, especially machi depiction, kultrún abstraction and
   Ngenechen fourfold presentation.
