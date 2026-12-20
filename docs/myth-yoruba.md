# Aether Duel — Mythology Expansion: Yoruba (8 cards)

Module: `game/src/myth-yoruba.js` (plain script, browser `window.AD.MYTH_YORUBA`
+ Node `module.exports`, same contract as `myth-norse-egypt-japan.js`).
Coordinator wires: `CARDS` → catalogue, `FACTIONS` → `data.js`, `VOICES` →
`audio.js`, `ARENAS.persimpangan` palette → `arenas.js`, `FUSIONS` → fusion
pool, `ART_SPECS` → painting briefs, `buildModel(slug, THREE)` /
`registerModels(registry)` → 3D emergence. No engine file was edited.

## Living religion — respect rules (read before art/audio)

Yoruba religion (Ìṣẹ̀ṣe) is a **living religion** in Yorubaland (southwest
Nigeria, Benin, Togo) and, through the transatlantic slave trade, in diaspora
traditions such as Lucumí (Cuba), Candomblé (Brazil) and related forms. The
òrìṣà are honoured today; these cards are respectful fictional homage, not
ritual instruction. Binding depiction rules for this faction:

- **Èṣù is not a devil.** He is the messenger between humans and òrìṣà,
  guardian of crossroads, choice and consequence, honoured first so paths
  open. Colonial-era mistranslation cast him as evil; the art/model must
  never use horns, pitchfork, hellfire or an "evil grin".
- No sacred text (odu Ifá verses), no real ritual procedure, offering scene
  or divination layout is reproduced in art, flavour or arena. Ifá is a
  living divination system (UNESCO-listed); it is referenced only in this
  doc, not gamified as a spell.
- No animal-sacrifice imagery, no caricature ("tribal" clichés, exaggerated
  features, bare-chested savage framing), no sexualised pin-up framing for
  Ọya/Yemọja. Figures are dignified, with natural hair / gele headwrap and
  varied deep-brown skin tones.
- Names use Yoruba diacritics (ṣ = "sh", ẹ/ọ = open vowels, tone marks):
  Ṣàngó, Ọya, Ògún, Yemọja, Èṣù, Egúngún. Slugs are ASCII (`shango`, `oya`,
  `ogun`, `yemoja`, `eshu`, `egungun`). Diaspora spellings (Changó/Xangô,
  Oyá/Iansã, Yemayá/Iemanjá, Elegguá/Exu) are acknowledged, not mixed into
  card names.
- Colours/attributes below follow widely shared practice; they **vary by
  town, lineage and diaspora tradition**. A Yoruba/diaspora practitioner
  review is recommended before public release — this doc is research-based,
  not practitioner-approved.

## Canonical forms used (research summary)

- **Ṣàngó** — thunder, lightning, fire, royal justice; remembered as the
  fourth king (Aláàfin) of Ọ̀yọ́ who became an òrìṣà. Signature: the **oṣé**,
  a double-headed axe (twin thunderbolts); red-and-white cloth; bàtá drums.
  Britannica and the Met both centre the oṣé; museum oṣé Ṣàngó staffs are
  carved dance wands, often a kneeling devotee figure balancing the double
  axe above the head — that exact form is the artefact card, distinct from
  the axe Ṣàngó himself raises on the Legendary.
- **Ọya** — wind, storms, sudden transformation; the Niger River is Odò Ọya
  ("River Ọya"); guardian of the marketplace and of the boundary between
  life and death; companion/wife of Ṣàngó in many accounts. Maroon/burgundy
  and multicolour layered skirt, horsetail whisk (ìrùkẹ̀rẹ̀). Buffalo
  associations exist in some traditions; kept as a minor motif only, not a
  costume, to avoid flattening a regional detail into the global design.
- **Ògún** — iron, metalwork, labour, roads, hunting/war; the path-clearer
  who cut the first road through the forest with his iron machete. Dark
  green/black, machete, palm fronds (màrìwò), iron tools/anvil. Honoured by
  smiths, hunters, drivers and others who work with metal.
- **Yemọja** — motherhood and waters; "mother whose children are fish"
  (Yèyé ọmọ ẹja). In Yorubaland she is tied especially to the Ògùn River;
  across the Atlantic (Yemayá/Iemanjá) she became mother of the ocean. Art
  therefore shows river-to-sea water, blue/white layered cloth and cowrie
  strands — **not** a mermaid tail, which is not her canonical form.
- **Èṣù** — messenger, crossroads, communication, choice and consequence;
  red-and-black, hooked staff (ọ̀gọ́), cowries, laterite crossroads. Game
  effect (swapping enemy lanes) is choice/consequence made mechanical: he
  does not close your road, he makes the choice matter.
- **Egúngún** — ancestral masquerade: layered appliqué/sewn cloth panels
  embodying ancestral presence and family remembrance, spinning in
  performance. The wearer's face/body is never visible; the model/art is
  cloth layers only, never a skeleton/ghost-horror figure.
- **Bàtá drums** — hourglass drum family (ìyá, ìtọ̀tẹ́lẹ̀, ọ̀kọ́nkọ́lọ́ sizes)
  central to Ṣàngó praise music; the spell shows the three-drum family on a
  woven mat with rising sound rings, no ritual scene and no hands.
- Context: Olódùmarè is the supreme creator; òrìṣà mediate. The
  Osun-Osogbo Sacred Grove (UNESCO World Heritage, active worship site for
  Ọ̀ṣun and other òrìṣà) proves the living status — which is why the arena
  is a **fictionalised** Niger riverbank crossroads/market edge, not a
  replica of that grove or any shrine interior.

## Roster (8 = Common 2, Rare 2, Epic 2, Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

Rarity is deck frequency, not lore rank (Egúngún/bàtá are Common because
ancestral presence and drumming are everyday, not because they are "weak").

| Card | Rarity/Type | Cost | ATK/HP | Effect (ID) | fx |
|---|---|---|---|---|---|
| Egúngún — Kehadiran Leluhur | Common Unit | 2 | 2/3 | Lapisan kain: −1 damage pertama | `shield` (existing) |
| Genderang Bàtá — Irama Panggilan | Common Spell | 2 | – | Unitmu di satu jalur +1 ATK | `spellBata` (new) |
| Ògún — Pembuka Jalan Besi | Rare Unit | 4 | 4/5 | Besi: −1 damage pertama | `shield` (existing) |
| Oṣé Ṣàngó — Tongkat Kapak Ganda | Rare Artefact | 4 | – | Unit Yoruba +1 ATK | `artOse` (new) |
| Èṣù — Penjaga Persimpangan | Epic Unit | 5 | 3/5 | Tukar jalur dua unit musuh | `eshuCrossroads` (new) |
| Yemọja — Ibu yang Anaknya Ikan | Epic Unit | 6 | 3/8 | Sembuhkan kristal 3, unit segaris +1 HP | `yemojaWaters` (new) |
| Ṣàngó — Raja Guntur Ọ̀yọ́ | Legendary Unit | 8 | 7/6 | Petir: 3 damage ke satu jalur | `zeusLane` (existing) |
| Ọya — Ratu Angin Niger | Legendary Unit | 8 | 6/7 | 2 damage satu jalur, tarik musuh ke jalurnya | `oyaStorm` (new) |

New fx fallbacks until the engine implements them: `spellBata` → `laneAura`
(one lane), `artOse` → `artTrisula` (faction +1 ATK), `eshuCrossroads` →
`pull` (single target), `yemojaWaters` → `healCrystal` + `tritonBuff`,
`oyaStorm` → `pull` (damage dropped — recheck balance if shipped that way).

## Balance (formula: value = atk + hp×0.8 + effectValue; budget = cost×2.1 + 0.6)

Recomputed by importing the module in Node (`validate()` returns `[]`):

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Egúngún | 5.00 | 4.80 | 1.042 |
| Genderang Bàtá | 4.60 | 4.80 | 0.958 |
| Ògún | 9.20 | 9.00 | 1.022 |
| Oṣé Ṣàngó | 8.20 | 9.00 | 0.911 |
| Èṣù | 10.40 | 11.10 | 0.937 |
| Yemọja | 12.40 | 13.20 | 0.939 |
| Ṣàngó | 16.00 | 17.40 | 0.920 |
| Ọya | 16.00 | 17.40 | 0.920 |

All 8 inside 0.90–1.10; mean 0.956, matching the base catalogue mean (0.955).
Commons sit high in the band, Legendaries low — same shape as the base set.
This is paper balance only: no engine sim was run for this faction (new fx
keys are not in the engine yet), so win-rate claims would be fabricated.
Watchlist once implemented: Èṣù lane-swap can break lane-crystal races —
if Yoruba >55% in `game/sim.mjs`, first lever is Èṣù cost 5→6, not stats.

## Hero power, arena, voice, fusion

- **Hero power — Angin Persimpangan** (2 energy, once/turn): move one of
  your units to another lane's empty slot, +1 ATK this turn; with no
  unit/slot, 1 damage to the weakest enemy crystal. Mobility identity
  (Ọya's wind + Èṣù's crossroads) instead of copying Zeus's direct damage.
- **Arena — Persimpangan Sungai Niger** (`ARENAS.persimpangan`, unlock:
  beat the Yoruba faction): laterite-red earth, pale crossroads paths,
  river band beyond the opponent rim, iroko silhouettes, indigo/maroon
  market awnings outside the lanes, distant storm wall. Palette fields
  match `arenas.js` exactly; props/pillars notes in the module.
- **Voice** (`VOICES`, audio.js `{f,t}` shape): `shango` 98 Hz sawtooth
  (deep royal baritone over bàtá pulse), `oya` 196 Hz triangle (strong
  contralto, wind rising), `Yoruba` faction fallback 147 Hz triangle.
- **Fusion recipes** into the existing 6-card pool (no new fusion cards):
  Ọya + Pegasus → Griffin Badai; Yemọja + Kraken → Leviathan Es;
  Egúngún + Charon → Ksatria Eclipse; Ṣàngó + Ọya → Titan Aether
  (two-Legendary rule, thunder + storm pair).

## 2D art spec (per card, full brief in `ART_SPECS`)

Tall raw panel, no baked text, `artFocus` set per card; framed card text is
UI-typeset. Egúngún: spinning appliqué cloth layers, no visible person.
Bàtá: three hourglass drums, sound rings. Ògún: green/black, machete,
màrìwò palm fronds, anvil. Oṣé Ṣàngó: carved kneeling-figure dance wand
balancing twin axe-head (museum form). Èṣù: red/black at a laterite
crossroads, hooked staff, cowries, calm knowing expression — never demonic.
Yemọja: blue/white wave-layered cloth, cowries, fish, river-to-sea water,
no mermaid tail. Ṣàngó: red/white royal cloth, raised oṣé, bàtá below,
branching lightning. Ọya: maroon + multicolour whirling skirt, ìrùkẹ̀rẹ̀
whisk raised, Niger behind. **No art files were generated in this task** —
`art`/`cardArt` paths (`assets/art/<slug>.jpg`, `assets/cards/<slug>.jpg`)
are the slots the coordinator's art pass must fill from these briefs.

## 3D spec (`buildModel`, procedural, models.js contract)

Living models matching the art briefs: ellipsoid/lathe/tube construction,
no boxes, base at y=0, faces +Z, `userData.idle(t)` / `parts` / `meta`,
rarity scale via `emergenceFor` (Common 0.85 … Legendary 1.6, cinematic
arrival for Ṣàngó/Ọya). Identity carriers: Egúngún = 7 spinning appliqué
cloth layers with panels (no face/body); bàtá = 3 hourglass drums + pulsing
sound rings; Ògún = machete + palm-frond fringe + iron collar; oṣé artefact
= kneeling carved figure balancing twin crescent axe-head, floating;
Èṣù = hooked staff + cowrie strands + red/black sash; Yemọja = blue/white
wave skirt + cowries + gele; Ṣàngó = raised oṣé + white sash + bead crown +
lightning particles; Ọya = ìrùkẹ̀rẹ̀ whisk + multicolour storm skirt + wind
particles. Humanoids use lathe cloth wrappers (never bare pin-up forms).

## Sources

- Britannica, "Shango" — fourth king of Oyo, fire/lightning, oṣé
  double-headed battle-ax: https://www.britannica.com/topic/Shango
- Britannica, "Oshun" — river òrìṣà, Osogbo, UNESCO grove (living worship
  context): https://www.Britannica.com/print/article/1725672
- The Met, "Sango Staff: Kneeling Female Figure (Ose Sango)" — oṣé as
  dance wand, devotee balancing twin thunderbolts:
  https://www.metmuseum.org/art/collection/search/314326?img=0
- UNESCO World Heritage Centre, "Osun-Osogbo Sacred Grove" — active
  religious site, daily/weekly/monthly worship, annual festival:
  https://whc.unesco.org/en/list/1118
- Children of Olurun, "Orishas" — Èṣù honoured first, never the devil;
  Ògún path-clearer; Yemọja Ògùn River vs diaspora ocean; Ọya Niger/market:
  https://www.childrenofolurun.com/orishas
- LangLibra, "Orishas of Yoruba and Ifa" — names/domains/colours table,
  diaspora forms (Candomblé, Lucumí): https://langlibra.com/grammar-guide/yoruba/yoruba-orisha-ifa-religious-vocabulary-reference

## Honest limits

- Research is from published secondary/museum sources, not practitioner
  consultation; colour/attribute details vary regionally and a practitioner
  review is still needed before release.
- No 2D art was painted/generated here; `ART_SPECS` are briefs. The 3D
  models were verified by building all 8 with the vendored Three.js r160
  in Node (24–78 meshes each, `idle(t)` runs, `validate()` = `[]`), not
  visually rendered in the browser gallery.
- Paper balance only (0.911–1.042); no faction sim until the five new fx
  keys and the hero power exist in the engine.
- 8-card roster means only 6 units — a pure-Yoruba draft pool is thinner
  than the 12-card base factions; coordinator should pair it with fusion/
  neutral picks or expand later (Ọ̀ṣun and Ọbàtálá are the obvious next
  additions, deliberately left out to respect the 8-card cap).
