# Aether Duel — Etruscan expansion

Module: `game/src/myth-etruscan.js` (UMD, browser + Node, same schema as
`cards.js` / `myth-celtic-meso-slavic-poly.js`). Coordinator wires it in;
this expansion modifies no other file. Art panels are **specified, not yet
painted** (`art`/`cardArt` paths follow the `assets/art/<id>.jpg` convention;
`ART2D` + `artFocus` are the painting brief).

## Identity

**Reading signs + guarding the threshold.** The Etruscans were famed in
antiquity not for epic heroes but for the *disciplina etrusca* — a revealed
science of signs (liver, lightning, boundaries, founding rites) — and for a
painted afterlife staffed by escorts. Gameplay follows that: draw/omen tempo
early (Haruspex, Fulgur, hero power), lane protection mid (Liver, Menrva,
Uni), threshold control late (Charun execute, Tinia freeze). Deliberately
**no revive engine**: Vanth and Charun escort the dead, they do not return
them — that stays Underworld's identity.

## Roster (8) + Fusion (1, outside roster count)

| Rarity | Card | Type | Cost | ATK/HP | Effect |
|---|---|---|---|---|---|
| Common | Haruspex | Unit | 2 | 1/3 | On play: draw 1 |
| Common | Fulgur Pertanda | **Spell** | 2 | – | 2 dmg to one unit; if it dies, draw 1 |
| Rare | Vanth | Unit | 4 | 3/5 | Flying; on death draw 1 |
| Rare | Hati Piacenza | **Artefact** | 3 | – | Your Etruscan units +1 HP |
| Epic | Menrva | Unit | 5 | 4/5 | Lane aura +1 ATK; shield −1 first damage |
| Epic | Charun | Unit | 6 | 5/6 | Execute unit with HP ≤ 2 |
| Legendary | Tinia | Unit | 8 | 6/7 | 2 dmg to a lane, strongest unit freezes |
| Legendary | Uni | Unit | 7 | 4/7 | Lane −1 damage taken; heal crystal 3 |
| Epic (Fusion) | Penjaga Ambang Eclipse | Fusion | 6 | 5/6 | Flying; execute HP ≤ 2 |

Fusion recipe: **Charun + Charon** (existing Underworld card) + 1 energy,
fallback combined cost ≥ 7. The pairing is the lesson: Charun (mallet,
threshold) is not Charon (ferry, river); only the invented fusion carries
both mallet and oar, and it is labelled invented everywhere.

**Hero power — Baca Pertanda (2):** draw 1; if it is Etruscan, heal your
weakest crystal 2. Benchmarked against Zeus (3 dmg), Poseidon (wave + heal),
Hades (token), Mesopotamian (draw + heal 1): the conditional heal keeps pure
draw from strictly outvaluing damage powers.

**Arena — Kuil Tiga Cella di Bukit Tufa** (`ARENAS.etruscan`, arenas.js
palette format, same lane/pillar footprint rules): stuccoed-tufa Tuscan
columns, painted terracotta antefix discs, three unlabelled cella doorways
on the far podium (Tinia centre, Uni/Menrva sides), ridge acroterion
silhouettes, cypress pair outside lanes, 16-sector abstract floor inlay,
bronze braziers. Basis: Tuscan temple plan — high podium, frontal approach,
deep pronaos, three cellae, terracotta antefixes/acroteria (Portonaccio,
Veii, late 6th c. BCE).

**Voice** (`VOICES`, audio.js-compatible): faction 138 Hz triangle
"omen-reader"; Tinia 104 sawtooth, Uni 208 triangle, Menrva 196, Vanth 220
sine, Charun 82 sawtooth growl, Haruspex 152. Timbre cues only — no
Etruscan speech survives, so no language claim is made.

## Balance (recomputed by `validateExpansion()`, returns `[]`)

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`, band
0.90–1.10.

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Haruspex | 4.60 | 4.80 | 0.958 |
| Fulgur Pertanda | 4.60 | 4.80 | 0.958 |
| Vanth | 8.80 | 9.00 | 0.978 |
| Hati Piacenza | 6.60 | 6.90 | 0.957 |
| Menrva | 10.60 | 11.10 | 0.955 |
| Charun | 13.00 | 13.20 | 0.985 |
| Tinia | 16.20 | 17.40 | 0.931 |
| Uni | 14.60 | 15.30 | 0.954 |
| Penjaga Ambang Eclipse (fusion) | 12.80 | 13.20 | 0.970 |

Min 0.931 (Tinia, paying for lane damage + freeze), max 0.985 (Charun),
roster mean ≈ 0.955 — in line with the base catalogue mean 0.955.
New `fx` keys needing engine implementation: `fulgurOmen`, `vanthGuide`
(flying + deathDraw), `artLiver`, `menrvaStrategy` (laneAura + shield),
`tiniaBolts`, `uniGuard`, `ambangEclipse` (flying + execute). Reused as-is:
`drawOnPlay`, `execute`. Watchlist for the real engine sim: draw density
(Haruspex + Fulgur + Vanth + hero power) is this faction's power lever — if
Etruscan lands >55%, first lever is hero-power heal 2→0 or Fulgur cost 2→3,
not unit stats; if <45%, Charun HP 6→7 (ratio 1.045, still in band).

## Research → form (canonical first, then 2D + 3D)

Full per-card sheet is `RESEARCH` in the module (form/head/body/limbs/
clothing/weapons/symbols/colours/variants/limits/mustNotChange); `ART2D`
is the flat-panel brief and `MODEL_SPECS` + `buildModel()` (lathe/ellipsoid/
tube, no boxes, base y=0, faces +Z, rarity scale 0.78/0.95/1.18/1.45)
realise the same silhouette and props in 3D. Smoke-tested in Node with a
THREE stub: all 9 models build (12–41 meshes) and `idle(t)` runs.

Key canonical decisions and limits:

- **Evidence limit (stated plainly):** no Etruscan epic or theology text
  survives. Knowledge comes from objects, tomb/mirror/urn images,
  inscriptions (Pyrgi gold tablets, Piacenza liver, Liber Linteus) and later
  Greek/Roman writers. Greek/Roman equations (Tinia~Zeus/Jupiter,
  Uni~Hera/Juno, Menrva~Athena/Minerva) are correspondences, **not
  identity**, and the art must not import their default attributes.
- **Tinia:** bearded, sceptre + forked thunderbolt bundle; distinction is
  the three bolt grades (own counsel → twelve gods → veiled gods) and his
  name spread over several liver/sky regions. No eagle default.
- **Uni:** veil + diadem + sceptre, long chiton/himation, gold jewellery,
  frontal regal pose; Pyrgi Uni-Astarte (c. 500 BCE dedication by Thefarie
  Velianas) is a local identification shown only as abstract gold-tablet
  motif. No peacock (Hera), no goatskin (Juno Sospita), no fake script.
- **Menrva:** helmet, spear, round shield, long dress; triad member with a
  great sanctuary at Portonaccio (Veii); mirror scenes also place her at
  haruspicy/prophecy — distinctively Etruscan. No owl default, no Medusa
  aegis claim.
- **Vanth:** young, calm, large wings, torch + blank scroll, snake on arm
  (variant), knee-length belted chiton, tall laced pointed boots. Guide and
  witness, not judge, not horror, not sexualised. Culsu/Leinth/Lasa are
  related winged females, not merged into her.
- **Charun:** blue/grey-green flesh, hooked beak nose, pointed animal ears,
  snakes on arms, short red tunic, laced boots, heavy mallet (meaning
  disputed: death blow / tomb sealing / irreversibility); small wings are a
  labelled variant. **Never** boat, oar, coin or river — that is Charon.
- **Haruspex:** generic priest (*netsvis*), fringed mantle, pointed shoes,
  holding the **bronze liver model** — never an organ; no sacrifice or gore.
  Tages/Vegoia (revealers of the discipline) and Voltumna/Veltha (federal
  sanctuary god) were researched but cut for the 8-card slot limit; they are
  the first candidates if the roster ever expands.
- **Hati Piacenza / Fulgur:** bronze liver model with incised compartments
  and the 16-region sky are shown with **abstract marks only** — no readable
  or invented Etruscan letters anywhere in 2D, 3D, arena or scroll.
- Palette: terracotta red, tufa cream, bronze/gold, storm indigo — tomb
  painting and architectural terracotta, bold contour, subjects mid-frame
  at each card's `artFocus.y` so the flat hand-card crop cannot chop them.

## Sources

- World History Encyclopedia, *Etruscan Pantheon* — Aplu, Fufluns, Laran,
  Nethuns, Sethlans, Turan/Lasa attributes and imports:
  https://www.worldhistory.org/article/1025/etruscan-pantheon/
- World History Encyclopedia, *Etruscan Religion* (audio article text) —
  Tin/Uni, disciplina, Tages/Vegoia, Pyrgi, Fanum Voltumnae:
  https://www.worldhistory.org/audioplayer/en/1-15644/
- Museo Nazionale Etrusco di Villa Giulia, *The Portonaccio Temple at Veii*
  — three cellae, front portico, antefixes, acroterial statues:
  https://www.museoetru.it/the-portonaccio-temple-at-veii/
- British Museum collection, Etruscan stamnos 1839,1025.10 (Vanth + Charun,
  Vulci, 350–325 BCE): https://www.britishmuseum.org/collection/object/G_1839-1025-10
- Metropolitan Museum, Etruscan bronze mirror 03.24.3 (inscribed Menrva,
  early 3rd c. BCE): https://www.metmuseum.org/art/collection/search/247074
- University of Warwick, *Demons of Death* — Charun/Vanth tomb pairing,
  blue Charun with hammer, Vanth with torch, British Museum Vanth figure:
  https://warwick.ac.uk/fac/arts/classics/research/undergrads/final_demons_of_death.pdf
- Bryn Mawr Classical Review 2007.06.16 (de Grummond, *Etruscan Myth,
  Sacred History, and Legend*) — Tinia three bolts, Turan/Fufluns/Turms,
  mirror evidence: https://bmcr.brynmawr.edu/2007/2007.06.16/
- Pyrgi Tablets overview (gold sheets c. 500 BCE, Uni = Astarte, Villa
  Giulia): https://en.wikipedia.org/wiki/Pyrgi_Tablets

Secondary/popular pages found in search were used only as leads and are not
cited as authority above.

## Limits / not done

- No art painted, no engine wiring, no sim run, no commit/push — by task
  scope (files only: this doc + `game/src/myth-etruscan.js`).
- New `fx` keys above need coordinator/engine implementation; balance is
  formula-checked, not playtest-proven.
- Iconography is variant-rich (Vanth dress length, Charun wings/tusks,
  Menrva cuirass); the sheet records which variant each card uses.
