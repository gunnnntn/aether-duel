# Aether Duel — Mythology Expansion Balance Plan (~48 factions × 8–10 cards)

Executable companion: `game/src/mythology-balance.js` (pure functions, UMD like
`data.js`; browser `window.AD.MYTH_BALANCE`, Node `require`). Every number in
this plan is either recomputed from the shipped catalogue or labelled an
estimate. If doc and module disagree, fix one in the same change.

**Design thesis:** at 48 factions, balance cannot be tuned faction-by-faction
by feel. It has to be a *budget system*: every card, hero power and fusion is
priced in the same value points against the frozen Greek baseline, static
validation rejects off-curve content before it reaches the sim, and the sim
then only has to catch interaction effects (keywords, curve, hero/fusion
loops) — not raw stat creep.

---

## 1. Baseline validation — Greek 43 (recomputed, not copied)

Formula (BLUEPRINT, frozen): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, `ratio = value / budget`, hard band **0.90–1.10**.

| Slice | n | Mean ratio | Min | Max | Mean cost |
|---|---|---|---|---|---|
| All 43 | 43 | **0.955** | 0.901 (Athena) | 1.063 (Kepiting Karang) | — |
| Non-fusion | 37 | **0.961** | 0.901 | 1.063 | — |
| Olympus | 12 | 0.953 | 0.901 | 1.042 | 4.17 |
| Sea | 12 | 0.964 | 0.911 | 1.063 | 4.50 |
| Underworld | 13 | 0.965 | 0.915 | 1.042 | 4.23 |
| Fusion pool | 6 | 0.920 | 0.902 | 0.928 | 6.67 |
| Common | 7 | 1.043 | 1.037 | 1.063 | 1.71 |
| Rare | 12 | 0.961 | 0.911 | 1.014 | 3.25 |
| Epic | 14 | 0.928 | 0.901 | 0.944 | 5.21 |
| Legendary | 10 | 0.925 | 0.902 | 0.939 | 7.50 |
| Unit / Spell / Artefact | 31/3/3 | 0.961 / 0.980 / 0.944 | | | |

Median ratio 0.931, SD 0.047, **0 cards out of hard band**. Three facts drive
the whole framework:

1. **Rarity is inversely priced.** Commons are the most efficient cards in
   the game (1.043), legendaries the least (0.925). Rarity buys effect
   complexity, scarcity (copy caps) and arrival drama — never a better ratio.
   Any expansion set whose legendaries average ~1.00 is power creep by
   definition (see §9: one existing set did exactly this, retuned 2026-12-21).
2. **Faction means sit in a 0.012 window** (0.953–0.965) despite different
   identities. Identity is distribution (curve, keywords, hero), not mean.
3. **Fusions are deliberately cheap on paper** (0.920) because they also
   consume two board bodies + 1 energy and arrive sick.

`validateRegistry()` on the Greek set (with `legacyFactions` for the 12–13
card pools) returns **0 errors, 11 warnings** — all real: Zeus hero over
budget, Hades hero under budget, 4 thematic fusion recipes that are stat
traps, Athena strictly dominated by Triton on paper (both 4/5 @5, Triton
effect 2.4 > 2.0, same keyword), Olympus has no answer keyword, Sea has no
card-advantage keyword. Warnings are the framework working, not noise.

## 2. Faction template (8–10 cards)

| | Cards | Common | Rare | Epic | Legendary | Unit | Spell | Artefact |
|---|---|---|---|---|---|---|---|---|
| Standard | 10 | 2 | 3 | 3 | 2 | 8 | 1 | 1 |
| Compact | 8 | 2 | 2 | 2 | 2 | 6 | 1 | 1 |

- Exactly **1 spell + 1 artefact** per faction (Greek pattern; the artefact
  is the faction's passive identity, the spell its tempo answer).
- Faction **mean ratio 0.945–0.970** (design), hard error outside
  0.935–0.980. Mean cost 3.9–4.7.
- ≥2 units at cost ≤2 (a faction that cannot open loses before its identity
  matters), ≥1 answer keyword (freeze/root/execute/pull), ≥1 card-advantage
  keyword (draw/revive). Greek itself warns on the last two — new factions
  don't get that excuse, because at 48 factions "no answer to X" becomes a
  hard-counter pairing.
- Greek 12–13 card pools are grandfathered. New factions are 8–10, full stop:
  pool size changes copy density in a 24-card deck, so pool size *is* a
  balance parameter.

## 3. Value formula & effect pricing

Design procedure (order matters):

1. Pick cost + rarity → target value = `budget × targetRatio` (§5).
2. **Price the effect first** from the table below (`EFFECT_PRICES`).
3. Spend the remainder on atk/hp. `effectValue` is an *input* priced from
   the table — never a plug reverse-engineered to make the ratio pass. A
   plug is circular: it makes every card "balanced" by construction and
   hides exactly the creep this system exists to catch.

Effect prices (value points, Greek-anchored; conditional × trigger
probability 0.5–0.8, repeatable passive × expected triggers, capped):

| Effect | Price | Anchor |
|---|---|---|
| Targeted damage, per point | 1.15 | spell bolt via tempo below |
| Lane damage, per point | 1.55 | Zeus lane-3 = 4.6 |
| All-lane damage, per point | 2.3 | Poseidon 2 = 4.6 |
| Direct crystal/life damage, per point | 1.35 | bypasses the board |
| Heal crystal / heal life, per point | 0.35 / 0.45 | Nereid heal-2 in eff 1.4 |
| Draw, per card | 1.6 | |
| Freeze 1 unit / freeze lane | 2.2 / 5.2 | Gorgon Muda / Medusa |
| Root 1 unit | 1.8 | Kraken root-2 in eff 4.6 |
| Shield (−1 first hit) | 0.5 | Greek range 0.1–0.6 |
| Flying | 1.1 | Pegasus / Harpy |
| Move once | 0.8 | Hippocampus |
| Pull | 3.6 | Charybdis — lane control is expensive |
| Execute (kill HP≤2) | 3.2 | Thanatos |
| Multi-attack (2nd target) | 2.6 | Scylla |
| Lane aura +1 ATK / enemy lane −1 ATK | 2.0 / 2.4 | Athena / Siren |
| Revive weak / cheap / self-3HP / epic | 0.6 / 2.4 / 5.2 / 4.6 | Tulang / Charon / Phoenix / Hades |
| Lifesteal / enrage / burn / spell-immune | 2.4 / 1.2 / 1.0 / 2.4 | Strix / Minotaur / Pemanah / Eclipse |
| Artefact faction passive (cost 4) | 8.5 | Aegis / Trisula / Helm, all three |
| 0/1 token body | 1.5 | 0.8 body + blocking/fusion-fodder premium |

**Spells pay a tempo premium:** `spell effectValue ≈ raw price × 1.9`
(bolt: 3 dmg × 1.15 × 1.9 = 6.6, shipped 7.0; wave/fog land similarly).
Instant, unblockable, no summoning sickness is worth roughly double.
**Artefacts price the whole game**, not one trigger: 8.5 at cost 4 is the
anchor; a stronger passive must cost 5 or narrow its scope, not quietly
become 9.5 at cost 4.

Worked example — new Epic unit, cost 5, freeze-1 + shield:
target value = 11.1 × 0.93 = 10.32; effect = 2.2 + 0.5 = 2.7;
stats budget 7.62 → 4/4 (7.2) gives ratio 0.892 ✗ too weak, 4/5 (8.0)
gives 10.7/11.1 = 0.964 — above Epic design band, so either cost 6
(12.2/13.2 = 0.924 ✓) or drop the shield (4/5 + freeze = 10.2/11.1 =
0.919 ✓). That negotiation *is* card design under this system.

## 4. Hero power budget

Hero power: **2 energy, once per turn, no card consumed, repeatable all
game.** Priced in hero value points (HVP) with the same effect table but
**no spell tempo premium** — repeatability is the premium. Budget:
**2.2–3.2 HVP per use, target 2.7.** The empty-board fallback must be worth
60–80% of the main mode (never a dead button, never better than playing
into a board). A hero outside the band is compensated in the faction mean
ratio: ∓0.01 mean ratio per ±0.5 HVP beyond the band.

Greek calibration (estimates from the price table; expected-value
assumptions stated):

| Hero | Estimate | Notes |
|---|---|---|
| Zeus (Olympus) | **~3.9 HVP** | 3 dmg targeted, 5 vs fusion/legendary (expected ≈3.4 dmg × 1.15); fallback 2 crystal = 2.7 (69% ✓). Grandfathered outlier — strongest hero in the game, paid for by Olympus' lowest faction mean (0.953). Do not copy this template. |
| Poseidon (Sea) | ~2.3 HVP | 1 dmg to densest lane (expected ~1.4 targets) + heal 2. In band. |
| Hades (Underworld) | ~1.5 HVP | 0/1 token; fallback drain-2 + heal-2 only when board is full (rare, conditional). Under band — compensated by Underworld's highest mean (0.965) and revive identity. The token's real value is fusion fodder, which is why fusion gating (§6) matters more than its HVP. |

Expansion heroes already drafted land ~1.85–3.4 HVP by the same pricing
(Norse draw+1dmg ≈2.75 ✓, Egyptian ≈1.85, Japanese ≈1.95, Mesopotamian
≈1.95, Polynesian ≈1.1–1.2, Celtic ≈1.2 with a draw fallback *stronger*
than its main mode ✗, Slavic 2dmg+freeze ≈3.4 ✗ over band). Two rules fall
out: (a) heal/move-only heroes are systematically under budget — pair them
with draw, damage or a body; (b) check the fallback share, two drafted
heroes fail it. Registry entries must carry structured
`hero.effects[]`/`fallbackEffects[]` so `validateHero()` can price them;
desc text alone is unbalanceable and the validator warns on it.

## 5. Rarity power curve

Design bands (warning outside) inside the 0.90–1.10 hard band (error):

| Rarity/type | Band | Target | Cost | Copy cap | Effect-share cap | Keywords |
|---|---|---|---|---|---|---|
| Common | 0.99–1.08 | 1.04 | 1–3 | 3 | ≤30% | ≤1 |
| Rare unit | 0.92–1.02 | 0.96 | 3–4 | 3 | ≤60% | ≤2 |
| Epic unit | 0.90–0.95 | 0.93 | 4–6 | 3 | ≤55% | ≤2 |
| Legendary | 0.90–0.95 | 0.925 | 6–8 | 2 | ≤45% | ≤3 |
| Spell | 0.90–1.03 | 0.97 | 3–4 | 3 | — | — |
| Artefact | 0.90–0.97 | 0.94 | 4 | 1 | — | — |
| Fusion | 0.90–0.95 | 0.92 | 5–9 nominal | 0 (summoned) | — | ≤3 |

The curve is deliberately *downward*: cheap cards are efficient but fragile
and low-impact; expensive cards are inefficient but game-ending. That is
what "no dominant card" means mechanically — a legendary must win by
*mattering*, not by being a better rate than a common.

## 6. Fusion budget

Fusion consumes 2 friendly units in one lane + 1 energy, arrives sick,
frees one slot. **The result tier is gated by the ingredients' combined
cost** — the single most important rule in this document:

| Combined ingredient cost | Result | Nominal cost | Value range |
|---|---|---|---|
| < 4 | **cannot fuse** | — | — |
| ≥ 4 | Epic fusion | 5 | 10.0–10.5 |
| ≥ 5 | Epic fusion | 6 | 11.9–12.5 |
| ≥ 6 | Legendary fusion | 7 | 13.8–14.5 |
| ≥ 8, or legendary pair, or fusion ingredient | Legendary fusion | 9 | 17.6–18.5 |

Why mandatory: without the gate, two 1-cost units (combined value 5.6)
become a 13.8-value legendary — a +8.2 swing for 1 energy. The engine has
already produced this failure once (comment in `engine.js`: ready/token
fusion put Underworld at 62.7% vs Olympus). At 48 factions, token-generating
heroes and cheap-token factions multiply the exploit surface. The current
engine `previewFusion` (faction-pair/lane only, no cost gate) **must** gain
the combined-cost gate before expansion factions ship; `cards.js` FUSIONS
already carries the right `minCombinedCost` values (4/5/5/6/6/8).

Economics check (`fusionEconomics`): `delta = fusionValue − ingredientValue
− 2.1 (energy)` must land in **[−4.5, +2.3]** judged at practical
ingredient costs. Greek thematic recipes mostly fail as *recipes*
(Eclipse delta −10.3, Hydra −8.7, Titan −8.5, Naga −7.1; Griffin −1.1 ✓,
Leviathan −2.0 ✓) because they pair expensive named cards into mid-tier
results. Conclusion: **recipes are flavour, tiers are balance.** A recipe
pair's combined cost should sit within [nominalCost−2, nominalCost+1], or
the recipe is a trap new players will fall into.

Pool size: fusion is a **shared pool of ~12–18 cards** (3 lanes × tiers +
archetype-pair secrets: light/dark, sky/sea, death/rebirth… — keyed by
archetype *tags*, not 1,128 faction pairs). Each new faction adds **2
thematic recipes into the shared pool**, never a private fusion card.
48 private fusions would be undraftable, unsimmable bloat — and the one
existing set that added 8 private fusions originally priced them at mean
ratio 0.990 vs the Greek pool's 0.920 (retuned to 0.938, §9).

## 7. Winrate targets & sim harness extension

### Targets

- **Field winrate** (vs the whole field, equal deck quality, seeded
  independent personalities, alternating first player): design target
  **47.5–52.5%**, hard gate **45–55%**.
- **Pairwise:** outside **40–60%** is flagged even if both field rates are
  green. Rock-paper-scissors counters are identity; a 65% pairing is a bug.
- **Mirror first-player:** 48–52% (second-player coin compensation is
  already in the engine; verify it still holds per faction, token/aggro
  factions bend it most).
- Game shape: avg rounds 10–16, fusions/game 1.5–3.5 (fusion is an event,
  not a per-turn routine — a 60-game smoke of the current build showed
  6.77 fusions/game, directional only, but exactly the metric to watch),
  0 crashes, 0 illegal actions.

Sample-size honesty: 400 games/pairing = 95% CI ±4.9pp, 1,000 = ±3.1pp,
1,500 = ±2.5pp, 3,000 pooled field games = ±1.8pp. A 45–55% gate cannot
be *certified* near the edges with 400 games; `winrateVerdict()` therefore
reports rate + Wilson CI + `provenOutOfBand` (CI fully outside the band).
Red-and-proven = retune. Red-but-unproven = sample more, don't touch stats.

### Harness: sim.mjs reads the registry, nothing hardcoded

Registry contract (single source of truth for engine, draft, sim):

```js
{ cards: [ /* every card incl. Fusion + Neutral pools */ ],
  factions: { FactionId: { hero: { cost: 2, effects: [...], fallbackEffects: [...] },
                           ally: [FactionId...], tags: ['light','storm',...] } },
  fusions: [ { id, recipe: [id, id], minCombinedCost, energyCost: 1 } ] }
```

Prerequisites outside this agent's files, flagged for the coordinator:
engine hero dispatch must key off registry `hero.fx`, not an
Olympus/Sea/Underworld if/else; `previewFusion` must enforce the §6 cost
gate and resolve results by tier × lane/tag; `buildDeck`/draft must build
hybrid pools (§8). Until then, expansion factions literally cannot be
simmed — the sim would silently play them as Underworld.

Staged plan (`SIM_STAGES` / `simBudget(48)`): 48 factions = **1,128
pairings**; full matrix at 1,000/pairing = 1.13M games is a release gate,
not an iteration loop.

| Stage | Content | Games @48 | Gate |
|---|---|---|---|
| 0 static | `validateRegistry()` | 0 | zero errors |
| 1 smoke | mirror 200 + vs 3 Greek anchors ×200 | 38,400 | 0 crash/illegal, mirror 48–52%, no gross outlier |
| 2 field | pooled ≥3,000/faction vs sampled field (Swiss/Elo pairing) | 72,000 | field 45–55%, CI reported |
| 3 pairwise | flagged counters only, 1,500/pairing | targeted | none outside 40–60% unexplained |
| 4 full matrix | 400/pairing, nightly/pre-release | 451,200 | Greek anchor triangle still 45–55% (drift detector) |

At the measured sim speed (~60 games in 0.54s CPU on this VM) stage 2 is
~11 min CPU single-threaded, trivially shardable by seed; stage 4 ~1h.
Keep the existing sim hygiene: personalities drawn independently per side
(personality advantage must not masquerade as faction imbalance),
alternating first player, fixed deck quality 0.65 with 0.4/0.85 sensitivity
runs, seed manifest recorded per run. Add per-faction metrics: field WR +
CI, worst/best pairing, first-player WR, avg rounds, fusions/game, hero
uses/game, and per-card play-rate / winrate-when-played **compared within
cost band only** (expensive cards show 59–78% when played because they're
played from ahead — selection bias, already documented in BLUEPRINT; never
retune from raw card winrate).

Retune lever order (one lever per iteration, faction mean ratio moves
≤0.02 per patch, re-run stage 1+2 before touching anything else):
hero fallback → spell cost → artefact scope → legendary effect → epic
stats → common stats last (commons define the curve everyone else is
priced against).

## 8. Draft pool rules

The arithmetic that forces hybrid draft: a 24-card deck under copy caps
(artefact 1 / legendary 2 / else 3) needs pool capacity ≥24. Greek 12–13
card pools hold 32–34. A **10-card pool holds 26** (near-max copies of
everything; draft offers are theatre). An **8-card pool holds 20 — the
deck is literally unbuildable.** So 8–10 card factions draft hybrid:
**primary faction + one allied faction + shared neutral pool.**

Deck composition (validator: `validateDeckComposition`):

- 24 cards; **primary ≥14**, **ally ≤8 from exactly one faction**,
  **neutral ≤6**, fusion cards never drafted.
- Artefact ≤1 total, legendary copies ≤4, spells ≤4.
- Curve: ≥8 copies at cost ≤3, ≤4 copies at cost ≥7, avg cost 3.6–4.8.
- Copy caps unchanged: artefact 1 / legendary 2 / else 3.

Offer generation: 1-of-3, source weights primary 1.0 / ally 0.45 /
neutral 0.35, rarity weights inherited from `meta.js`
(Common 6.75 / Rare 7 / Epic 5.6 / Legendary 3.275 ≈ buildDeck quality
0.65). Guarantees: every 3rd offer set includes a cost ≤3 card; legendary
pity by pick 18 if none offered; artefact/spell pity by pick 16. Allies are
declared per faction in the registry (thematic neighbours — Norse↔Slavic,
Egyptian↔Mesopotamian…), not free choice, or draft collapses into
best-of-48 soup and faction identity dies.

Neutral pool: 12–16 shared cards, Common/Rare only, ratio ≤1.02, no
legendary — curve filler and generic answers. It is also the pressure
valve: a faction missing an answer drafts it neutrally instead of the
faction card being buffed into a counter for everything.

## 9. Anti-power-creep rules & audit of existing expansion sets

1. **Formula frozen.** Changing 2.1/0.8/0.6 re-baselines every card ever
   printed; it requires revalidating the full registry and a Greek-anchor
   sim, not a quiet edit.
2. **Batch drift cap:** any new batch's non-fusion mean ratio within
   **±0.01** of Greek 0.961; per-rarity mean within ±0.015 of Greek rarity
   means. Drift is measured per batch, so creep can't hide inside a
   400-card average.
3. **No strictly-better card** (`findDominated`): same cost+type, atk/hp/
   effect all ≥, keywords superset, one strict → justify by identity in
   writing or retune. (Athena/Triton is the standing Greek example.)
4. **Stat caps** (Greek maxima): atk ≤ cost+1, hp ≤ cost+3.
5. **Effect caps:** direct crystal damage from hand ≤3; lane damage ≤3;
   draw ≤2; freeze-lane only Legendary/Fusion cost ≥7; revive-epic only
   Legendary cost 8; keywords ≤2 (3 only Legendary/Fusion at ratio ≤0.93).
6. **New keyword/fx** ships with a price in `EFFECT_PRICES`, a counterplay
   answer available to other factions, and a sim tag — or it doesn't ship.
   Unpriced effects are where creep enters.
7. **Hero/fusion budgets are caps, not suggestions** (§4/§6); compensation
   for an over-budget hero is paid in faction mean ratio, visibly.
8. **Identity via distribution, not mean:** archetype tags, curve shape,
   keyword mix, hero/fusion flavour. Two factions may not differ by mean
   ratio and call it identity.
9. **One lever per patch** (§7 order); every patch re-runs stage 0–2 and
   the Greek anchor triangle. If the anchors move, the patch moved the
   game, not the faction.

**Audit of the two expansion modules already in the tree** (recomputed):

| Set | Cards | Mean ratio | Legendary mean | Verdict |
|---|---|---|---|---|
| Greek baseline | 43 | 0.955 (non-fusion 0.961) | 0.925 | — |
| Norse/Egyptian/Japanese | 30 (3×10) | 0.952 | 0.919 | ✅ aligned; minor warnings (Valkyrie common 0.917 under Common band, two epics 0.955, heroes unpriced in registry form) |
| Celtic/Mesopotamian/Slavic/Polynesian | 40 (4×8 + 8 fusion) | **0.958** (was 0.993) | **0.940** (was 0.992) | ✅ retuned 2026-12-21: faction means 0.959–0.967, non-fusion 0.964 vs Greek 0.961, fusions 0.938 (all 0.90–0.95); still open: private fusions vs shared pool, 8-card pools capacity 20 < 24 (draft hybrid) |

The second set was a textbook illustration of why rule 2 exists: every card
was individually inside 0.90–1.10, yet the set was ~3–7% stronger than Greek
across the board and would have field-winrated above the gate against older
factions. **Fixed 2026-12-21** (in `myth-celtic-meso-slavic-poly.js`):
shifted down ~0.03 mean ratio — legendaries −1 HP each (0.992 → 0.940),
fusions into 0.90–0.95 (mean 0.938), epic/rare effect trims, commons
untouched; set mean 0.993 → 0.958, non-fusion 0.964 vs Greek 0.961.
Still open before integration: fold its fusions into the shared pool
and draft it hybrid (8-card pool capacity).

## 10. Integration checklist (coordinator-owned files)

- [ ] Registry module merging all faction modules into the §7 contract,
      with structured hero `effects[]` and ally/tag declarations.
- [ ] Engine: hero dispatch by registry fx; fusion combined-cost gate +
      tier×lane/tag result resolution; hybrid `buildDeck`.
- [ ] Draft (`meta.js`): hybrid offers, composition validator, pity rules.
- [ ] `sim.mjs`: factions/pairs from registry, staged runs, CI + metrics
      output, seed manifest. No hardcoded faction list anywhere.
- [ ] CI/pre-commit: `validateRegistry()` zero errors on the merged
      registry (Greek passed as `legacyFactions`).
- [x] Retune Celtic/Mesopotamian/Slavic/Polynesian set per §9 (done
      2026-12-21, mean 0.958); price all drafted hero powers per §4
      before it enters the registry.

Usage:

```js
const B = require('./game/src/mythology-balance.js');
const problems = B.validateRegistry(registry, { legacyFactions: ['Olympus','Sea','Underworld'] });
B.summarize(registry.cards);            // baseline-style table, any card list
B.winrateVerdict(wins, games);          // {rate, ci95, verdict, provenOutOfBand}
B.simBudget(48);                        // {pairings: 1128, fieldGames: 72000, ...}
```
