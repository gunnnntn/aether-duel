# Aether Duel — Hawaiian mythology expansion

Module: `game/src/myth-hawaiian.js` (plain script, browser
`window.AD.MYTH_HAWAIIAN` + Node `module.exports`, same pattern as
`myth-celtic-meso-slavic-poly.js`). Coordinator wires it in; this module
does not modify `data.js`/`cards.js`/engine. No art files were generated
in this task (files-only scope): `ART_SPECS[id]` is the binding 2D spec
for whoever paints `assets/art/<id>.jpg` + `assets/cards/<id>.jpg`, and
`buildModel(id, THREE)` is the matching procedural 3D form.

## Roster (8) + Fusion (2 invented)

Common 2 / Rare 2 / Epic 2 / Legendary 2 = 6 Units + 1 Spell + 1 Artefact.
Rarity is deck frequency, not lore rank.

| id | Name | Rarity/Type | Cost | ATK/HP | Effect (fx) |
|---|---|---|---|---|---|
| pueo | Pueo — Penjaga Berbulu Cokelat | Common Unit | 2 | 2/3 | Terbang (`flying`) |
| moo-muda | Moʻo Muda — Penjaga Kolam Air Tawar | Common Unit | 2 | 1/5 | Perisai kolam (`shield`) |
| mata-air-kane | Mata Air Kāne — Air Pemberi Hidup | Rare Spell | 3 | – | Sembuhkan kristal 3, unit segaris +1 HP (`spellKaneSpring`*) |
| manaiakalani | Mānaiakalani — Kail Bintang Māui | Rare Artefact | 4 | – | Unit Hawaii +1 ATK (`artManaiakalani`*) |
| maui-hawaii | Māui — Pengail Pulau, Penjerat Matahari | Epic Unit | 5 | 4/5 | Kail: tarik musuh ke jalurnya (`pull`) |
| kanaloa | Kanaloa — Akua Samudra Dalam | Epic Unit | 6 | 4/7 | Lengan heʻe: kunci 1 unit, sembuhkan kristal 2 (`kanaloaRoot`*) |
| pele-kilauea | Pele — Pelehonuamea, Pencipta Tanah | Legendary Unit | 7 | 5/6 | Lava: 3 damage satu jalur (`zeusLane`) |
| kane | Kāne — Akua Air Tawar & Cahaya | Legendary Unit | 8 | 5/8 | Sembuhkan kristal 4, unitmu +1 HP (`kaneLife`*) |
| moo-kraken | Moʻo Kraken (Fusion Hawaii × Laut) | Epic Fusion | 6 | 5/6 | Kunci 2 unit (`root2`) — recipe moo-muda + kraken |
| burung-api-kilauea | Burung Api Kīlauea (Fusion Hawaii × Olympus) | Legendary Fusion | 7 | 5/6 | Bangkit 3 HP, terbang (`revive3`) — recipe pele-kilauea + phoenix |

\* New fx keys for the engine; interim fallbacks: `spellKaneSpring` →
`healCrystal` (crystal 3), `artManaiakalani` → `artTrisula` (+1 ATK
faction), `kanaloaRoot` → `root2` (stronger, watch balance), `kaneLife`
→ `healCrystal` (crystal 4). Fusion recipes carry `minCombinedCost` 7 +
1 energy, same fallback rule as `cards.js` FUSIONS.

IDs `pele-kilauea`/`maui-hawaii` deliberately avoid colliding with the
Polynesian set's `pele`/`maui` (verified: `validateExpansion(existingIds)`
against 120 existing ids from cards.js + both myth modules returns `[]`).
At merge time the coordinator may alias these as the canonical Hawaiian
Pele/Māui and retire the Polynesian duplicates — that is a coordinator
decision, not done here.

## Balance

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`, target
0.90–1.10 (same formula as catalogue). Recomputed by importing the module
in Node, not copied:

| Card | Ratio | | Card | Ratio |
|---|---|---|---|---|
| pueo | 1.042 | | kanaloa | 0.924 |
| moo-muda | 1.063 | | pele-kilauea | 0.948 |
| mata-air-kane | 0.957 | | kane | 0.920 |
| manaiakalani | 0.911 | | moo-kraken (fusion) | 0.939 |
| maui-hawaii | 0.955 | | burung-api-kilauea (fusion) | 0.967 |

All 10 in band; min 0.911, max 1.063, mean 0.962 — same shape as the base
catalogue (commons at the top of the band, legendaries paying for
game-ending effects, artefact at the low end like Mjolnir/Kusanagi).
Faction identity: heal/buff + guardian control (Kāne/Kanaloa/moʻo/pueo)
with one volcanic finisher (Pele) — deliberately not a second Sea or
Olympus damage faction. No sim was run (engine fx for 4 cards don't exist
yet); watchlist: if `kanaloaRoot` ships as `root2` fallback, Kanaloa is
undercosted — implement root-1+heal or raise cost to 7 (ratio 0.85, needs
effectValue retune). Hero power and spell both heal: if playtests show
stall, first lever is hero heal 2→1, not unit stats.

## Hero power, arena, voice

- **Hero power** — Kāne, "Cahaya & Mata Air", cost 2: heal weakest crystal
  2 + weakest friendly unit +1 HP; no unit → heal crystal 3. Benchmarked
  against the other expansion hero powers (comparable swing, no
  strictly-better effect). Faction colour `#e0582e` (volcanic red-orange).
- **Arena** — `kilauea`, "Tepi Kaldera Kīlauea", unlock "Menang melawan
  kubu Hawaii". Palette fields match `arenas.js` ARENAS exactly; props:
  distant caldera rim + faint lava-lake glow behind opponent crystals
  (landscape only), ʻōhiʻa lehua trees, basalt field with lava cracks
  outside lanes, steam wisps, ocean horizon. Pillars: plain black basalt,
  smooth uncarved bands, coral-sand plinths, lava-glow braziers — same rim
  footprint rules as arenas.js (never in a lane / before a crystal).
  **No heiau, altar, kiʻi or offerings in the arena** — the caldera is a
  landscape, not a temple set.
- **Voices** (`audio.js` VOICES shape): Hawaiian 165 Hz triangle;
  pele-kilauea 196 triangle (dignified alto), kane 110 sine, kanaloa 82
  sine, maui-hawaii 185 triangle, moo-muda 73 sine, pueo 330 sine.
  Abstract synth timbres only — never an imitation of oli (chant) or mele.

## Research first: canonical forms

Researched before finalising art/model (Gun's rule). `RESEARCH[id]` in the
module is the binding sheet (form/head/body/limbs/clothing/weapons/
symbols/colours/variants/limits/mustNotChange); summary:

- **Pele / Pelehonuamea** — akua of volcanoes/fire, creator-destroyer of
  land, home Halemaʻumaʻu crater, Kīlauea; body is lava and steam; forms
  include woman, old woman in white, white dog. Art: dignified woman,
  long black hair, modest flowing red-black garment, Pāʻoa digging staff,
  small white dog, ʻōhiʻa lehua nearby, caldera behind. Never blonde (the
  Hitchcock portrait was criticised by Native Hawaiians and replaced in
  2003 by Arthur Johnsen's red-shades painting with Pāʻoa), never
  sexualised, no offerings, no "curse"/taking-rocks joke.
- **Kāne** — one of four great akua (Kū, Lono, Kāne, Kanaloa); life,
  creation, sunlight, fresh water, forest; "god of fresh water and life".
  Kinolau: sunlight, spring water, kalo, ʻohe bamboo, rainbow, pueo. No
  single canonical human portrait → artist-interpretation calm elder in
  plain cloak by a spring, defined by kinolau. No kiʻi carving copy, no
  altar (pōhaku o Kāne is a prayer stone, not depicted).
- **Kanaloa** — great akua of deep ocean, voyaging, fishing/fishponds,
  healing; paired with Kāne travelling and opening springs. Canonical
  kinolau heʻe (octopus; also squid, porpoise, banana) → depicted as a
  great calm octopus, **not** an invented human portrait and not a kraken
  horror. Eight arms, suckers, distant voyaging sail.
- **Māui** — kupua culture hero, son of Hina (Kumulipo); Hawaiian feats:
  fishing up islands with Mānaiakalani (brothers paddle, island rises),
  lassoing the sun's rays at Haleakalā so Hina's kapa could dry. Young
  adult, plain kihei cloak + malo, big hook + rope + sun. **No Disney
  Moana likeness/body/tattoos, no kakau patterns.**
- **Mānaiakalani** (artefact) — Māui's great hook; also the summer-fall
  star family (Scorpius hook + Summer Triangle line coil, fishing for
  Pimoe). Art: large curved polished hook + coiled line + stars. Hawaiian
  sources do **not** make it a grandmother's jawbone — that is Māori
  Murirangawhenua; do not import it. No blood bait.
- **Moʻo** — reptilian water akua/ʻaumakua guarding freshwater ponds,
  fishponds, streams; mostly female shapeshifters; Kamakau via Beckwith:
  12–30 ft, black, in inland fishponds; 288 catalogued (Brown 2022).
  Generic **unnamed** young moʻo ("Muda" = game invention for Common):
  sleek dark lizard half-submerged in a freshwater pool. Named moʻo
  (Kihawahine, Hauwahine) belong to places/families — not used. No wings,
  horns, fire or dragon spikes; guardian, not monster.
- **Pueo** — endemic Hawaiian short-eared owl (*Asio flammeus
  sandwichensis*), kinolau of ʻaumakua for many families; mottled
  brown/buff, round facial disk, dark eye patches, yellow eyes, black
  bill, hunts by day over grassland. Never barn-owl heart-shaped face or
  horned-owl tufts; generic unnamed pueo only.
- **Mata Air Kāne** (spell) — springs opened by Kāne and Kanaloa travelling
  together seeking water; fresh water is Kāne's most important kinolau.
  Name is descriptive Indonesian, **not** the mele title "Ka Wai a Kāne";
  no chant text in art. Empty spring + kalo + bamboo + rainbow spray.
- **Fusions** are invented and labelled: moʻo+kraken (lizard front,
  tentacles rear), lava+phoenix bird over caldera (explicitly **not** a
  Pele form or Hawaiian bird).

## Respectful limits (living culture)

Native Hawaiian religion is a living tradition, not a dead mythology:
Pele is revered as ʻohana/ʻaumakua by some Puna/Kaʻū families (NPS asks
visitors to approach Kīlauea respectfully and ask permission), moʻo/pueo
are family/place guardians, heiau are sacred places. Therefore, for every
card, arena and model: dignified, never caricature; **no** tiki-bar
aesthetic, copied kiʻi forms, kapa or kakau (tattoo) patterns, hula/lei/
grass-skirt/ukulele tourist shorthand, heiau altar, hoʻokupu offerings,
ʻawa ceremony, chant/mele text, human-sacrifice references (Kū is not in
this roster), or "Pele's curse" jokes. Clothing is plain unpatterned
woven cloak/malo or modest dress. Versions of moʻolelo vary by family,
place and teller — the cards use widely documented forms and label game
inventions (Moʻo Muda, fusions, Kāne's elder portrait) as inventions.

## 2D + 3D spec

- **2D**: `ART_SPECS[id]` gives composition/palette/must/mustNot per card.
  Raw panel tall, subject mid-frame, painterly, restrained glow, correct
  anatomy, **no baked text/letters**; UI crops with `artFocus`
  (y 0.36–0.50). Framed card text is UI-typeset, as in the base catalogue.
- **3D**: `buildModel(id, THREE)` → Group, base y=0, faces +Z,
  `userData {idle(t), parts, meta{research, artSpec}}`, rarity scale
  Common 0.78 / Rare 0.95 / Epic 1.18 / Legendary 1.45 (fusion ×1.09),
  `legendaryArrival` on legendaries + fusions. Plans: owl (pueo), lizard
  (moʻo, +tentacles fusion), spell-spring, artefact-hook, humanoid
  (Māui hook/rope/sun; Pele lava plinth/Pāʻoa/white dog; Kāne
  spring/kalo/sun), octopus (Kanaloa, 8 tube arms), bird (lava phoenix).
  No BoxGeometry anywhere.
- **Verified in Node** (vendored THREE r160): `validateExpansion()` and
  `validateExpansion(existingIds)` both `[]`; all 10 `buildModel` calls
  build (13–25 meshes each), `idle(t)` runs, zero BoxGeometry. Not
  verified: visual render/screenshot, engine fx behaviour, art panels
  (not generated in this task).

## Sources

Authoritative first (Kamehameha Schools Kumukahi, University of Hawaiʻi
Kahoʻiwai, NPS, Hawaiʻi DLNR birding trails, Bishop Museum); general
references only where they restate those.

- Kāne (four akua, fresh water/life, kinolau, springs with Kanaloa):
  https://kumukahi.org/units/ke-ao-akua/akua/kane
- Kanaloa (deep ocean, voyaging, fishing, kinolau heʻe/squid/banana/
  porpoise, travels with Kāne): https://www.hawaii.edu/kawaihapai/akua-list/kanaloa/
- Pele (Halemaʻumaʻu home, ʻohana/ʻaumakua, respect/ask permission):
  https://www.nps.gov/articles/pele.htm
- Pele kino lau lava/woman, do not take rocks:
  https://www.nps.gov/hale/learn/historyculture/deities.htm
- Mānaiakalani star family (Scorpius hook + line coil, Pimoe):
  https://www.hawaii.edu/kawaihapai/manaiakalani/
- Māui snaring the sun at Haleakalā (Hina's kapa, kaula rope, wiliwili):
  https://maui.hawaii.edu/pd/wp-content/uploads/2021/06/Hokulani-Holt-Slides-1-5-21-Kaao-FYE-Institute.pdf
- Māui Hawaiian feats (islands, Manaiakalani, sun, genealogy):
  https://en.wikipedia.org/wiki/M%C4%81ui_(Hawaiian_mythology)
- Moʻo (Beckwith/Kamakau: fishpond guardians, 12–30 ft, black):
  https://getgnosis.app/read/hawaiian-mythology/10/
- Moʻo named guardians / Hauwahine (Bishop Museum, Pukui HEN):
  https://blog.bishopmuseum.org/nupepa/womens-history-month-part-2/
- Pueo (endemic, mottled brown, yellow eyes, diurnal, ʻaumakua):
  https://hawaiibirdingtrails.hawaii.gov/bird/hawaiian-short-eared-owl/
- Pele forms (white dog / old woman / young woman, red dress, Pāʻoa,
  Johnsen painting replacing Hitchcock):
  https://en.wikipedia.org/wiki/Pele_(deity)

Limits of sources: moʻolelo vary significantly by version (NPS notes this
explicitly); some details (Māui's rope material, Pele's dog as form vs
companion, Kanaloa's underworld association) differ across sources and
are recorded as variants in `RESEARCH`, not asserted as single canon.
No Native Hawaiian cultural consultant reviewed this set — recommend
coordinator seek review before public/commercial release, especially for
Pele/Kāne/Kanaloa depictions.
