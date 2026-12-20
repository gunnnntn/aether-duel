# Aether Duel — Mythology Expansion: Mongolian

Canonical module: `game/src/myth-mongolian.js` (plain script, browser
`window.AD.MYTH_MONGOLIAN` + Node `module.exports`, same contract as
`myth-norse-egypt-japan.js`). Exports: `FACTIONS`, `VOICES`, `CARDS`,
`byId`, `FUSIONS`, `ARENAS`, `ARENA_LIST`, `ART_SPECS`, `MODEL_SPECS`,
`buildModel`, `registerModels`, balance helpers, `validate()` (returns
`[]`, verified in Node; all 8 models built + `idle(t)` run against the
repo's vendored Three.js r160).

Roster: **8 cards = Common 2, Rare 2, Epic 2, Legendary 2; 6 Units +
1 Spell (Rare) + 1 Artefact (Epic).** Faction identity: sky/earth pair,
steppe mobility, water/land owners, epic hero — buffs, pull, root, heal,
draw; deliberately little direct damage (the steppe endures and moves).

## Research first: canonical forms & respectful depiction

Mongolian tradition is not a Greek-style pantheon with fixed statues.
The design follows the sources on these points:

- **Tengri (Möngke Köke Tengri, "Eternal Blue Sky")** is the sky itself /
  highest principle, source of fate and order — not a bearded sky-father
  with a body. Below it stand the **99 tengri** (in Buryat/Mongol telling
  55 western, generally kind, and 44 eastern, generally hostile; Khurmast/
  Khormusta leads the western host in many versions). Card/model: a
  **faceless blue vault** with sun, moon and star ring over a tiny steppe.
  Never a Zeus clone, no throne, no lightning bolt in hand, no human voice.
- **Etugen Eke (Itügen / Gazar Eej, "Mother Earth")** is the female earth
  partner of the sky: sky gives spirit/fate, earth gives body, grass,
  water, herds. She has **no fixed canonical icon** (Marco Polo's
  "Natigay" felt images are a traveller's report, not an icon to copy),
  and her power is shared among land/water owner spirits. The dignified
  mature mother in a green deel with a milk bowl is a **labelled game
  interpretation**, fully clothed, not a fertility caricature.
- **Geser Khan (Gesar)** is the heaven-sent hero of a vast Inner Asian
  epic shared across Mongolian, Buryat, Tibetan and neighbouring
  traditions (earliest Mongolian printed edition 1716, Beijing). In
  Mongolian/Buryat tellings he is sent by Khormusta Tengri against the
  **mangus** demons, born humbly and despised, later a great baatar;
  some Mongolian tellings give him a magic bow and an eight-sided sword.
  Shown mounted with bow, blue deel with red trim; no thangka iconography
  copied, no sacred text. Rarity Epic is deck frequency, not lore rank —
  it lets the sky/earth pair be the two Legendaries.
- **Erkhii Mergen** is the master archer of the seven-suns tale: seven
  suns scorch the earth, he shoots six, a swallow crosses the seventh
  shot (hence its forked tail), the last sun survives, and he pays his
  vow (thumbs, marmot transformation in the etiological ending). Card
  shows the shot, seven suns and forked-tail swallow; **not** the
  thumb-cutting or transformation. Variants (martin/marmot) exist.
- **Lus (luus/lusad)** are water/earth owner spirits of rivers, springs
  and lakes, linked to the wider lus-savdag family; form is unfixed
  (serpentine/dragon-like/fish/unseen). Serpent form chosen and labelled;
  dignified owner of the spring, not a monster, no antlers/whiskers.
- **Olgoi-khorkhoi** ("intestine worm") is Gobi **folklore/cryptid**, not
  established mythology or a real animal: thick blood-red worm, no head,
  eyes or mouth, both ends alike, said to kill by touch/venom/electric
  discharge in tales. The model/art must keep it **headless** — inventing
  eyes/fangs breaks its one canonical trait. Card text must not claim it
  is real.
- **Tug / sülde**: horsehair standards (pole + disc/spearhead + hanging
  horsehair) hold a presiding spirit/vital force; white is associated
  with peace/state, black with war; the Nine White Banners are living
  Mongolian state ceremonial (Naadam) and Chinggis Khan's sülde is
  venerated. The artefact is a **generic white tug with nine tufts** —
  explicitly **not** a replica of the state banners or Chinggis Khan's
  sülde; no soyombo, no national flag, nobody touches or climbs it.
- **Ovoo & khadag**: ovoo are sacred stone cairns (territorial markers /
  ritual altars) at passes, hilltops and springs, often with blue khadag
  scarves (blue for the sky); sacred-site worship is UNESCO-listed
  intangible heritage. Arena/art show an ovoo with khadag on the rim;
  **no unit stands on it, no climbing/mockery animation**.
- Clothing/props: **deel** robe with sash (bus), boots, pointed hat;
  **ger** with toono crown and orange door; **morin khuur** (horsehead
  fiddle) evoked only in voice timbre — no imitation of khöömei throat
  singing or shamanic invocation, no sacred text/soyombo baked into art.
- Transliteration varies (Tengri/Tenger, Etugen/Itügen, Geser/Gesar,
  Khurmast/Khormusta); the spellings above are common English forms.

## Roster & balance

Formula (blueprint): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio **0.90–1.10**. Recomputed from
the module in Node, not copied:

| Card | Rarity | Type | Cost | ATK/HP | Eff | Value | Budget | Ratio | Effect (fx) |
|---|---|---|---|---|---|---|---|---|---|
| Lus | Common | Unit | 2 | 2/3 | 0.6 | 5.00 | 4.80 | **1.042** | Pull enemy into its lane (`pull`, existing) |
| Olgoi-Khorkhoi | Common | Unit | 2 | 3/2 | 0.4 | 5.00 | 4.80 | **1.042** | Poison bite (`poisonBite`, new; keyword `poison`) |
| Erkhii Mergen | Rare | Unit | 4 | 4/4 | 1.4 | 8.60 | 9.00 | **0.956** | Double attack once (`doubleOnce`, existing) |
| Badai Steppe | Rare | Spell | 4 | 0/0 | 8.4 | 8.40 | 9.00 | **0.933** | 2 dmg + root 1 round, one lane (`spellWave`, existing) |
| Geser Khan | Epic | Unit | 6 | 5/6 | 2.6 | 12.40 | 13.20 | **0.939** | Execute unit HP≤2 (`execute`, existing) |
| Tug Putih | Epic | Artefact | 4 | 0/0 | 8.4 | 8.40 | 9.00 | **0.933** | Mongolian units +1 ATK (`artTug`, new) |
| Tengri | Legendary | Unit | 8 | 6/7 | 4.6 | 16.20 | 17.40 | **0.931** | 1 dmg all enemies + draw 1 (`tengriSky`, new) |
| Etugen Eke | Legendary | Unit | 8 | 5/9 | 4.0 | 16.20 | 17.40 | **0.931** | Heal crystal 4, your units +1 HP (`etugenEarth`, new) |

Mean ratio 0.959; commons at the efficient top of the band, legendaries
paying for game-shaping effects — same shape as the Greek catalogue.
No AI-vs-AI simulation was run for this 8-card set (it is an expansion
pool, not a standalone deck); balance is formula-verified only.

### Engine integration notes (new fx)

- `poisonBite`: engine already ticks poison from the `poison` keyword
  path; coordinator must confirm catalogue `keywords` survive import, or
  add `poisonBite` to the keyword map. Fallback: none needed if keywords
  are preserved.
- `artTug`: one-line analogue of `artTrisula` with `faction==='Mongolian'`
  (+1 ATK). Fallback until then: `artAegis` behaviour with reworded text.
- `tengriSky`: 1 damage to all enemy units + draw 1. Fallback:
  `poseidonWave` (2 dmg all) would over-deliver vs the 4.6 effect value —
  do not ship the fallback without re-pricing.
- `etugenEarth`: heal weakest/own-lane crystal 4 + friendly units +1 HP
  (maxHp and hp). Fallback: `healCrystal` (heals 2) under-delivers;
  reword text if used.
- Hero power (below) also needs an engine case.

## Hero power, arena, voice, fusion

- **Faction** `Mongolian` ("Mongolia", god Tengri, colour `#3a7bd5`).
  Hero power **Hiimori Angin Kuda** (hiimori = wind-horse vitality/luck),
  cost 2: your strongest unit +1 ATK this turn and may move lane; with no
  unit, heal your weakest crystal 2. Mobility/momentum identity, no
  direct damage — distinct from Olympus/Sea/Underworld and NEJ heroes.
- **Arena** `steppe` — "Steppe & Ovoo Fajar", unlock: beat the Mongolian
  faction. Palette fields match `arenas.js` exactly (eternal-blue sky,
  grass-green stone, khadag-blue trim/runes). Props: rolling steppe,
  distant Khangai/Altai ridges, white ger cluster (orange door, toono)
  on far rim, ovoo with blue khadag on far rim (never in a lane, never
  stood on), grazing horse herd silhouettes, two white tug standards
  flanking opponent crystals on plinths, river ribbon along floor edge.
  Pillars low and rim-following so the sky stays the monument; khadag
  cloth bands, no carved sacred text.
- **Voices** (`audio.js` `{f,t}` shape): `tengri` 65 Hz sine — sub-bass
  sky resonance, wind over grass, **no words**; `etugen-eke` 196 Hz
  triangle — warm mature contralto; `geser-khan` 147 Hz triangle —
  heroic epic-singer tenor; faction fallback 131 Hz triangle,
  morin-khuur-like bowed warmth. No khöömei imitation, no ritual chant.
- **Fusions** (recipes into the existing 6-card pool, +1 energy):
  Griffin Badai = Erkhii Mergen + Pegasus (min combined cost 6);
  Leviathan Es = Lus + Kraken (8); Titan Aether = Geser Khan + Hercules
  (9). No new fusion cards/art slots.

## 2D art + 3D emergence spec

`ART_SPECS` in the module is the full painter's contract per card
(form/head/body/limbs/clothing/weapons/symbols/colours/variants/limits/
mustNotChange); global anti-slop rules apply (one subject, correct
anatomy/hands, one light source, restrained glow, UI-typeset text, no
baked lettering). Art paths follow convention
(`assets/art/<slug>.jpg`, `assets/cards/<slug>.jpg`, `artFocus` set per
card) but **no art files are produced by this task** — the coordinator
generates/paints to the spec and QCs at full + hand size.

`buildModel(slug, THREE)` returns a living procedural model matching the
art spec (base y=0, faces +Z, `userData.idle(t)`, `parts`, `meta`;
emergence scale Common 0.85 / Rare 1.1 / Epic 1.3 / Legendary 1.6
cinematic). Verified in Node against vendored Three.js r160 — all 8
build and idle without error:

| Card | 3D form | Meshes | Height (scaled) | Idle life |
|---|---|---|---|---|
| Lus | serpent S-curve over spring pool, fin crest, reeds, willow + khadag | 47 | 1.49 | sway, bob, droplet aura |
| Olgoi-Khorkhoi | segmented red worm, identical headless ends, Gobi dune, saxaul | 32 | 0.85 | burrowing slide/roll, dust |
| Erkhii Mergen | deel archer at full draw, recurved bow, 7 sun discs, forked-tail swallow | 41 | 2.70 | swallow flutter, breath bob |
| Badai Steppe | bent grass sea, dust vortex, wind streaks, distant ger | 99 | 2.04 | rotating vortex, seed particles |
| Geser Khan | mounted hero (horse gallop, mane/tail, saddle), bow, red cloak, sheathed sword | 69 | 3.31 | gallop bob, cloak/tail streaming |
| Tug Putih | pole + disc + finial, 9 white horsehair tufts, blue khadag, stone socket | 77 | 3.06 | tufts streaming in wind |
| Tengri | faceless blue vault dome, sun + crescent moon, 33 stars (99 evoked), cloud rim, light pillar to ovoo + tiny ger | 63 | 3.76 | slow star rotation, vault breathing |
| Etugen Eke | earth mother, braids, milk bowl, grass mound, river, wildflowers, ger, sheep | 89 | 3.12 | river shimmer, sheep graze, pollen |

Heights are pre-normalisation; coordinator may scale to lane slot size
(legendary/rider forms are intentionally monumental).

## Sources

Secondary/scholarly sources consulted via web search (no primary
Mongolian-language texts, no native-speaker consultant — see limits):

- Mongol mythology overview (deities, Geser, Tengri attestation):
  https://en.wikipedia.org/wiki/Mongolian_mythology
- Mongolian cosmogony (Eternal Blue Sky, 99 tengri, Etugen, Geser,
  Erkhii Mergen, ovoo): https://vectree.io/c/mongolian-cosmogony
- Geser epic character list (ANU Press edition; Khormusda, mangus,
  Rogmo Goa): https://press-files.anu.edu.au/downloads/press/n2279/pdf/characters.pdf
- Buryat Geser/Hesariad and Tengrist pantheon (Dugarov 2019):
  https://cyberleninka.ru/article/n/buryat-hesariad-tengrist-mythology-and-the-epic-interpretation
- Erkhii Mergen seven-suns tale, translated folklore collection
  (Asian Folklore Studies): https://dlbs.liberal.ntu.edu.tw/FULLTEXT/JR-EPT/stuart1.htm
- Marmot/Erkhii Mergen cosmology (peer-reviewed):
  https://pmc.ncbi.nlm.nih.gov/articles/PMC8513552/
- Olgoi-khorkhoi folklore: https://en.wikipedia.org/wiki/Mongolian_death_worm
- Lus water spirits (folklore compendium, weaker source, used only for
  form/function outline): https://www.crazyalchemist.com/bestiary/luus-the-water-dragon/
- Sülde/tug standards (white/black, nine banners, state ceremonial):
  https://www.divinityatlas.com/sacred-objects-ritual-items/sulde
- Ovoo sacred cairns (Oxford Research Encyclopedia via ResearchGate):
  https://www.researchgate.net/publication/381513717_Sacred_Cairns_Ovoo_in_the_Mongolian_Cultural_World
- UNESCO, Mongolian traditional practices of worshipping sacred sites:
  https://ich.unesco.org/en/USL/mongolian-traditional-practices-of-worshipping-the-sacred-sites-00871
- Gods/Etugen/Geser game-research summary (Endangered Alphabets):
  https://www.endangeredalphabets.com/ulus-legends-of-the-nomads/

## Limits / honest gaps

- Research is English-language secondary material; transliteration and
  regional variants (Khalkha, Buryat, Inner Mongolian, Kalmyk) differ and
  were not exhaustively separated. A Mongolian cultural consultant
  should review names, deel details and the tug/ovoo treatment before
  public release.
- Etugen Eke's human form and Lus's serpent form are labelled
  interpretations where tradition has no fixed icon; Tengri's faceless
  vault is the opposite choice, made because tradition is clear.
- Olgoi-khorkhoi is folklore/cryptid, included as a Common creature with
  that label, not presented as mythology or fact.
- No 2D art was generated in this task; `ART_SPECS` is the brief.
  3D models were built and idle-tested headlessly in Node, **not**
  visually rendered/QC'd in a browser — proportions, especially rider/
  horse and vault, need a visual pass by the coordinator.
- Balance is formula-verified (all ratios 0.931–1.042); no match
  simulation, and four fx keys + hero power need engine implementation
  as noted above.
- Only the two assigned files were created; nothing else in the repo was
  modified, and no commit/push was made.
