# Aether Duel — Canaanite Expansion (Baal Cycle / Ugarit)

Module: `game/src/myth-canaanite.js` (UMD: `module.exports` in Node,
`AD.MYTH_CANAANITE` in browser). Coordinator wires it in; this expansion
does not modify `data.js`/`cards.js`/engine. Art files are **not** created
here (scope = this doc + the JS module only): `art`/`cardArt` paths follow
the catalogue convention `assets/art/<id>.jpg` / `assets/cards/<id>.jpg`
and must be painted/QC'd to `ART_SPECS` before shipping.

**Identity:** storm-and-rain kingship contested by Sea and Death. Direct
lane lightning (Baal), multi-target war (Anat), pull (Yam), drain (Mot),
council buff (El), motherly revive (Asherah), rain heal hero power.
Rarity = gameplay prominence in the Baal Cycle, **not theological rank**:
El/Asherah head the pantheon but play as Epic support; Baal/Anat drive
the story and are Legendary; Yam/Mot are Rare antagonists; the Commons
are the rain spell and sacred-tree artefact, so all six named deities
(Baal, Anat, El, Asherah, Mot, Yam) appear as units.

## Roster (8) + Fusion (2)

Balance: `value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`,
target ratio 0.90–1.10. Ratios below recomputed by importing the module
in Node (`validateExpansion()` → `[]`).

| Card | Rarity/Type | Cost | ATK/HP | Effect (fx) | Ratio |
|---|---|---|---|---|---|
| Hujan Petir Zaphon | Common Spell | 3 | – | 3 damage ke satu unit (`spellBolt`) | 1.014 |
| Pohon Suci Asherah | Common Artefact | 3 | – | Unit Canaanite-mu +1 HP (`artAsherah`, **new fx**) | 0.942 |
| Yam | Rare Unit | 4 | 3/5 | Tarik musuh ke jalurnya (`pull`) | 1.000 |
| Mot | Rare Unit | 4 | 4/4 | Lifesteal (`lifesteal`) | 0.978 |
| El | Epic Unit | 6 | 4/7 | Unit segaris +1 ATK (`laneAura`) | 0.924 |
| Asherah | Epic Unit | 5 | 3/6 | Bangkitkan unit murah (`reviveCheap`) | 0.937 |
| Baal | Legendary Unit | 8 | 6/7 | 3 damage ke satu jalur (`zeusLane`) | 0.931 |
| Anat | Legendary Unit | 7 | 5/6 | Serang 2 target (`multi2`) | 1.000 |
| Lotan Tujuh Kepala | Epic Fusion | 6 | 4/7 | Bekukan jalur lawan (`freezeLane`) | 1.000 |
| Baal Bangkit | Legendary Fusion | 8 | 6/8 | Bangkit sekali 3 HP (`revive3`) | 0.943 |

Counts: Common 2 / Rare 2 / Epic 2 / Legendary 2; Spell 1, Artefact 1,
Unit 6. All 10 ratios inside 0.90–1.10 (min 0.924 El, max 1.014 spell).
fx keys reuse existing engine behaviour exactly, except `artAsherah`
(+1 HP to your Canaanite units) which the coordinator must implement —
it is deliberately weaker than the Epic Aegis passive so the Common
artefact at cost 3 does not strictly dominate it. No AI-vs-AI simulation
was run for this set; ratios are formula balance only, same caveat as
`docs/catalogue-balance.md`. Watchlist: Anat at 1.000 with multi-attack
and Baal cloning Zeus's lane damage are the two to check first in the
real engine sim.

## Hero power, arena, voice, fusion

- **Hero power — Hujan Zaphon** (Baal, cost 2, `#c98a2e`): 1 damage to
  enemy units in one lane + heal weakest crystal 2; empty lane → heal 3.
  Benchmarked against Zeus (3 damage), Poseidon (wave + heal), Hades
  (token): neither half alone beats the benchmark it borrows from.
- **Arena — Istana Gunung Zaphon** (`zaphon`, unlock: beat Canaanite):
  cedar palace facade with **one open window** behind the opponent
  crystals (Baal sends thunder/rain through it), mountain-band +
  wave-band plinth bases (Baal stele pedestal), distant sea + cedars,
  rain particles only on hero power / Baal arrival. Pillars: pale
  limestone, cedar capital beams, abstract bull-horn capital, wave-band
  plinths sunk into the floor at the standard rim positions (lanes
  x −4.9/0/+4.9, mirrored pairs, never in a lane or before a crystal).
  No readable Ugaritic cuneiform, no cult statue. Palette spec in
  `ARENAS.zaphon` (arenas.js format); lane colours unchanged.
- **Voices** (`VOICES`, audio.js `{f,t}`-compatible): faction 139 Hz
  triangle; Baal 98 sawtooth (thunder baritone), Anat 220 square
  (fierce young alto), El 82 sine (aged decree bass), Asherah 175
  triangle (maternal contralto), Mot 65 sine (hollow whisper-bass),
  Yam 92 sine (sea rumble).
- **Fusions** (invented pairings, labelled): Lotan Tujuh Kepala =
  Yam + Scylla (Lotan himself is canonical, Yam's seven-headed serpent);
  Baal Bangkit = Anat + Phoenix (retells Anat destroying Mot and
  Shapash helping Baal return). `minCombinedCost` fallback +1 energy,
  as in cards.js.

## Research first — canonical forms

Primary evidence is the Ugaritic tablets from Ras Shamra (14th–13th c.
BCE), above all the Baal Cycle (KTU 1.1–1.6): Baal defeats Yam with two
clubs made by the craftsman Kothar-wa-Khasis, wins a cedar palace on
Mount Zaphon/Saphon through Anat's and Asherah's intercession with El,
opens its window to send thunder/rain, goes down into Mot's throat so
the earth dries, and returns after Anat splits/winnows/burns/grinds Mot
like grain with Shapash the sun goddess helping. El is the aged head of
the pantheon ("Father of Years", "Bull El", at the source of the two
rivers) whose consent is required but who rarely acts; Asherah/Athirat
is his consort and mother of the seventy gods; Anat is Baal's fierce
warrior sister/ally; Yam is Sea/Judge River granted kingship by El; Mot
is Death itself, whose cosmic mouth (one lip earth, one lip sky) swallows
Baal. Per-card form/head/body/limbs/clothing/weapons/symbols/colours/
variants/limits/mustNotChange are recorded in `RESEARCH` in the module;
key iconographic anchors:

- **Baal** — the Baal au foudre stele (Louvre AO 15775, found 1932 by
  the Temple of Baal at Ugarit): striding bearded god, horned helmet,
  braided locks, striped kilt, wide belt with curved dagger, club/mace
  raised overhead, other hand holding a plant-branching lightning spear
  point-down, standing over a mountain-and-sea pedestal. The stele has
  **no inscription**; identification rests on emblems + findspot. Card
  and model copy this pose exactly. Not Zeus (no eagle/himation), not
  the later demon Bael/Beelzebub, bull is association not his body.
- **Anat** — war/hunt goddess, epithet *btlt* "maiden" (status, not a
  purity claim), winged in Ugaritic texts. No inscribed image from
  Ugarit; inscribed Egyptian depictions (New Kingdom, Ramesses II era)
  show the tall atef crown with spear and shield. The card uses that
  Egyptian form and labels it as such. Her gore-wading battle scene and
  severed heads/hands are **not** depicted; no sexualised form (the old
  fertility reading is no longer consensus); Anat/Astarte confusion in
  uninscribed figurines is noted, not resolved by fiat.
- **El** — aged, grey-bearded, seated, one hand raised in blessing/
  decree, conical crown: from candidate Ugarit statuette/stele
  identifications, which are **uninscribed and inferred**. Bull beside
  the throne ("Bull El") and two river streams at the base. Never
  bull-headed, never a Yahweh depiction.
- **Asherah** — mature matriarch, long dress, sacred-tree branch,
  lioness at feet, sea accent ("Lady Athirat of the Sea"). Hathor-wig
  gold pendants from Ugarit are a debated identification. Fertility
  figurines are **not** copied: modest dress, no nursing/sexualised
  form. The artefact card is the sacred tree/pole flanked by ibexes
  (Hestrin's Lachish ewer reading); whether the pole *is* the goddess
  or her symbol/sanctuary is disputed and labelled as such.
- **Yam / Mot** — personifications (Sea, Death) with **no surviving
  unambiguous portrait**. Their humanoid forms are game interpretation
  built from text: Yam as dignified sea-prince rising from waves, hand
  raised in judgement, river staff (never Poseidon's trident, never a
  serpent body — Lotan is a separate ally); Mot as gaunt giant with
  vast open mouth, sceptres of bereavement and widowhood, cracked dry
  earth (never a skeleton, never Hades, hunger not horror-gore).
- **Lotan** — "fleeing/twisting serpent, tyrant with seven heads":
  exactly seven heads in art spec and model (verified `heads=7`).
- **Baal Bangkit** — invented fusion form: Baal stele pose + Shapash
  sun disc + rain + green shoots. Shapash appears as disc only.

### Respectful limits / honest limits

- "Canaanite" here means chiefly **Ugaritic** evidence: one northern
  coastal city (modern Syria), at the edge of Canaan proper, in one
  period, from royal archives. It is not a complete or uniform
  "Canaanite religion"; local cults varied and much is lost.
- Biblical portrayals of Baal/Asherah are polemical and were not used
  as form sources; no human-sacrifice or cult-ritual scene is depicted.
- Baal's parentage is inconsistent in the texts themselves (son of
  Dagan in epithet, El's son elsewhere); the doc/card avoid asserting
  one genealogy. Asherah-as-Yahweh's-consort inscriptions are disputed
  and not depicted. The seasonal (dry-summer/returning-rain) reading
  of the Baal–Mot fight is scholarly interpretation, labelled as such.
- Anat's atef crown is Egyptian iconography for a Levantine goddess;
  El's and Asherah's portraits rest on inferred identifications;
  Yam/Mot bodies are interpretation. All of this is stated in
  `RESEARCH`, not hidden.

## 2D + 3D spec (matching the research)

2D: flat painted panel facing screen, one subject/story moment, one
light source, restrained glow, correct anatomy/hands/weapons, text
typeset by UI never baked in (BLUEPRINT anti-AI-slop rules). Per-card
composition/palette/focus/mustNot in `ART_SPECS`; `artFocus.y` 0.34–0.48
so the UI crop keeps heads/weapons (apply as `object-position`).

3D: `buildModel(id, THREE)` procedural, base y=0, faces +Z,
`userData {idle(t), parts, meta}`, emergence scale by rarity
(Common 0.85 simple / Rare 1.1 clear / Epic 1.3 dramatic /
Legendary+Fusion 1.6 cinematic). No BoxGeometry — lathe robes/thrones,
ellipsoid bodies, tube horns/wings/necks/lightning, segment limbs.
Emerged form matches the art spec: Baal horned helmet + raised club +
branching lightning spear + kilt/dagger + mountain-sea base; Anat atef
+ layered wings + spear/shield; El seated throne + conical crown +
bull + two rivers; Asherah branch + lioness; Yam wave base/crown +
river staff; Mot animated jaw/maw + two sceptres + cracked base; spell
= cedar palace + window glow + cloud + rain + bolt; artefact = sacred
palm + date clusters + two ibexes; Lotan = coil + seven animated
heads. Idle: breathing bob, head turn, wing/weapon sway, jaw motion,
particles by rarity.

## Verification (this session)

- `node` import: `validateExpansion()` → `[]`; 8 faction cards
  (2/2/2/2, Spell 1, Artefact 1, Unit 6) + 2 fusions; ratios
  0.924–1.014, all inside 0.90–1.10.
- `buildModel` for all 10 ids against `game/vendor/three.min.js`:
  builds succeed, 24–69 meshes each, **0 BoxGeometry**, `idle(1.23)`
  runs, Lotan `parts.heads.length === 7`, unknown id → `null`.
- Not done (out of scope / coordinator): art painting, `artAsherah`
  engine wiring, hero-power/arena/voice integration, engine sim,
  in-browser visual QA of the models. No commit/push.

## Sources

- Baal, Ugarit evidence, Baal Cycle outline, stele description:
  https://www.biblicaltraining.org/library/baal
- Baal Hadad, Rider of Clouds, Asherah/Anat roles, palace window:
  https://www.worldhistory.org/audioplayer/en/1-652/
- Baal with Thunderbolt stele (Louvre AO 15775), horned helmet, raised
  club, plant/lightning spear, kilt/dagger, mountain-sea pedestal:
  https://en.wikipedia.org/wiki/Baal_with_Thunderbolt and
  https://ilarchive.com/en/artifacts/baal-with-thunderbolt-stele
- Anat: war/hunt, btlt maiden, winged in texts, Egyptian atef +
  spear/shield, Anat/Astarte identification problem:
  https://en.wikipedia.org/wiki/Anath
- Asherah/Athirat, mother of seventy, sacred tree, Lachish ewer ibexes,
  pole debate: https://cojs.org/understanding_asherah-exploring_semitic_iconography-_ruth_hestrin-_bar_17-05-_sep-oct_1991/
  and https://en.wikipedia.org/wiki/Asherah
- El: Father of Years, Bull El, source of two rivers, seated bearded
  candidate statuette (uninscribed):
  https://www.divinityatlas.com/canaanite-deities/worshipped-in/canaanite-religion/el
- Mot/Yam/Lotan: cosmic maw, sceptres, Judge Nahar, seven-headed
  Lotan, Kothar clubs: https://stason.org/TULARC/education-books/canaanite-ugaritic-mythology/07-Chaos-gods-death-gods-and-baneful-gods-Canaanite-Ugarit.html
- Pantheon overview, fragmentary evidence, Ugarit dating:
  https://the-epoch-institute.org/mythology/canaanite-and-ugaritic-mythology
