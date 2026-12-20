# Aether Duel — Catalogue, Balance & Art QC (Agent 1)

Canonical module: `game/src/cards.js` (ES module, browser + Node).
Stats/effect text/`fx` keys are byte-identical to `catalogue.py` and the
other builder's `game/src/data.js`, so the engine needs no changes to adopt
it. Added on top: `id` (= slug), `keywords`, `effectValue`, `art`,
`cardArt`, `artFocus`, `model` (3D archetype key for Agent 2), `flavour`,
`legendaryArrival`, `FUSIONS` with recipes, balance helpers, and
`validateCatalogue()` (returns `[]` — verified by importing the module in
Node).

## Counts (43 cards)

| Faction | Cards | Common | Rare | Epic | Legendary | Unit | Spell | Artefact | Fusion |
|---|---|---|---|---|---|---|---|---|---|
| Olympus | 12 | 2 | 4 | 4 | 2 | 10 | 1 | 1 | 0 |
| Sea | 12 | 2 | 4 | 4 | 2 | 10 | 1 | 1 | 0 |
| Underworld | 13 | 3 | 4 | 3 | 3 | 11 | 1 | 1 | 0 |
| Fusion (neutral pool) | 6 | 0 | 0 | 3 | 3 | 0 | 0 | 0 | 6 |
| **Total** | **43** | **7** | **12** | **14** | **10** | **31** | **3** | **3** | **6** |

There is no separate neutral faction: the 6 fusion cards are the shared
pool, summonable by any faction (2 units in one lane + 1 energy). Each
faction has exactly 1 spell + 1 artefact; Underworld carries one extra
common and one extra legendary (Medusa/Cerberus/Hades) instead of a third
epic unit.

Keywords use a controlled vocabulary (`KEYWORDS` export): shield, poison
(damage-over-time family, incl. burn), double, revive, buff, flying,
freeze, lifesteal, execute, heal, draw, root, pull, move, multi-attack,
spell-immune, hunt, enrage, crystal-damage. `fx` remains the exact
behaviour key for the engine.

Fusion recipes (`FUSIONS` export): Griffin Badai = Pegasus + Sprite Petir;
Ksatria Eclipse = Achilles + Charon; Leviathan Es = Hippocampus +
Kepiting Karang; Naga Aether = Pegasus + Scylla; Hydra Api = Minotaur Muda
+ Phoenix; Titan Aether = Hercules + Charybdis. Each also carries
`minCombinedCost` as an engine fallback (any 2 friendly units in one lane
at/above that combined cost) so a pure-faction deck is never locked out of
fusion — coordinator/engine decides which rule ships.

## Balance formula

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`,
target ratio 0.90–1.10. Recomputed from `cards.js` (not copied):

- All 43 cards in band. Ratio min **0.901** (Naga Aether), max **1.063**
  (Kepiting Karang), mean **0.955**.
- Mean ratio by faction: Olympus 0.953, Sea 0.964, Underworld 0.965,
  Fusion 0.920 (fusions deliberately cheapest on paper because they also
  consume 2 board units + 1 energy).
- Commons sit at the top of the band (1.04–1.06, efficient but fragile),
  legendaries at 0.92–0.94 (paying for game-ending effects), spells at
  0.91–1.01 (tempo premium already inside `effectValue`).

## Simulation (directional, not the engine)

Simplified greedy AI-vs-AI written for this check (3 lanes Api/Es/Badai
with lane effects, energy 3→8, deck 24 sampled from faction pool ×2, hand
5, crystal 30, Last Stand; major `fx` approximated; fusion and hero
powers excluded since both sides have them). 2,000 games per pairing,
first player randomised. Two artefact approximations were run as a
sensitivity check because Aegis/Trisula/Helm passives are the least
certain modelling choice:

| Pairing | Artefacts minimal | Aegis = shield-on-play |
|---|---|---|
| Olympus vs Sea | 53.8 / 46.2 | 68.9 / 31.1 |
| Olympus vs Underworld | 74.8 / 25.2 | 60.5 / 39.5 |
| Sea vs Underworld | 71.8 / 28.1 | 54.9 / 45.1 |

Average game length 7.2–7.9 rounds — shorter than the blueprint's 10–16
round target, which systematically favours Olympus direct damage and
punishes Underworld's revive/control identity. The 15-point swing from one
artefact assumption proves this sim is too crude to retune stats from.
**Decision: stats unchanged** (also keeps `catalogue.py`/`data.js` in
sync). Watchlist for the real engine sim (`game/sim.mjs`): if Underworld
still lands <45% there, apply this pre-checked buff package (every card
stays ≤1.10): Charon HP 6→7 (0.99), Thanatos HP 5→6 (0.98), Medusa HP
6→7 (0.97), Cerberus ATK 5→6 (0.99), Hades ATK 6→7 (0.99), Gorgon Muda
ATK 3→4 (1.04). If Olympus still >55%, first lever is Petir Olympus
cost 3→4 or Zeus lane damage 3→2, not unit stats.

## Art verification (anti-AI-slop QC)

- **Coverage: 43/43** raw panels in `game/assets/art/<id>.jpg` and 43/43
  pre-composed framed cards in `game/assets/cards/<id>.jpg`; filenames
  match catalogue ids exactly. No missing art, nothing regenerated.
- Inspected: `aether-duel-cards-v2.jpg` (Zeus/Athena/Phoenix/Kraken/
  Pemanah Api — clean hands, bow, owl, tentacles; restrained glow; text
  typeset, no baked garbled lettering), all four faction contact sheets
  (all 43 framed cards), and the raw panels of every suspect card.
- **Raw art is clean**: correct anatomy/hands/weapons in inspected panels
  (crab legs/claws, dragon wings/limbs, griffin, Cerberus' three heads,
  fisher's spear grip, nereid, Scylla's dog heads + serpent tail, sprite).
  No extra limbs, no garbled text, no over-glow found.
- **Real defect = framing crop, not the paintings.** Raw panels are tall
  with the subject mid-frame; `compose_cards.py` crops with a top-biased
  default focal (0.18), so framed cards chop the subject: Kepiting Karang
  shows no crab, Naga Aether and Griffin Badai show only wing edges,
  Nelayan Tombak loses the spear, Nereid/Scylla/Sprite Petir shrink to a
  corner, Cerberus shows 2 of 3 heads, Titan Aether's head is cropped.
- **Fix shipped in the catalogue**: every card carries `artFocus {x, y}`
  (subject focal point, y 0.30–0.55). The game UI must apply it as
  `object-position`/`background-position` when cropping `art` into the
  flat 2D hand card — that alone fixes in-game display.
- **Still needed (coordinator)**: re-run the compose step for the framed
  JPGs with the same focal table (replace the `FOCAL` dict/default in
  `compose_cards.py` with `artFocus.y` per card) so
  `game/assets/cards/*.jpg` and contact sheets match. I did not run the
  repo's compose scripts: an execution-risk flag was raised on repo
  command output in this session, so repo code was read as text only.
- Minor, accepted: Minotaur/Hippocampus are head portraits (no body),
  Achilles/Hades are back/profile views, Zeus/Athena differ between the
  v2 sample sheet and the faction sheets (two paintings each). None read
  as AI slop; Agent 2 should match the `art` panel, not the v2 sample.

## For Agent 2 (3D emergence)

`model` gives the archetype per card (e.g. `kraken-tentacles`,
`aether-dragon`, `spell-lightning`, `artefact-shield`); the emerged form
must match the `art` panel's creature, pose language, colours and
weapon/armour. `emergenceFor(card)` returns scale/arrival tier: common
simple, rare clear, epic dramatic, legendary + fusion cinematic
(`legendaryArrival: true`, 13 cards: 7 legendary units + 6 fusions).
Spells/artefacts manifest as 3D effect/object via their `spell-*` /
`artefact-*` model keys.
