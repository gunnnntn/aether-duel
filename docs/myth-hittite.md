# Aether Duel — Mythology Expansion: Hittite (8 cards)

Module: `game/src/myth-hittite.js` (plain script, `window.AD.MYTH_HITTITE`
in browser, `module.exports` under Node — same convention as
`myth-norse-egypt-japan.js`). Coordinator wires it in; no existing file was
modified. Exports: `FACTION` (hero power), `VOICES`, `CARDS`, `FUSIONS`,
`ARENA` (Yazilikaya), `RESEARCH`, `ART_SPECS` (2D), `MODEL_SPECS` +
`buildModel(id, THREE)` / `registerModels(registry)` (3D), balance helpers,
`validate()` → `[]` (verified in Node).

## Research first — canonical forms and their limits

Hittite religion (empire c. 1650–1180 BCE, capital Hattusa) is a layered
syncretism — Hattian, Hurrian, Luwian and Hittite layers — with **no
canonical scripture**: knowledge comes from cuneiform tablets (myths,
rituals, treaties, cult inventories), rock reliefs (Yazilikaya), seals and
temple plans. The Hittites themselves spoke of the "thousand gods of
Hatti"; many towns kept their own storm god rather than merging them into
one. Every card therefore names its layer explicitly instead of presenting
one flattened "Hittite mythology":

- **Tarhunna** (Hittite; Hattian Taru, Hurrian Teshub, Luwian Tarhunz),
  from *tarh-* "to conquer": weather god of Hatti, chief of the state
  pantheon, giver of rain/fertility, kingship and victory, guarantor of
  treaty oaths. Iconography is fixed: bearded man, pointed horned cap,
  short belted kilt, upturned-toe shoes, **three-pronged thunderbolt** in
  one hand, club/mace in the other, standing on the backs of two mountain
  gods (Namni & Hazzi) or on/beside his sacred bull(s) Hurri & Sheri.
  Deliberately **not** a Zeus clone: no himation, eagle or laurel.
- **Sun Goddess of Arinna** (Arinnitti; Hattian Wurusemu): "queen of heaven
  and earth", patroness of the Hittite state and monarchy, consort of
  Tarhunna, mother of Telipinu and Inara; sun discs are her cult emblem.
  Only in the 13th c. BCE was she identified with the Hurrian goddess
  Hepat — the Yazilikaya central relief shows that syncretic Hepat form
  (long pleated robe, high cap, standing on a lioness/panther, facing
  Tarhunna/Teshub on the mountain gods). The card art/model use that form
  and label it as syncretic; no bow, no solar chariot.
- **Illuyanka** (CTH 321, main tablet KBo 3.7, told for the *purulli*
  spring festival): the serpent beats the Storm God in their first fight;
  his daughter **Inara** (goddess of wild animals/steppe) prepares a great
  feast of wine, marnuwant-drink and walhi-beer, recruits the mortal
  **Hupasiya** of Ziggaratta, lures Illuyanka and his children to gorge
  until they cannot return to their burrow; Hupasiya binds the serpent
  with a rope and the Storm God kills it. A second version on the same
  tablet has Illuyanka take the Storm God's heart and eyes. The scribes
  kept both versions unharmonised — the card uses version 1 (feast + rope),
  which is also why the Spell and the Common mortal exist. Illuyanka is a
  **wingless, legless earth serpent**: no wings, horns or fire breath.
- **Telipinu**, son of the state pair, agriculture/fertility god: in anger
  he vanishes (boots on the wrong feet — kept as the art detail), all
  fertility fails, the gods search in vain, the mother goddess
  **Hannahannah** sends a **bee** that stings him awake and wipes him with
  wax, and Kamrusepa heals/calms him so he returns and fertility resumes.
  Hence the bee Common and Telipinu's crystal-heal ("the land recovers").
- **Winged sun disc**: Hittite royal emblem and Arinna's sun-disc emblem —
  the Artefact. No face in the disc, no invented hieroglyphs.
- **Yazilikaya**: open-air limestone rock sanctuary ~2 km NE of Hattusa
  (UNESCO with Hattusa), two converging relief processions (gods left,
  goddesses right) meeting at Tarhunna/Teshub + Arinna/Hepat — the arena.

Respectful limits baked into `RESEARCH`/`ART_SPECS`: dignified gods, no
caricature, no sexualised Inara/Hupasiya scene, no gore in the serpent
killing, no fake cuneiform/hieroglyph lettering in art (all text is
UI-typeset), varied composition per card, correct hands/anatomy, one light
source, restrained glow (Gun's anti-AI-slop rules).

## Roster (Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

| Card | Rarity | Type | Cost | ATK/HP | Effect (fx) |
|---|---|---|---|---|---|
| Hupasiya, Pengikat Tali | Common | Unit | 2 | 2/3 | Tali: bekukan 1 unit (`freeze1`) |
| Lebah Hannahannah, Utusan Ibu Dewa | Common | Unit | 1 | 1/2 | Sengat pertama +1 damage (`firstStrike`) |
| Jamuan Purulli, Pesta Inara | Rare | Spell | 3 | – | Umpan pesta: tarik musuh ke jalur ini (`pull`) |
| Cakram Matahari Arinna | Rare | Artefact | 4 | – | Unit Hitti +1 ATK (`artSunDisc` *) |
| Telipinu, Dewa yang Menghilang | Epic | Unit | 5 | 3/6 | Pulang: sembuhkan kristal 2 (`healCrystal`) |
| Illuyanka, Ular Purulli | Epic | Unit | 6 | 5/7 | Ular dan anaknya: serang 2 target (`multi2`) |
| Tarhunna, Dewa Badai Hatti | Legendary | Unit | 8 | 6/7 | Petir: 3 damage ke satu jalur (`zeusLane`) |
| Dewi Matahari Arinna, Ratu Langit dan Bumi | Legendary | Unit | 8 | 5/8 | Fajar Arinna: sembuhkan kristal 4, 1 damage semua musuh (`arinnaDawn` *) |

Rarity is deck frequency, not lore rank: a mortal and a bee are Common;
the state pair are Legendary. Inara has no unit card — she is the Spell
(her feast is her canonical act); Kumarbi/Ullikummi (Hurrian succession
cycle) were left out to keep the set Hittite-state-centred at 8 cards.

\* New fx keys needing engine work, with nearest-existing fallbacks:
`artSunDisc` → `artTrisula` (faction +1 ATK aura);
`arinnaDawn` → `poseidonWave` (keeps the 1-damage-all, loses the heal —
prefer implementing `arinnaDawn` = heal weakest own crystal 4 + 1 damage
to all enemy units, mirroring Amaterasu's pricing).
All other fx reuse existing engine keys unchanged. Keywords stay inside
the controlled `KEYWORDS` vocabulary from `cards.js`.

## Balance (recomputed by `validate()`, not hardcoded)

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`, target
0.90–1.10:

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Hupasiya | 5.0 | 4.8 | 1.042 |
| Lebah Hannahannah | 2.8 | 2.7 | 1.037 |
| Jamuan Purulli | 7.0 | 6.9 | 1.014 |
| Cakram Matahari Arinna | 8.5 | 9.0 | 0.944 |
| Telipinu | 10.2 | 11.1 | 0.919 |
| Illuyanka | 12.8 | 13.2 | 0.970 |
| Tarhunna | 16.2 | 17.4 | 0.931 |
| Dewi Matahari Arinna | 16.0 | 17.4 | 0.920 |

All 8 in band; min 0.919, max 1.042, mean 0.972 — same shape as the base
catalogue (commons efficient at the top, legendaries ~0.92 paying for
game-ending effects). Tarhunna is priced identically to Zeus (8, 6/7,
lane-3) so the two storm sovereigns are direct peers; Arinna mirrors
Amaterasu's heal+ping pricing. No AI-vs-AI sim was run for this faction —
the formula band is the check; watch `arinnaDawn` heal-4 in the real
engine sim, first lever is heal 4→3, not stats.

## Hero power, arena, voice, fusion

- **Hero power — Sumpah Seribu Dewa** (2 energy, 1×/turn): 1 damage to the
  strongest enemy unit (no unit: 1 to weakest enemy crystal), then heal
  your weakest crystal 1. Thematic: Tarhunna guarantees oaths (punishes
  one breaker) and brings rain (restores the land). Needs a hero-power
  implementation slot like the other factions'; no existing key covers it.
- **Arena — Sanktuari Batu Yazilikaya** (unlock: beat Hittite): palette
  fields match `arenas.js` exactly (limestone/bronze/dawn-steppe);
  `props`/`pillars` notes place the converging relief processions on rim
  rock walls, winged sun disc on the lintel behind opponent crystals,
  paired sacred bulls (Hurri & Sheri) and a lioness on plinths — pillars
  on the rim following the lanes, never in a lane or before a crystal.
  Arena is cosmetic; lane colours/balance unchanged.
- **Voices** (`audio.js` `{f,t}` shape): `tarhunna` 92 Hz sawtooth (storm
  baritone), `dewi-matahari-arinna` 196 Hz triangle (queenly alto),
  `Hittite` faction fallback 131 Hz triangle.
- **Fusion recipes** into the existing 6-card pool (no new fusion cards):
  Naga Aether = Illuyanka + Pegasus (min combined cost 7);
  Titan Aether = Tarhunna + Hercules (min combined cost 9); both +1 energy.

## 2D art + 3D emergence spec

`ART_SPECS[id]` is the binding painted-panel direction (flat 2D hand card,
one subject/story moment, `artFocus` per card so the UI crop does not chop
the subject); `RESEARCH[id]` is the canonical-form sheet both media must
match. Planned paths `assets/art/<slug>.jpg` + `assets/cards/<slug>.jpg`
**do not exist yet** — no art was generated in this task; generate from
`ART_SPECS` and QC full-size + hand-size before acceptance.

`buildModel(id, THREE)` returns a living procedural model (models.js
contract: base y=0, faces +Z, `userData.idle(t)/parts/meta`, shaped
lathe/ellipsoid/tube/segment forms, **zero BoxGeometry** — verified by
building all 8 against `game/vendor/three.min.js` in Node and stepping
`idle()`): Hupasiya with rope coil, hovering bee with 42 Hz wingbeat,
feast vessels over a burrow mouth, winged sun disc with layered feathers,
Telipinu with grain sheaf + orbiting companion bee, wingless Illuyanka
coiled from its burrow with two serpent children, Tarhunna on two bowed
mountain gods with three-pronged thunderbolt, club and sacred bull,
Arinna in pleated robe/high cap on a lioness under her sun disc.
Emergence scale/drama follows rarity (common simple → legendary cinematic
with `legendaryArrival: true` on both legendaries).

## Sources

- Encyclopaedia Britannica, "Anatolian religion" (pantheon, Tarhun/Arinna,
  Yazilikaya): https://mendel-preview.dev-ext.britannica.com/topic/Anatolian-religion/Religions-of-the-Hittites-Hattians-and-Hurrians
- Encyclopaedia Britannica, "Tarhun" (name, three-pronged thunderbolt,
  sacred bull): https://mendel-preview.dev-ext.britannica.com/print/article/583522
- Goedegebuure (Univ. of Chicago), "The Illuyanka Myth" — CTH 321 / KBo 3.7
  translation (purulli feast, Inara, Hupasiya, rope): https://www.linguistics.uga.edu/sites/default/files/2024-07/The%20Illuyanka%20Myth%20Hittite%20Saturnalia.pdf
- World History Encyclopedia, "Five Key Historical Sites of the Hittites"
  (Yazilikaya chambers, Teshub/Hebat, Sharruma): https://www.worldhistory.org/article/1359/five-key-historical-sites-of-the-hittites/
- Hittite/Hurrian mythology survey (Telipinu/Hannahannah bee/Kamrusepa,
  thousand gods, no canonical scripture, syncretism layers):
  https://the-epoch-institute.org/mythology/hittite-and-hurrian-mythology

## Limits / coordinator TODO

1. No art files generated (paths are planned); no engine/data/audio/arena
   files touched — integration is the coordinator's merge.
2. Two new fx keys (`artSunDisc`, `arinnaDawn`) + hero power need engine
   implementation; fallbacks noted above.
3. Balance is formula-verified only; no faction sim run.
4. Name spellings follow common scholarly forms (Tarhunna, Hupasiya,
   Hannahannah, Telipinu); tablets also give variants (Tarhunt, Telepinu)
   — flavour text is invented game writing, not translation.
5. Arinna-on-lioness is the labelled 13th-c. syncretic Hepat form, not a
   claim about the early Arinna cult.
