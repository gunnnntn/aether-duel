# Aether Duel — Mythology Expansion: Akan

Module: `game/src/myth-akan.js` (plain script, `window.AD.MYTH_AKAN` /
`module.exports`, same contract as `myth-norse-egypt-japan.js` /
`myth-zulu.js`). **8 cards: Common 2, Rare 2, Epic 2, Legendary 2 =
6 Units + 1 Spell + 1 Artefact.** Faction `Akan`, colour `#c9a227`,
hero power, 1 arena, voice profiles, 3 fusion recipes, per-card 2D art
brief + living 3D emergence brief (`ART_SPEC` / `MODEL_SPEC` in the
module). No art assets produced in this pass; paths follow convention
`assets/art/<slug>.jpg` + `assets/cards/<slug>.jpg`. No commit/push.

## Research first: what is canonical, what varies, what was excluded

Akan traditional religion is a **living tradition** of the Akan peoples
(Asante, Fante, Bono, Akuapem, Agni and others) in Ghana and eastern
Côte d'Ivoire, carried also through the diaspora. Its structure, in the
usual summary: a supreme creator, **Nyame**, distant and not interacting
directly with humans; **Asase Yaa**, Mother Earth, second to the creator;
the **abosom** (singular *obosom*), lesser deities of rivers, forest and
sky who assist humans; and the ancestors. Names, day-associations and
genealogies vary by subgroup — the game does not present one systematised
"pantheon" as universal fact, and card text avoids claims that only hold
in one town's tradition.

- **Nyame** (also Onyame; praise-names include Onyankopon "the Great One",
  Odomankoma the Creator, Twereduampon "the tree you lean on and do not
  fall"): supreme creator and sky god, associated with Saturday. Crucial
  for art: **he has no cult image and no temple priesthood.** He is
  approached through proverbs, through the abosom and ancestors, through
  the **nyame dua** ("God's tree" — a forked branch/post in a courtyard
  holding a vessel of rainwater) and through the adinkra symbol
  **Gye Nyame** ("except God"), expressing his supremacy and omnipotence.
  A proverb says no one needs to show Nyame to a child. The Legendary
  therefore depicts open sky, sun/rain light and the small forked altar
  far below — **no invented bearded sky-king, throne or lightning bolt.**
  (Whether Nyame/Onyankopon/Odomankoma are one god, aspects, or a later
  systematisation is debated; the card uses the single name Nyame.)
- **Asase Yaa** (also written **Asase Ya**; among the Fante, who hold the
  earth was created on Friday, **Asase Efua**): the great female spirit of
  the earth, second only to Nyame in power and reverence, personalised as
  a mother because humans depend on her for sustenance. Her name joins
  *Asase* "earth" with *Yaa* "female born on Thursday" — the day earth was
  created and traditionally rested from farming. She is invoked in
  libation immediately after Nyame, before the ancestors, and is the
  upholder of truth. **She has no shrines and no priests**, because she is
  not an *obosom* consulted by divination; the earth itself is her body.
  The elder-mother figure on the card is an artistic manifestation,
  labelled as such, emerging from farm earth — no temple, no sexualisation.
- **Anansi / Ananse** (Kwaku Ananse; *anansi* is simply the Akan word for
  spider): trickster-hero of the **anansesem**, "spider stories", the
  tale tradition of the Asante and neighbours. In the best-known tale all
  stories once belonged to Nyame; Anansi bought them by capturing the
  impossible price — Onini the python, Osebo the leopard, the Mmoboro
  hornets and a mmoatia — so tales are spider-stories ever since. Form
  varies by tale: ordinary spider, spider with a human face, or man with
  spider features/eight legs; he is always male in the stories, with wife
  Aso (Okonore Yaa) in many. The card uses the spider-with-expressive-face
  form, **exactly eight legs**, witty rather than horror. His fame does
  not outrank Nyame/Asase Yaa, so he is Epic, not Legendary — rarity is
  deck frequency, not lore rank, and here the two agree.
- **Tano (Ta Kora)**: head of the **atano**, the water abosom;
  personification of the Tano River, whose source rock/shrine country is
  around Techiman/Tanoboase (Bono). He is the abosom of war and strife,
  and in Asante (and Agni) tradition also of thunder and lightning —
  **the Fante do not hold the thunder aspect** (their name for him is
  Tando), so the card epithet keeps the river/war identity first and the
  lightning is a lane effect, not his definition. Animal associations
  include fish, crocodiles, baboons, elephants and goats. No canonical
  portrait exists; the river-rising figure is a labelled artistic
  manifestation and copies no shrine regalia (crown, akrafena, umbrellas).
- **Mmoatia** (plural; singular *aboatia*, Fante *mmortsia*): the little
  people of the deep forest, about a foot (some accounts eighteen inches)
  tall, in black, red and white kinds, conversing by whistling, knowing
  plants/medicine, and — the canonical sign — **feet pointing backwards**,
  so their tracks mislead followers. One is the fourth item of Nyame's
  price in the story-buying tale. Early written record: R. S. Rattray,
  *Ashanti* (1923), *Religion and Art in Ashanti* (1927),
  *Akan-Ashanti Folk-Tales* (1930). Depiction: small, long-haired, raffia
  skirt, reversed feet and wrong-way footprints; mischievous, neither
  European fairy nor horror dwarf. The word "fairy" in older translations
  is a European mould and is not used on the card.
- **Sankofa**: not a deity but an **adinkra** symbol/proverb — *san*
  return, *kɔ* go, *fa* fetch: "go back and get it", from the proverb
  *Se wo were fi na wosankɔfa a yenkyi* ("it is not taboo to go back for
  what you forgot"). Two accepted forms: the bird with feet facing
  forward, head turned back, egg in beak; and an abstract heart-like
  spiral (not to be confused with *akoma*, the actual heart symbol). The
  bird also appears on stools, goldweights, umbrella finials and linguist
  staffs. The Common unit is explicitly a **symbol-bird**, feet forward /
  head back / egg in beak; its draw-on-death is "fetching back" knowledge.
- **Anansesem** (spell): the spider-stories themselves, bought from Nyame
  and scattered to every household. The spell panel shows the story-chest
  opening and threads scattering — no rite, no people, no text.
- **Atumpan** (artefact): the paired talking drums of Akan courts,
  goblet-shaped, peg-tensioned skin heads, played with curved sticks; the
  higher and lower tones (conventionally male/female) reproduce the tones
  of Twi so proverbs, praise-names and announcements can be drummed over
  distance. They belong to courts and important stools and are treated as
  objects of consequence; the card shows the pair as an object study,
  unplayed by invented hands, and its buff is the proverb rhythm, not a
  "magic drum" claim. (Sources differ on which of the pair is called male
  vs female by pitch; the card makes no pitch claim.)
- **Cloth and colour**: kente (Asante/Ewe strip-woven cloth, historically
  royal/ceremonial) carries meaning in colour and named pattern — gold
  royalty/wealth/spiritual purity, green renewal/growth, red
  sacrifice/struggle, blue peace/harmony, black maturity/ancestors, white
  purity. Art uses **plain colour bands only**; copying a named royal
  pattern (e.g. Adweneasa, Sika Futoro) as decoration would be both
  inaccurate and disrespectful. Adinkra likewise: only Gye Nyame and
  Sankofa appear, each with its proverb meaning, never as random stamps.
- **Excluded on purpose**: the **Golden Stool (Sika Dwa)** — soul of the
  Asante nation, never sat upon and never allowed to touch the ground —
  is not a playable artefact. **Sasabonsam** is not used as a horror
  monster: in Akan Christian vocabulary the name designates the devil,
  and a jump-scare card would flatten a living belief into a caricature.
  No libation or other rite is staged; the arena is a riverbank clearing,
  not a shrine or courtyard altar.

Pronunciation (guide only; voice lines stay Indonesian, never fake Twi):
Nyame *NYAH-meh*, Asase Yaa *ah-SAH-seh YAH*, Anansi *ah-NAHN-see*,
anansesem *ah-nahn-seh-SEM*, mmoatia *moh-AH-tee-ah*, sankofa
*SAHN-koh-fah*, atumpan *ah-toom-PAHN*, Tano *TAH-noh*.

## Roster and balance

Formula (same as `cards.js`): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio **0.90–1.10**. Recomputed by
importing the module in Node: `validate()` returns `[]`.

| Card | Rarity | Type | Cost | ATK/HP | effectValue | Value | Budget | Ratio |
|---|---|---|---|---|---|---|---|---|
| Mmoatia | Common | Unit | 2 | 2/3 | 0.6 | 5.0 | 4.8 | 1.042 |
| Sankofa | Common | Unit | 2 | 1/3 | 1.4 | 4.8 | 4.8 | 1.000 |
| Anansesem | Rare | Spell | 3 | 0/0 | 6.6 | 6.6 | 6.9 | 0.957 |
| Atumpan | Rare | Artefact | 4 | 0/0 | 8.2 | 8.2 | 9.0 | 0.911 |
| Anansi | Epic | Unit | 5 | 3/5 | 3.4 | 10.4 | 11.1 | 0.937 |
| Tano | Epic | Unit | 6 | 5/6 | 2.4 | 12.2 | 13.2 | 0.924 |
| Asase Yaa | Legendary | Unit | 8 | 5/8 | 4.6 | 16.0 | 17.4 | 0.920 |
| Nyame | Legendary | Unit | 8 | 6/7 | 4.6 | 16.2 | 17.4 | 0.931 |

Mean ratio **0.953**, in line with the base catalogue mean 0.955
(`docs/catalogue-balance.md`): commons at the efficient top of the band,
legendaries ~0.92–0.93 paying for game-shaping effects. No simulation was
run for this single-faction addition; ratios are the balance claim, and
the faction should enter the coordinator's engine sim (`game/sim.mjs`)
with the other expansions before any stat is retuned.

Effects and `fx` keys — `moveOnce` reuses the existing engine key. New
keys need engine implementation; interim fallbacks in brackets:
`sankofaReturn` flying + draw on death [fallback `deathDraw`, losing
flying, or `flying`, losing draw]; `spellAnansesem` draw 2 + weakest ally
+1 ATK [no exact fallback; nearest draw spell]; `artAtumpan` Akan units
+1 ATK [pattern of `artTrisula`, faction check changed to Akan];
`anansiSwap` swap two enemy units' positions + draw 1 [nearest `moveOnce`
on an enemy]; `tanoStorm` 2 damage to one lane [pattern of `zeusLane`
with damage 2]; `asaseEarth` heal crystal 4 + lane allies +1/+1 [nearest
heal/buff combination]; `nyameSky` shield all allies + draw 1 [nearest
`shield` applied lane-wide]. Keywords stay inside the controlled
vocabulary. Tano deliberately carries no keyword: lane damage has no
honest keyword in the list (`poison` would mislabel lightning as DoT).

## Hero power, arena, voices, fusion

- **Hero power — Kisah Anansi (cost 2)**: draw 1, weakest ally +1 ATK;
  no ally: heal weakest crystal 2. The repeatable power belongs to the
  storyteller, not to Nyame, because the creator is distant and not
  petitioned like the abosom. Benchmark: Odin (draw + 1 damage), Poseidon
  (lane damage + heal 2) — comparable swing, not strictly better.
- **Arena — Tepi Sungai Tano** (`tepi-tano`): golden-hour forest clearing
  on the Tano riverbank; odum/silk-cotton trees, yam mounds, river bend
  behind the opponent crystals, plain gold/green/red bands on laterite
  pillars, unplayed atumpan pair on a rim plinth. Palette fields match
  `arenas.js` exactly; pillars stay on the rim following the lanes,
  plinths sunk into the floor, never in a lane or before a crystal. Not a
  shrine, altar courtyard or ceremony ground.
- **Voices**: Nyame 73 Hz sine (distant, quiet, sky/rain — no thunder
  roar), Asase Yaa 174 Hz triangle (elder mother), Anansi 220 Hz square
  (quick storyteller), Tano 98 Hz sawtooth (river baritone), Akan faction
  fallback 147 Hz triangle. Indonesian lines only.
- **Fusion recipes** (into the existing 6-card pool, no new fusion cards,
  +1 energy, `minCombinedCost` engine fallback as in `cards.js`):
  Griffin Badai = Sankofa + Pegasus; Ksatria Eclipse = Tano + Charon;
  Hydra Api = Anansi + Phoenix. Fusions are game inventions and are
  labelled as such; no Akan tradition claims them.

## 2D and 3D spec summary

Full briefs are `ART_SPEC` / `MODEL_SPEC` in the module; they are written
from the research above, not from generic fantasy. Non-negotiables:
Nyame has **no human portrait** in 2D or 3D (sky, sun/rain light, forked
nyame dua with rainwater pot; Gye Nyame once, correctly drawn, with its
meaning); Asase Yaa is a dignified elder mother from farm earth, no
temple; Anansi is a spider with **exactly 8 articulated legs** and an
expressive face, witty not horror; Sankofa's feet face forward, head
turned fully back, egg in beak, in both painting and model; Mmoatia's
feet point **backwards** with wrong-way footprints; Atumpan is always
the **pair** of goblet drums; Tano rises from river water with crocodile
and fish, no copied shrine regalia. Human figures: Ghanaian Akan people,
varied deep-brown skin, natural hair, plain woven colour bands — checked
against museum/photo reference before production, simplified rather than
inventing sacred detail. No baked text, no pseudo-Twi, no random adinkra,
no named kente pattern, no libation scene, no Golden Stool. Emergence
scales follow rarity (0.85 / 1.1 / 1.3 / 1.6, legendary cinematic).

## Limits

- No art or 3D model was produced in this pass — specs only, matching the
  peer single-mythology modules; the painter/modeller must still verify
  cloth, drum construction and the Gye Nyame drawing against reference.
- Akan tradition is not monolithic: Asase Yaa/Efua, Tano's thunder aspect
  and Nyame's praise-names vary by subgroup; the doc flags each variant
  the cards touch, but a Ghanaian cultural review before commercial
  release is still recommended.
- Balance is ratio-based only (no engine sim for this faction yet), and
  seven of eight `fx` keys are new and unimplemented in the engine;
  fallbacks above are approximations, not equivalents.
- Sources below mix encyclopaedia, museum and secondary summaries;
  Rattray (1923–1930) is the early written record for mmoatia/anansesem
  and carries colonial-era framing, so living-tradition descriptions were
  preferred where they conflict.

## Sources

- Encyclopaedia Britannica, "Asase Yaa" —
  https://mendel-qa.dev-ext.britannica.com/print/article/2082680
- Encyclopaedia Britannica, "Nyame" —
  https://mendel-qa.dev-ext.britannica.com/topic/Nyame
- Akan religion (structure, Nyame/Asase Yaa/abosom, Tano) —
  https://en.wikipedia.org/wiki/Akan_religion
- Tano (Ta Kora) — https://en.wikipedia.org/wiki/Tano_(Ta_Kora)
- Anansi (forms, anansesem, family) — https://en.wikipedia.org/wiki/Anansi
- Sankofa (proverb, bird/heart forms) — https://en.wikipedia.org/wiki/Sankofa
- Royal Museum for Central Africa, atumpan object record —
  https://www.africamuseum.be/en/discover/focus_collections/display_object?objectid=32394
- Oral Tradition journal, atumpan/proverb speech in Akan courts —
  https://oraltradition.org/unraveling-the-knot/
- National Commission on Culture (Ghana), kente colour symbolism —
  https://ghanaculture.gov.gh/royal-legacies-kente-and-symbolic-cloths/
- Lam Museum of Anthropology, kente colours —
  https://lammuseum.wfu.edu/2023/02/ghana-weave-a-kente-cloth/
- Mmoatia (Rattray record, reversed feet, whistling; secondary summary) —
  https://worldurbanlegend.com/mmoatia-ghana-akan-forest-dwarfs-legend/
- Akan spirits classification incl. mmoatia (academic summary) —
  https://www.academia.edu/79970852/The_Multiplicity_of_Ahonhom_Spirits_in_the_Akan_Spiritual_Cosmology
- Gye Nyame / nyame dua (secondary summaries) —
  https://roho-atu.com/en/blog/akan-gods-and-goddesses and
  https://hermetism.org/encyclopedia/akan-religion/
- Anansi buys the stories (tale retelling; price = python, leopard,
  hornets, mmoatia) — https://www.memanghana.com/stories/anansi-and-the-sky-god
