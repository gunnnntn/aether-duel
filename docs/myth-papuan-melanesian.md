# Aether Duel — Papuan / Melanesian Expansion (8 cards)

Module: `game/src/myth-papuan-melanesian.js` (plain script, same contract as
`myth-norse-egypt-japan.js`: `CARDS`, `FACTIONS`, `VOICES`/`VOICE_LINES`,
`ARENAS`, `FUSIONS`, `ART_SPECS`, `MODEL_SPECS`, `buildModel(slug, THREE)`,
`registerModels()`, `validate()` → `[]`, verified in Node; all 8 procedural
models build and idle-animate against the repo's vendored THREE).

## Framing — read this first

There is **no single "Papuan/Melanesian mythology."** Melanesia spans
hundreds of peoples and languages across New Guinea, the Bismarck and
Solomon archipelagos, Vanuatu, New Caledonia and Fiji, and "Papuan" itself
covers many unrelated language families. This expansion is therefore a
**coalition roster**: every card carries a `tradition` tag naming its
specific people and place, and no card blends motifs from two traditions.
The faction label "Papua–Melanesia" is a game shelf-label, not a culture.

Deliberately **excluded** as game props: secret-society and funerary-sacred
material (Asmat *bisj* ancestor poles, Biak *korwar*, Tolai *duk-duk*,
Sepik *tambaran*, Vanuatu *rambaramp*), men's ceremonial-house interiors,
cargo-cult material, and generic "tribal" masks/tattoos/patterns. Human
figures wear plain woven-fibre **game costume**, not claimed ethnographic
regalia. Voice lines are original Indonesian; nothing imitates an
Indigenous language, chant or prayer. Production art should be reviewed
with culture-bearers from the named communities before release — this
expansion was researched from published sources only (see Limits).

## Roster (Common 2 · Rare 2 · Epic 2 · Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

| Card | Tradition | Rarity/Type | Cost | ATK/HP | Effect (game abstraction) |
|---|---|---|---|---|---|
| Marawa | Banks Islands, Vanuatu (Mota/Vanua Lava) | Common Unit | 2 | 2/3 | Rescue thread: lane ally −1 first damage (`shield`) |
| Turukawa | iTaukei Fiji (Nakauvadra, Viti Levu) | Common Unit | 2 | 2/2 | Flying (`flying`) |
| Pelayaran Hiri | Motu & Gulf of Papua (south PNG) | Rare **Spell** | 3 | — | Move a unit to another lane, draw 1 (`spellHiri`, fallback `spellBifrost`-style move) |
| Mwali & Soulava | Massim / Kiriwina (PNG) | Rare **Artefact** | 4 | — | Papuan–Melanesian units +1 HP (`artKula`, fallback faction buff) |
| To Kabinana & To Karvuvu | Tolai / Gunantuna (East New Britain) | Epic Unit | 6 | 4/7 | Lane allies +1 ATK, lane enemies −1 ATK (`kabinanaKarvuvu`, fallback `laneAura`) |
| Dakuwaqa | iTaukei Fiji (Kadavu & Rewa) | Epic Unit | 6 | 6/6 | Reef current: pull enemy into his lane (`pull`) |
| Fumeripits | Asmat (southwest New Guinea) | Legendary Unit | 8 | 5/8 | Drumming to life: revive a cheap unit, lane allies +1 HP (`fumeripitsDrum`, fallback `reviveCheap`) |
| Qat | Banks Islands, Vanuatu (Mota/Vanua Lava) | Legendary Unit | 8 | 6/7 | Night of Qat: root one enemy lane 1 round, draw 1 (`qatNight`, fallback `root2`) |

Rarity is deck frequency, not lore rank (Marawa/Turukawa are significant
beings who happen to be cheap companion cards). Faction identity: **making,
reciprocity, voyaging** — heal/buff/move/draw plus reef-guardian control,
deliberately little direct damage, distinct from Olympus (burst), Sea
(control/draw) and Underworld (drain/revive).

**Hero power** — *Genderang Fumeripits* (2 energy, 1×/turn): heal your
weakest unit 2 HP; with no unit, draw 1. Mirrors the Asmat origin
tradition of figures drummed to life; a game abstraction, not a rite.

**Arena** — *Laguna Massim — Jalur Kula* (unlock: beat the
Papua–Melanesian faction). One specific place, not a pan-Melanesian
collage: dawn lagoon, reef-sand ring, distant outrigger sailing canoes
with plain pandanus sails, low green islands, shell-disc plinth trim
(white *mwali* ring / red *soulava* discs, plain shell, no copied sacred
pattern). Palette fields match `arenas.js` exactly; pillars are
weathered timber-and-stone posts on sunk plinths following the lanes,
no lintel, no mask or ancestor-post replicas. Lane colours unchanged.

**Voice** — procedural profiles only (`VOICES`): Fumeripits = low
hourglass-drum membrane under a calm deep voice; Qat = warm maker with
wood taps and surf. `VOICE_LINES` are original Indonesian
summon/attack/death lines; never deliver in a fake accent.

**Fusion recipes** (into the existing pool; game invention, not tradition):
Turukawa + Pegasus → Griffin Badai; Dakuwaqa + Kraken → Leviathan Es.

## Balance (formula: value = ATK + HP×0.8 + effectValue; budget = cost×2.1 + 0.6)

Recomputed from the module in Node, not copied:

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Marawa | 5.00 | 4.80 | 1.042 |
| Turukawa | 4.40 | 4.80 | 0.917 |
| Pelayaran Hiri | 6.80 | 6.90 | 0.986 |
| Mwali & Soulava | 8.40 | 9.00 | 0.933 |
| To Kabinana & To Karvuvu | 12.40 | 13.20 | 0.939 |
| Dakuwaqa | 13.00 | 13.20 | 0.985 |
| Fumeripits | 16.00 | 17.40 | 0.920 |
| Qat | 16.20 | 17.40 | 0.931 |

All 8 inside 0.90–1.10; mean 0.957, in line with the base catalogue mean
(0.955). Commons bracket the band (efficient Marawa, fragile flying
Turukawa), legendaries pay for game-shaping effects. No simulation was run
for this faction; the hero power (repeatable heal/draw) is the main
watch-item in the real engine sim — if the faction lands >55%, first lever
is hero heal 2→1, not unit stats.

## Canonical forms used (and what was *not* claimed)

- **Fumeripits (Asmat).** Culture hero / first being who built the first
  men's ceremonial house, carved wooden human figures for company, made
  the first (hourglass) drum, and drummed the figures to life as the first
  Asmat; today's carvers (*wowipits*) continue his work (Met Museum,
  Heilbrunn Timeline + collection entries). Art/3D: riverbank, hourglass
  drum, *plain* carved figures stirring to dance. Not shown: *bisj* poles,
  ceremonial-house interior, any copied Asmat motif.
- **Qat & Marawa (Banks Islands).** In the Mota version recorded by
  Codrington, Qat — a *vui* (spirit-being), eldest of twelve brothers (the
  eleven *Tagaro*) — carved the first men and women from dracaena wood and
  brought them to life with drumming/dance, made islands, plants and
  animals, and bought night so his brothers could sleep. Marawa the spider
  is his companion and rescuer, letting down a thread to save him; a
  canoe-voyage prayer to Qat and Marawa is recorded. Art/3D: Qat conducting
  dancing wooden figures at first dusk, Marawa's thread above; Marawa
  alone is a dignified spider (exactly 8 legs), not a horror monster.
  Spelling *Qat* is the Mota form; cognates (Qet/Kpwet/Iqet) and the
  related Tagaro of other Vanuatu islands are noted, not merged.
- **To Kabinana & To Karvuvu (Tolai/Gunantuna).** Creator brothers of the
  Gazelle Peninsula: in recorded variants they fish land up from the sea;
  Kabinana makes things well (good coconut, edible fish, social order,
  the two matrilineal moieties), Karvuvu imitates and botches (coconuts
  thrown point-down, harmful things). Origin variants differ (drawn
  figures sprinkled with blood and covered with leaves; born from blood
  on pandanus strips) — the card claims none of them visually. Art/3D:
  brothers on new land, one coconut palm planted true, one askew; equal
  dignity, **no** good-vs-evil or skin-tone coding, no *duk-duk*.
- **Dakuwaqa (iTaukei Fiji).** Shark deity, guardian of reef entrances,
  respected by fishermen as protector at sea; after battling the octopus
  goddess Rokobakaniceva of Kadavu he promised never to attack Kadavu and
  became its protector. Art/3D: **full shark form** circling a reef
  passage with canoes safe inside — not the weakly-sourced muscular
  shark-man torso, no gore, never attacking villagers.
- **Turukawa (iTaukei Fiji).** Bird companion of Degei at Nakauvadra whose
  song carried over the mountain; variants differ on species (pigeon /
  hawk / rooster-like) and on her fate, so art/3D shows an unspecified
  dawn bird singing from a pandanus crown and claims no species. Degei
  himself is not a card here (roster size); Turukawa is not a "pet" joke.
- **Pelayaran Hiri (Motu).** Seasonal trading voyages: Motu women made
  thousands of clay *uro* pots; men sailed lashed multi-hull *lakatoi*
  with twin crab-claw pandanus sails west to the Gulf of Papua, exchanging
  pots for sago and hardwood logs, returning on the reversed monsoon.
  Spell = reposition + draw (voyage and exchange), cargo is pots/sago,
  never treasure. Gulf peoples are partners in the exchange, not passive
  recipients (recent oral-history scholarship stresses this).
- **Mwali & Soulava (Massim/Kula).** The Kula ring: red spondylus-disc
  necklaces (*soulava*) circulate one way around the Massim islands,
  white conus armshells (*mwali*) the other, between lifelong partners;
  valuables are held, admired and passed on, not hoarded or sold.
  Artefact = sustaining +1 HP (reciprocity), still-life art with the two
  forms implying opposite circulation; no gold, no grabbing hands.

## 2D + 3D spec

`ART_SPECS` in the module is the painting brief per card (subject, palette,
pose, explicit avoid-list): flat 2D hand card, one clear moment, painterly
with restrained glow, correct anatomy (8 spider legs, shark fins/dentition
with mouth closed, human hands), text typeset by UI never baked in,
`artFocus` focal points set per card. `MODEL_SPECS` + `buildModel()` give
the matching living 3D emergence (ellipsoid/tube procedural forms, no
boxes): spider on its thread, singing bird with flapping layered wings,
lakatoi riding swell under twin crab-claw sails, mwali ring and soulava
strand counter-rotating, the two brothers between true/askew palms, shark
circling with tail sway, Fumeripits drumming while plain wooden figures
dance awake, Qat conducting dancing figures under Marawa's thread.
Emergence scale/drama by rarity matches `cards.js` (common simple →
legendary cinematic). Mesh counts 11–61 per model, idle verified in Node.

## Sources

Primary/early records (colonial-era, read critically — see Limits):
Codrington, *The Melanesians* (1891), ch. X "The Story of Qat";
Codrington, "Religious Beliefs and Practices in Melanesia," *JRAI* 10
(1881); Meier, *Mythen und Erzählungen der Küstenbewohner der
Gazelle-Halbinsel* (1909); Malinowski, *Argonauts of the Western Pacific*
(1922), ch. III "The Essentials of the Kula"; Hocart, *Lau Islands, Fiji*
(Bishop Museum Bulletin 62, 1929).

Later scholarship / museum: Metropolitan Museum of Art, "The Asmat"
(Heilbrunn Timeline) and Asmat drum/ancestor-figure collection entries;
Dixon, *Oceanic Mythology* (1916) on To-Kabinana/To-Karvuvu; Ravuvu,
*Vaka i Taukei* (Univ. of the South Pacific, 1983) on Dakuwaqa; Abramson,
"The Growth of Species and the Making of Timeless Forms," *Oceania* 88(1)
(2018) on Degei/Turukawa at Nakauvadra; Urwin et al., "Rethinking agency
in hiri exchange relationships," on Motu–Gulf oral traditions and
archaeology.

URLs actually consulted:
- https://www.metmuseum.org/essays/the-asmat
- https://www.metmuseum.org/art/collection/search/311605
- https://anglicanhistory.org/oceania/codrington/melanesians1915.html
- https://zenodo.org/records/2313080/files/article.pdf
- https://en.wikipedia.org/wiki/Qat_(deity)
- https://en.wikipedia.org/wiki/Dakuwaqa
- https://cool.ntu.edu.tw/files/1009554/download?download_frd=1
- https://researchmgt.monash.edu/ws/files/639007548/430290287-oa.pdf
- https://bookgarden.app/read/argonauts-of-the-western-pacific-an-account-of-native-enterprise-and-adventure/s007
- https://www.ebsco.com/research-starters/social-sciences-and-humanities/kula-ring/
- https://shs.cairn.info/journal-de-la-societe-des-oceanistes-2026-1-page-92?lang=en

## Limits

- **No Indigenous consultation.** Names, spellings and story selection come
  from published (largely colonial-era missionary/anthropological) records;
  variants differ by village and teller, and some knowledge is restricted
  and rightly not in print. Community review could change names, art, or
  whether a figure should be a card at all.
- Coverage is a sample, not a survey: no Solomon Islands, Kanak (New
  Caledonia), Sepik, Highlands or Torres Strait traditions in these 8
  slots, and Fiji/Vanuatu/PNG-coast are over-represented because their
  figures are best documented in accessible sources.
- Human appearance/costume is invented game costume; sources do not fix a
  canonical look for Fumeripits, Qat or the Tolai brothers.
- New `fx` keys (`spellHiri`, `artKula`, `kabinanaKarvuvu`,
  `fumeripitsDrum`, `qatNight`) need engine implementation; fallbacks are
  noted in the roster table. No art files were produced — `art`/`cardArt`
  paths follow the existing convention for the art pipeline.
- Balance is formula-checked only; no faction simulation was run.
