# Aether Duel — Cross-Mythology Fusion System (FUNCTION agent: FUSION)

Canonical module: `game/src/mythology-fusions.js` (ES module, browser + Node).
Data + pure helpers only — no engine, `cards.js`, or mythology-module edits.
30 new fusions: **12 elemental / 9 secret / 9 counter**, every recipe pairing
units from **two different mythologies** (Greek Olympus/Sea/Underworld count
as one mythology, "Greek"). Every fusion is an invented combination, labelled
`(ciptaan)` in its epithet; none claims to be a figure from a real tradition.

## 1. Recipe design rules

1. **Exactly 2 ingredients**, both friendly **Units** (never Spell/Artefact,
   never a Fusion — no chain fusion), **in the same lane**, distinct cards.
2. **Cross-mythology by construction**: the two ingredients' mythologies
   differ. Same-mythology pairs may only use the generic elemental fallback
   (§3), never a named recipe in this set.
3. **At most 1 Legendary ingredient** (no god + god), combined ingredient
   cost **≤ 10**, printed cost **≤ 9**, ATK **≤ 7**, HP **≤ 9**, ≤ 2 keywords.
4. **Thematic legibility**: a recipe must read at a glance — shared element
   (elemental), lore mirror/opposite (secret), or opposing domains whose
   result answers a strategy (counter). If the pair needs a paragraph to
   justify, it is not a recipe.
5. **Ingredient reuse cap 2** across the 30 recipes, so no single cheap unit
   becomes the universal fusion key.
6. **Effect inheritance, not stacking**: the result carries ONE effect
   (priced in `effectValue`), evoking one or both ingredients. It never
   inherits both ingredients' effects, buffs, or shields.
7. Rarity follows printed cost: 3–4 Rare, 5–6 Epic, 7–9 Legendary. Every
   fusion, Rare included, gets the cinematic arrival (§7).

## 2. Balance: ratio band + fusion discount

Blueprint formula, identical to `cards.js`:

```
value  = atk + hp × 0.8 + effectValue
budget = cost × 2.1 + 0.6          (cost = printed fusion cost)
ratio  = value / budget            band 0.90–1.10 for every card
```

Fusions here are held to a **stricter cap, ratio ≤ 1.00** (actual range
**0.903–0.931, mean 0.917**), because the fusion discount must not be
counted twice.

**Fusion discount = ingredientCostSum − printedCost = 1** for every exact
recipe (elemental, secret, counter); **0** for the generic fallback. The
player also pays **1 energy** to fuse (counter fusions formed as a reaction
pay +1 more, cancelling their discount), so:

```
totalInvested = ingredientCostSum + 1 = printedCost + 2
```

Honest economics: that +2 is a **consolidation tax**. The result's printed
value sits deliberately a little below the two ingredients' combined value;
what the tax buys is one concentrated body (split damage no longer kills
half your investment), a freed lane slot (2 slots/lane), and the fusion
effect. Worked example — Rubah Panah Api: kitsune (3) + pemanah-api (3),
printed cost 5, pay 1 energy, total invested 7 for a 4/5 burn body worth
value 10.2 (ratio 0.919). Fusing two healthy units purely for stats is a
losing trade by design; fusing to consolidate a lane, trigger the effect,
or save two doomed bodies is the intended play. Secret fusions get **no
bigger discount** — a bigger discount would make them a worse deal, not a
reward; their reward is a larger effect share (mean `effectValue` 4.67 vs
elemental 2.20, counter 3.73) at the same discount and ratio.

## 3. Elemental fusions (12)

Ingredients share an element across mythologies. Elements: the three lane
elements **Api / Es / Badai** plus domain tags **Tanah / Malam** (recipe
tagging and arrival colours only; lanes never change). Each fusion lists
`[primary, secondary]`; the primary drives arrival colours and generic
eligibility.

**Generic elemental fallback** (so a pure-faction deck is never locked out
of fusion): any two friendly units in one lane sharing an element tag may
form an elemental fusion whose **primary** element matches and whose printed
cost ≤ their combined cost (discount 0), ratio ≤ 0.95. Exactly **one**
deterministic result is offered (highest printed cost, then lowest ratio) —
never a menu, because choosing the best effect for the situation is
unpriced power. An exact-recipe pair must form its named fusion, never a
generic result. Generic availability is intentionally uneven (e.g. a
Badai pair totalling 6 has no generic result; an Es pair totalling 6 forms
Kuda Penjaga Arus) — exact recipes are the reliable path.
`genericElementalOptions()` implements this; the coordinator must supply
element tags for non-ingredient cards (tag by lane affinity / fx family).

| Fusion | Mythologies | Recipe (combined) | Cost | ATK/HP | EffVal | Ratio | Effect |
|---|---|---|---|---|---|---|---|
| Rubah Panah Api | Japanese × Greek | kitsune + pemanah-api (6) | 5 | 4/5 | 2.2 | 0.919 | Panah api: bakar 1 |
| Kuda Sungai Kabut | Celtic × Japanese | kelpie + kappa (4) | 3 | 3/3 | 1.0 | 0.928 | Arus: pindah jalur sekali |
| Serigala Gerbang Es | Norse × Greek | fenrir + anjing-kubur (6) | 5 | 4/5 | 2.2 | 0.919 | Lacak: serang unit terlemah |
| Gadis Arus Nil | Slavic × Egyptian | rusalka + pendeta-nil (4) | 3 | 2/4 | 1.2 | 0.928 | Sembuhkan kristal 2 |
| Penjaga Gerbang Samurai | Mesopotamian × Japanese | lamassu-muda + roh-samurai (4) | 3 | 3/3 | 1.0 | 0.928 | Perisai: -1 damage pertama |
| Burung Perapian Malam | Slavic × Greek | domovoi + strix (4) | 3 | 3/2 | 1.8 | 0.928 | Hisap: sembuh sebesar damage |
| Sayap Angin Barat | Mesopotamian × Greek | pazuzu + harpy (8) | 7 | 5/7 | 3.4 | 0.915 | Terbang: lewati unit darat |
| Buaya Penjaga Sungai | Egyptian × Polynesian | sobek + taniwha (10) | 9 | 7/9 | 3.4 | 0.903 | Perisai: -1 damage pertama |
| Kucing Perapian Surya | Egyptian × Slavic | bastet + domovoi (6) | 5 | 4/5 | 2.2 | 0.919 | Perisai: -1 damage pertama |
| Penjaga Tanduk Hutan | Slavic × Greek | leshy + minotaur-muda (7) | 6 | 5/6 | 2.4 | 0.924 | Amuk: +1 ATK saat terluka |
| Kuda Penjaga Arus | Greek × Polynesian | hippocampus + taniwha (7) | 6 | 5/6 | 2.2 | 0.909 | Arus: pindah jalur sekali |
| Pemilih Genderang Badai | Japanese × Norse | raijin + valkyrie (8) | 7 | 5/7 | 3.4 | 0.915 | Terbang + petir 1 |

## 4. Secret fusions (9)

Exact pair only, **never** producible by the generic fallback. The pair is a
lore mirror or opposite (fire-that-returns × death-announcer, lava × river,
two choosers of the slain…). The album shows only a **hint** (in the module's
`hint` field), never the pair; first formation retires the hint, plays the
secret arrival variant, and records discovery. Secrets are not stronger on
paper (mean ratio 0.916, same discount 1) — they are effect-led and
knowledge-gated, so a discovered secret is a deck-building reward, not a
stat cheat. Hints must never be shown to the opponent or in matchmaking
previews.

| Fusion | Mythologies | Recipe (combined) | Cost | ATK/HP | EffVal | Ratio | Effect |
|---|---|---|---|---|---|---|---|
| Phoenix Ratapan | Greek × Celtic | phoenix + banshee (9) | 8 | 6/7 | 4.4 | 0.920 | Bangkit sekali dengan 3 HP |
| Tatapan Sungai Batu | Greek × Slavic | medusa + rusalka (9) | 8 | 5/7 | 5.4 | 0.920 | Tatapan: bekukan 1 unit |
| Penimbang Lentera | Egyptian × Greek | anubis + roh-pengembara (8) | 7 | 5/6 | 4.2 | 0.915 | Antar jiwa: bangkitkan unit murah |
| Raja Hutan Tanduk | Celtic × Slavic | cernunnos + leshy (10) | 9 | 6/9 | 4.4 | 0.903 | Strategi: unit segaris +1 ATK |
| Dua Pahlawan Liar | Mesopotamian × Celtic | enkidu + cu-chulainn (9) | 8 | 7/7 | 3.6 | 0.931 | Amuk: +1 ATK saat terluka |
| Penguasa Uap Lava | Polynesian × Japanese | pele + kappa (9) | 8 | 6/7 | 4.4 | 0.920 | Panah api: bakar 1 |
| Dua Pemilih Gugur | Celtic × Norse | morrigan + valkyrie (9) | 8 | 6/6 | 5.2 | 0.920 | Lacak: serang unit terlemah |
| Bintang Nyanyian Fajar | Mesopotamian × Greek | ishtar + siren (10) | 9 | 5/8 | 6.2 | 0.903 | Nyanyian: musuh segaris -1 ATK |
| Dua Penipu Ilusi | Norse × Japanese | loki + kitsune (8) | 7 | 5/6 | 4.2 | 0.915 | Ilusi: musuh segaris -1 ATK |

## 5. Counter fusions (9)

Opposing-domain pairs whose effect answers one named strategy
(`counterTarget`). A counter fusion may be formed **as a reaction** during
the opponent's turn — the only fusion class that can — at **+1 extra energy**
(total 2), which cancels its discount: timing is what you pay for. Formed
on your own turn it costs the normal 1 energy. The counter rider is priced
inside `effectValue` for the **base** effect, so every counter fusion stays
balanced even before the engine implements its rider; the rider must never
add raw stats, only targeting/keyword interaction. One new engine fx key is
needed: **`splitFusion`** (Penyeberang Tipu Daya splits an enemy fusion in
its lane back into its ingredients at 1 HP, exhausted — the existing
Kabut Styx fusion-counter in `engine.js` is the precedent). All other fx
keys reuse the `cards.js` vocabulary.

| Fusion | Mythologies | Recipe (combined) | Cost | ATK/HP | EffVal | Ratio | Counters | Effect |
|---|---|---|---|---|---|---|---|---|
| Penjaga Sayap Teka-Teki | Egyptian × Greek | sphinx + harpy (7) | 6 | 4/7 | 2.6 | 0.924 | flying | Tentakel: kunci 2 unit musuh |
| Pelahap Gerbang | Egyptian × Greek | ammit + anjing-kubur (8) | 7 | 5/7 | 3.4 | 0.915 | revive | Sentuhan maut: bunuh unit HP<=2 |
| Raksasa Serigala Amuk | Japanese × Norse | oni + fenrir (10) | 9 | 7/8 | 4.2 | 0.903 | freeze | Amuk: +1 ATK saat terluka |
| Ratapan Strategi | Celtic × Greek | banshee + athena (8) | 7 | 4/7 | 4.6 | 0.928 | buff | Nyanyian: musuh segaris -1 ATK |
| Penjaga Tatapan Batu | Egyptian × Greek | sphinx + gorgon-muda (8) | 7 | 5/6 | 4.2 | 0.915 | spell | Perisai gerhana: kebal spell |
| Penyeberang Tipu Daya | Norse × Greek | loki + charon (10) | 9 | 7/9 | 3.4 | 0.903 | fusion | Pisahkan fusion musuh segaris jadi bahannya (1 HP, lelah) |
| Benteng Sayap Karang | Greek × Japanese | kepiting-karang + tengu (7) | 6 | 3/8 | 2.8 | 0.924 | crystal-damage | Perisai: -1 damage pertama |
| Angin Hisap Malam | Mesopotamian × Greek | pazuzu + strix (8) | 7 | 5/6 | 4.2 | 0.915 | lifesteal | Sentuhan maut: bunuh unit HP<=2 |
| Manusia Liar Selat | Mesopotamian × Greek | enkidu + scylla (10) | 9 | 7/8 | 4.2 | 0.903 | multi-attack | Kepala banyak: serang 2 target |

## 6. Anti-dominant rules

The failure mode is one fusion becoming the correct play in every deck.
Defences, all encoded in `FUSION_RULES` / `fusionLegality()`:

1. **Ratio cap 1.00** for fusions (actual ≤ 0.931) and the consolidation
   tax (§2): fusion is never a free stat upgrade.
2. **Once per player per turn; max 1 fusion per lane; max 2 fusions per
   player on board.** No fusion spam, no three-lane fusion wall.
3. **Enters exhausted** — cannot attack the turn it forms (counter
   reactions included), so fusion cannot steal a same-turn crystal kill.
4. **No chain fusion** (a Fusion is never an ingredient), **max 1 Legendary
   ingredient**, combined cost ≤ 10, printed caps ATK 7 / HP 9 / cost 9.
5. **Not a free heal**: if both ingredients are below half HP, the result
   enters at half its printed HP (rounded up). Buffs and shields on
   ingredients are lost.
6. **Ingredients are removed from the game**, not sent to the graveyard:
   they cannot be revived separately afterwards. The only way back is a
   split counter, returning them at 1 HP, exhausted.
7. **No generic shopping**: generic fallback yields one deterministic
   result at discount 0; secret/counter are exact-recipe only; an
   exact-recipe pair cannot form a generic result instead.
8. **Counterplay exists at every level**: split effects (Kabut Styx
   precedent, Penyeberang Tipu Daya), freeze/root on the single
   concentrated body, execute on a wounded-pair fusion, and simply racing
   the other two lanes while the fusion lane is exhausted. A fusion
   concentrates risk as well as power — one removal spell answers two
   cards' worth of investment.
9. **Watchlist metric** for the engine sim: if any single fusion appears
   in >35% of winning decks or fusion decks exceed 55% win rate vs
   non-fusion at equal cost curve, first lever is raising its energy fee
   to 2 (not cutting stats), second is ratio → 0.90 floor.

## 7. Arrival animation spec

Exported as `FUSION_ARRIVAL` in the module. Total **2.4 s**, input locked
only **900 ms** (until the burst), skippable after 400 ms, reduced-motion
variant 600 ms crossfade with no camera move/shake. Particle cap 220,
shake 0.15 units, camera fov −6°.

| Phase | Time | What happens |
|---|---|---|
| Converge | 0–650 ms | Both ingredient cards lift, tilt toward each other, orbit the lane slot; primary/secondary element trails spiral inward; ingredient 3D forms shrink into their cards. |
| Merge | 650–1050 ms | Cards spin into one vertical fusion card (back to camera); aether ring contracts; rising two-note chime, one note per mythology voice profile. |
| Burst | 1050–1400 ms | Aether burst in primary element colour; camera push-in + small shake; card flips; name banner + recipe icons (ingredient portraits + mythology sigils) stay readable. |
| Emerge | 1400–2050 ms | 3D form emerges from the card at cinematic scale 1.6× (matching `emergenceFor` in `cards.js`): head/wings/tail first, lands with contact shadow + dust ring in the lane slot. |
| Settle | 2050–2400 ms | Idle breathing/sway begins, particles thin, camera returns; dimmed base ring marks it exhausted this turn. |

Per class: elemental = single element ring + lane-element icon pulse;
secret = double counter-rotating ring, gold-trim banner with "Fusion
Rahasia" tag, first-discovery album toast; counter = ring breaks outward
toward the countered lane, crossed-keyword banner icon, reaction formation
banner reads "Counter!". The emerged 3D form must match the card art
(same creature, pose language, colours) per the standing art rules; art
and models for these 30 do not exist yet — `art`/`cardArt` paths follow
the catalogue convention and `model` keys are archetype names for the
3D builder.

## 8. Migration note: existing fusion pool (coordinator decision)

The shipped pool does not follow the discount-1 standard. Greek exact
recipes range from discount −1 (Griffin Badai: combined 4 → printed 5) to
4 (Ksatria Eclipse: 10 → 6); mythology-module recipes reach discount 8–9
(e.g. Beruang Badai: veles 7 + zeus 8 = 15 → printed 6; Ratu Gagak
Eclipse: 15 → 7), several pair two Legendaries, and Singa Bersayap Aether
uses Griffin Badai — a Fusion — as an ingredient (chain fusion). Under the
economics of §2 those exact recipes are flavour, not value; the
`minCombinedCost` fallback is what makes them playable. Recommendation,
not applied here (files out of scope): either reprice existing exact
recipes to discount 1 with the caps of §6, or explicitly document them as
flavour recipes and keep the fallback as the economy. Do not ship both
standards silently.

## 9. Integration checklist (coordinator)

- Merge `MYTHOLOGY_FUSIONS` into the catalogue; run
  `validateMythologyFusions(mergedById)` (checks ingredient id/type/cost
  against the real catalogue, cross-mythology, discount, caps, ratio).
- Supply element tags for all Units (for the generic fallback).
- Implement `splitFusion` fx + counter reaction window (+1 energy) +
  exhausted-on-form + wounded-pair HP + removed-from-game ingredients.
- Art (30 panels, anti-AI-slop QC per card) and 3D models per `model` key.
- Album UI: secret hints, discovery state, recipe icons on arrival banner.

## QC evidence

`validateMythologyFusions()` → `[]` internally and cross-checked against a
merged catalogue parsed from `cards.js` + both mythology modules (113
cards; every ingredient exists, is a Unit, cost matches). 30 fusions,
12/9/9 class split, all cross-mythology, ingredient reuse ≤ 2, ratio
0.903–0.931 (band 0.90–1.10, fusion cap 1.00), discount 1 on every exact
recipe. `fusionLegality()` smoke-tested: exact secret accepted; generic
into secret, two Legendaries, and exact-pair generic shopping all
rejected; counter reaction charged 2 energy; wounded pair entered at
half HP. Generic fallback verified deterministic and primary-element only.
