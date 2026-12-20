# Aether Duel — Mythology Expansion: BALTIC (8 cards)

Module: `game/src/myth-baltic.js` (plain script, browser `window.AD.MYTH_BALTIC`
+ Node `module.exports`, same contract as `myth-norse-egypt-japan.js`).
Only these two files were created; nothing was wired into the engine,
catalogue, arena table, audio map, or art folders, and nothing was
committed/pushed. Coordinator integration is listed at the end.

## Research first: canonical forms used (and what was rejected)

Baltic material is reconstructed from scarce early written records plus late
folklore — chiefly Lithuanian *dainos* / Latvian *dainas* folk songs — so
Lithuanian and Latvian forms differ and no single "canon" exists. This set
uses Lithuanian head-names (Perkūnas, Saulė, Žaltys) with Latvian cognates
noted (Pērkons, Saule, zalktis), because the named figures in the brief are
the Lithuanian forms. Britannica's summary confirms the core cast: sky gods
Dievs, Perkons the thunderer, Saule the sun goddess, Mēness the moon; Laima
personifying destiny determined at birth; Velns as the (later demonised)
underworld figure; world tree at the centre.

- **Perkūnas** (Lv Pērkons, OPr Percunis): thunder/lightning/storm, enforcer
  of cosmic order, pursues Velnias who hides in trees/water/stones or as a
  black animal; lightning splitting an **oak** is his strike landing. Depicted
  fiery/**red-bearded**, wielding an **axe or hammer**, riding a chariot drawn
  by **he-goats**. → Card: red beard + axe (chosen over hammer to avoid a
  Thor/Mjolnir copy) + goat chariot + split-oak/storm cloud; lane lightning
  reuses engine `zeusLane`. Not a Zeus toga/laurel copy.
- **Saulė** (Lv Saule): **feminine** sun, motherly protector (esp. of orphans
  and the unlucky), drives a **copper/golden horse chariot** across the sky,
  rests/sails on the sea at night, associated with **amber**, spinning/weaving,
  white dress with golden/silver shawl and crown. → Card: white+gold dress,
  amber necklace + sun disc, copper horse chariot, dawn heal/buff. Not Apollo.
- **Laima**: fate/luck determined **at birth** (also marriage/death), patroness
  of pregnant women, **spins/weaves the thread** of a life, associated with the
  **linden tree** and the **cuckoo** whose calls count remaining years; even
  she cannot alter the fate she pronounces. → Card: distaff + red fate-thread,
  linden branch, cuckoo companion; draw (fate revealed) + freeze (fate fixed).
  Not a grim-reaper/scissors figure, not a witch caricature.
- **Velnias** (Lv Velns/Vels): older chthonic god of the **dead and cattle**
  (cattle = wealth/pasture of the other world), shapeshifter appearing as a
  **black goat/dog** or a man betrayed by one flaw (limp/**hoof foot**), hiding
  from Perkūnas; only after Christianisation flattened into "the devil".
  → Card: dark shepherd-like man, black-goat companion, one hoof foot, bog
  pasture; move (shapeshift/reposition) + hunt weakest. **Explicitly not**
  red skin, pitchfork, bat wings, or devil caricature.
- **Žaltys** (Lv zalktis): harmless **grass snake**, sacred animal of Saulė,
  household guardian kept by the stove, fed **milk**, brings harvest/wealth;
  killing it brings misfortune; yellow neck-collar markings. → Common shield
  unit with milk bowl; no fangs/hood — it is not a venomous serpent.
- **Aitvaras** (Lv pūķis): household wealth spirit as a **fiery flying
  serpent/drake**, in variants a fiery rooster/bird trailing sparks, bringing
  **stolen grain/milk/gold** to its keeper; morally ambiguous. → Rare flying
  + burn, serpent body + rooster crest + grain sack. Not a western dragon.
- **Gabija**: sacred **hearth fire** itself / its guardian, fed bread, salt
  (and beer), banked under ash at night, protector of home/family; eternal
  fire also at the Old Prussian sanctuary Romuva/Romowe. → Rare artefact is
  the hearth fire in a stone ring with bread+salt offerings, no human figure.
- **Daina Fajar** (spell): not a deity — the *daina/dainos* song tradition is
  the main vessel that preserved this mythology, so the spell is four ribbons
  of song-light (the daina quatrain) under a plain sun disc over lindens.
- **Arena "Alkas Ek Suci"**: *alkas/alkai* sacred groves (inviolable oaks and
  lindens, unpolluted springs) + Romuva's eternal fire under a great oak.
- **Banned motif**: the Latvian *ugunskrusts / pērkonkrusts* (thunder-cross)
  is a swastika-form sign. Whatever its pre-20th-century folk history, it is
  **not used** in any art/3D/arena spec here (hate-symbol association in a
  shipped game). Substitutes: oak leaf, plain sun disc, wavy žaltys line,
  linden, woven sash stripes.

Left out deliberately (8-card cap): Dievas/Dievs (sky father — hero-power
faction is headed by Perkūnas instead), Mēnulis/Mēness (moon, Saulė's
unfaithful husband), Aušrinė/Auseklis (morning star), Žemyna/Māra (earth
mother), Kaukas (household spirit), Medeina (forest/hunt). They are the
natural second wave; none is silently merged into another card.

## Roster & balance

Formula (same as `cards.js`): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10. Recomputed by importing
the module in Node; `validate()` returns `[]`.

| Card | Rarity | Type | Cost | ATK/HP | effectValue | Ratio | Effect (fx) |
|---|---|---|---|---|---|---|---|
| Žaltys | Common | Unit | 2 | 1/4 | 0.6 | **1.000** | Shield −1 first damage (`shield`, engine) |
| Daina Fajar | Common | Spell | 3 | – | 6.6 | **0.957** | Heal crystal 2, lane units +1 HP (`spellDaina`, new) |
| Aitvaras | Rare | Unit | 3 | 3/3 | 1.4 | **0.986** | Flying; burn 1 on attack (`aitvarasBurn`, new) |
| Api Suci Gabija | Rare | Artefact | 4 | – | 8.2 | **0.911** | Your units −1 damage taken (`artAegis`, engine) |
| Laima | Epic | Unit | 5 | 3/6 | 2.6 | **0.937** | Draw 1, freeze 1 enemy (`laimaFate`, new) |
| Velnias | Epic | Unit | 6 | 5/6 | 2.2 | **0.909** | Move lane once, hunt weakest (`velniasShift`, new) |
| Perkūnas | Legendary | Unit | 8 | 7/6 | 4.2 | **0.920** | Lightning 3 to one lane (`zeusLane`, engine) |
| Saulė | Legendary | Unit | 8 | 5/8 | 4.4 | **0.908** | Your units +1 HP, lane enemies 2 dmg (`sauleDawn`, new) |

Split check: Common 2 / Rare 2 / Epic 2 / Legendary 2; Unit 6 / Spell 1 /
Artefact 1. Mean ratio 0.941; commons most efficient, legendaries cheapest
on paper (paying for arrival effects), matching the base catalogue's curve.
No simulation was run: 8 cards cannot form a standalone deck pool, so any
win-rate number would be invented. Balance is formula-only until the
coordinator merges the faction into `game/sim.mjs` decks.

New-fx fallbacks if the engine branch is deferred (behaviour then differs
from card text — coordinator must not ship text/fx mismatch silently):
`spellDaina`→`spellFog` shape is wrong; nearest is a heal-only spell, so
prefer implementing it. `aitvarasBurn`→`flying` (loses burn).
`laimaFate`→`freeze1` (loses draw). `velniasShift`→`moveOnce` (loses hunt;
note engine `isFlying`/targeting checks fx strings, so `huntWeak` alone
would lose the move). `sauleDawn`→`poseidonWave` is wrong (hits all enemy
units, no heal); implement or cut the heal from text and re-price.

## Hero power, arena, voice, fusion

- **Faction** `Baltic` ("Baltik", god Perkūnas, colour `#c98a2e` amber).
  Hero power **Kapak Perkūnas** (2 energy): 1 damage to an enemy unit in the
  densest lane and your Baltic units there +1 ATK this turn; no enemy unit →
  2 damage to the weakest crystal. Comparable to existing 2-energy hero
  powers; needs a Baltic branch in engine `heroPower()` + AI move gen.
- **Arena** `alkas` — "Alkas Ek Suci", unlock "Menang melawan kubu Baltik".
  Palette object uses the exact `arenas.js` field names (sky/fog/hemi/sun/
  fill/stone/marble/rock/trim/trimEmissive/rune/heart/heartEmissive/flame/
  flameLight/clouds/cloudOpacity/ambient/pillarH/lintel). Props: vast sacred
  oak with amber lightning scar behind far crystals, lindens, Gabija hearth
  ring at floor edge (never in a lane/in front of a crystal), amber sun disc
  + wavy žaltys carvings, sash bands, milk bowl. No lintel; oak canopy frames
  the far crystals. No thunder-cross anywhere.
- **Voices** (`audio.js` `{f,t}` shape): perkunas 92 Hz sawtooth (deep boom,
  thunder roll), saule 247 Hz sine (warm soprano, dawn bell), laima 196 Hz
  triangle (calm alto, cuckoo cadence), velnias 73 Hz sine (low dry whisper,
  never a demonic growl), Baltic fallback 139 Hz triangle (daina phrasing).
- **Fusion recipes** into the existing 6-card pool (no new fusion cards/art):
  Griffin Badai = Žaltys + Aitvaras (min combined cost 5);
  Naga Aether = Aitvaras + Velnias (8);
  Ksatria Eclipse = Laima + Saulė (8). All +1 energy, `FUSIONS` shape matches
  `cards.js`.

## 2D + 3D spec (matching the research)

`ART_SPECS` in the module is the binding painting brief per card: palette,
pose, `must` (canonical attributes), `mustNot` (caricatures/copies/banned
motif). Panels: tall raw art, no baked text, subject at `artFocus`
(y 0.34–0.52); UI must crop with `artFocus` as object-position. Art files do
**not** exist yet — `assets/art/<slug>.jpg` / `assets/cards/<slug>.jpg` are
placeholder paths for the art pipeline.

`MODEL_SPECS` + `buildModel(slug, THREE)` give a living procedural model per
card (ellipsoids/tapered limbs/lathe/tube; no boxes), base y=0, faces +Z,
`userData.idle(t)/parts/meta`, `registerModels(registry)` for the models
registry. Canonical attributes carried into 3D: žaltys yellow collar + milk
bowl, no fangs; aitvaras wings + rooster crest + grain sack + spark
particles; Gabija stone hearth ring, animated flame, bread/salt; Laima
distaff, flax, red fate-thread tube, linden branch + bobbing cuckoo; Velnias
staff, black-goat companion, one hoof foot; Perkūnas red beard, axe, storm
cloud + sparks, oak branch, two-goat copper chariot; Saulė sun disc + amber
necklace + gold shawl, two-horse copper chariot. Spell manifests as sun disc
+ four song ribbons + linden leaves. Emergence scale by rarity matches
`cards.js` (Common 0.85 / Rare 1.1 / Epic 1.3 / Legendary 1.6 cinematic).

Verified in Node with the vendored THREE r160: `validate()` → `[]`; all 8
`buildModel` calls succeed and `idle(1.23)` runs; mesh counts 14–75.
**Limit:** legendary chariot models are tall (`meta.height` ≈ 4.27 after the
1.6 emergence scale, animals extend +Z) — the coordinator should normalise
by `meta.height`/slot footprint or accept cinematic oversize; this was not
visually rendered, so proportions/overlap are unverified on screen.

## Integration checklist (coordinator, not done here)

1. Append `CARDS` to the catalogue; add `Baltic` to `FACTIONS`; merge
   `VOICES`; drop `ARENAS.alkas` palette into `arenas.js` + build props;
   add `FUSIONS` recipes; `registerModels` into the model registry.
2. Engine: implement `spellDaina`, `aitvarasBurn`, `laimaFate`,
   `velniasShift`, `sauleDawn`, Baltic hero power (+ AI legal-move gen),
   and check fx-string checks (`isFlying`, artefact passives — `artAegis`
   already applies to any owner, which matches Api Gabija's text).
3. Art pipeline: paint 8 panels from `ART_SPECS`, compose framed cards with
   `artFocus`, QC hands/anatomy/no baked text/no thunder-cross.
4. Balance: add Baltic to `game/sim.mjs` decks and only then tune; watch
   Saulė (heal+lane damage at ratio 0.908) and Api Gabija (Aegis-strength
   passive at Rare) first.

## Sources

- Britannica, Baltic religion summary — core cast (Dievs, Perkons, Saule,
  Mēness, Laima at birth, Velns, world tree):
  https://www.Britannica.com/summary/Baltic-religion
- Baltic mythology overview (Perkūnas goat chariot/axe/oak vs Velnias hiding
  as black animal; Saulė copper chariot; Laima linden/spinning; alkai/Romuva):
  https://mythologies.wiki/mythology/baltic/
- The Balts (Dievas/Perkūnas/Velnias opposition, Saulė/Mėnulis/Aušrinė,
  Žemyna, Laima, dainas as source, no native scriptures):
  https://hermetism.org/encyclopedia/the-balts/
- Latvian deities, Dievturi (Dievs/Māra/Laima triad, Ūsiņš, Pērkons as
  Velns' slayer, Mothers):
  https://dievturi.lv/app/en/about/deities
- Latvian signs (Saule white dress/gilded shawl/foal carriage, Laima sign,
  Māra, Ūsiņš, ugunskrusts history — the motif banned here):
  https://mail.latvians.com/en/CFBH/Zimes/
- Žaltys (grass snake, sacred to Saulė, stove/milk, fertility, killing taboo):
  https://en.wikipedia.org/wiki/%C5%BDaltys
- Baltic house snakes, scholarly chapter (žaltys/zalktis, milk, cattle,
  household deity, Luven/Gimbutas):
  https://stockholmuniversitypress.se/chapters/112/files/fb2ca1e1-8a28-4dec-be78-5208880776d6.pdf
- Perkunas/Perun vs Velnias/Veles, scholarly (thunderbolt/oak/horse vs
  chthonic snake, cattle, Ivanov & Toporov):
  https://www.folklore.ee/rl/pubte/ee/usund/fbt/pocs.pdf
- List of Lithuanian gods (scarce sources/late folklore caveat; Aušrinė,
  Gabija, Laima, Aitvaras/Kaukas attestations):
  https://en.wikipedia.org/wiki/List_of_Lithuanian_gods_and_mythological_figures
- Baltic entity notes with Gimbutas/Greimas page refs (Dievas, Laima,
  Perkūnas, Saulė, Gabija/Romuva eternal fire, Aitvaras, Kaukas):
  https://deitydb-explorer.fly.dev/deitydb/browse-tradition?tradition=Baltic

Source quality limit: only Britannica and the two scholarly PDFs above are
strong secondary/academic sources; the rest are tertiary summaries used for
attribute cross-checking, not as sole authority. Where they disagreed
(axe vs hammer, serpent vs rooster aitvaras, Gabija goddess vs fire itself),
the card picks one attested variant and says so.
