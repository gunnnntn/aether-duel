# Aether Duel — Thai Mythology Expansion

Module: `game/src/myth-thai.js` (plain script, `window.AD.MYTH_THAI` /
`module.exports`, same schema as `cards.js`). Coordinator appends `CARDS`,
merges `FACTIONS`/`HERO_POWERS`/`VOICES`/`ARENAS`, adds `FUSIONS` recipes
to the existing fusion pool, registers `buildModel(slug, THREE)`.
No art files generated in this task — `art`/`cardArt` paths follow the
existing convention (`assets/art/<slug>.jpg`, `assets/cards/<slug>.jpg`)
and must be produced/QC'd against `ART_SPECS` + `RESEARCH` below.

**Slugs:** `thai-hanuman` and `thai-garuda` carry the `thai-` prefix
because the bare slugs belong to the earlier Hindu set
(`myth-hindu-china-aztec.js`); display names unchanged, all internal
references (voices, research, art/model specs, recipes) prefixed.

## Roster (8 = Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

| Card | Rarity/Type | Cost | ATK/HP | Effect |
|---|---|---|---|---|
| Kinnari | Common Unit | 2 | 2/3 | Terbang: lewati unit darat |
| Hujan Bunga Himmapan | Common Spell | 3 | – | Sembuhkan kristal 2, unitmu +1 HP |
| Phaya Nak | Rare Unit | 5 | 4/7 | Tarik musuh ke jalurnya, kunci 1 ronde |
| Tri Phet | Rare Artefact | 4 | – | Unit Thai +1 ATK |
| Hanuman | Epic Unit | 6 | 6/6 | Bangkit lemah sekali, serangan ganda sekali |
| Garuda | Epic Unit | 6 | 5/6 | Terbang, buru unit terlemah |
| Phra Ram | Legendary Unit | 8 | 6/7 | Panah dharma: 3 damage ke satu jalur |
| Mae Thorani | Legendary Unit | 7 | 4/8 | 2 damage + dorong satu jalur, sembuhkan kristal 2 |

Identity: Himmapan/Ramakien guardianship — flying song, river protection,
loyal agility, righteous archery, earth-witness flood. Control + heal +
precise damage, distinct from Olympus burst / Sea freeze / Underworld revive.
Rarity is deck frequency, not lore rank (Garuda/Hanuman Epic so Phra Ram
and Mae Thorani can be the two Legendaries).

**Hero power** — Panah Dharma (2): 2 damage ke unit musuh terkuat; tanpa
unit musuh, sembuhkan kristalmu terlemah 2. Benchmarked under Zeus
(3 dmg / 3 to crystal): weaker burst, gains the heal fallback.
**Arena** — Tangga Naga Himmapan (`ARENAS.himmapan`, arenas.js palette
format; pillars on the existing symmetric rim/plinth system, sunk plinths,
never in a lane or before a crystal; abstract Naga balustrade + lotus pond,
no temple replica, no Buddha image, no royal emblem).
**Voices** — `VOICES` {f,t,character} per faction + named figures;
procedural tones only, no chant/sacred-recitation imitation.
**Fusion** (invented, into existing pool, +1 energy): Naga Aether =
Phaya Nak + Pegasus; Griffin Badai = Garuda + Kinnari; Ksatria Eclipse =
Hanuman + Achilles. Each carries `minCombinedCost` engine fallback.

## Balance (recomputed in Node, `validateExpansion()` → `[]`)

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`, target 0.90–1.10.

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Kinnari | 5.00 | 4.80 | 1.042 |
| Hujan Bunga Himmapan | 6.60 | 6.90 | 0.957 |
| Phaya Nak | 11.40 | 11.10 | 1.027 |
| Tri Phet | 8.20 | 9.00 | 0.911 |
| Hanuman | 13.20 | 13.20 | 1.000 |
| Garuda | 13.00 | 13.20 | 0.985 |
| Phra Ram | 16.20 | 17.40 | 0.931 |
| Mae Thorani | 14.80 | 15.30 | 0.967 |

All in band; min 0.911, max 1.042, mean 0.977. Commons efficient/fragile,
legendaries pay for game-ending effects — same curve as the base catalogue.
New `fx` keys for engine: `spellHimmapan` (≈ healCrystal+buff),
`artTriPhet` (≈ artMjolnir), `hanumanWind` (≈ reviveWeak+doubleOnce),
`garudaHunt` (≈ flying+huntWeak), `phraRamArrow` (≈ zeusLane),
`thoraniFlood` (≈ spellWave+healCrystal). Until implemented, map to the
nearest existing key in parentheses.

## Research — canonical forms (researched before art/model)

Full per-card sheet in `RESEARCH` (form/head/body/limbs/clothing/weapons/
symbols/colours/variants/limits/mustNotChange); `ART_SPECS` = 2D panel
brief, `buildModel` = living 3D form (idle animation, rarity scale
0.78/0.95/1.18/1.45, no BoxGeometry, base y=0, faces +Z). Key findings:

- **Phra Ram**: Ramakien hero, avatar of Vishnu/Phra Narai. Thai depiction =
  **green complexion**, tall pointed gold **chada** crown, patterned royal
  garments, bow and arrow; khon prince form has **two arms** (four arms =
  divine Phra Narai variant, noted not used; puppetry white / Narai purple
  variants not used). Dignified ideal king, no modern royal likeness.
- **Hanuman (Thai)**: **white monkey** (ling phueak), general of Phra Ram,
  son of Nang Sawaha and Phra Phai the wind; white face, open mouth, gold
  coronet, earrings, diamond hair, crystal fang; weapons **Tri Phet**
  trident (+ mace, crystal discus) from Phra Isuan via Phra Phai; revives
  through wind, shapeshifts. Four faces/eight arms is a display form, not
  the base card. Heroic/playful, never grotesque caricature.
- **Phaya Nak (Naga)**: sacred serpent protector, Mekong guardian, temple
  stair balustrade, Mucalinda sheltering the Buddha (Buddha **not**
  depicted). Odd head counts 1/3/5/7/9 — card uses **five** flame-crested
  heads splayed like a peacock tail, fangs/forked tongues, emerald
  undulating body, gold scale collar. **No wings, no legs** — not a
  Western/Chinese dragon; protector, never evil.
- **Garuda (Phra Khrut)**: king of birds, Vishnu's mount, Naga's enemy;
  eagle head/hooked beak, human torso/arms, great wings, talon legs.
  **Binding limit:** the frontal heraldic Garuda (Phra Khrut Pha, adopted
  1911 under Rama VI) is Thailand's national/royal emblem with regulated
  use (Royal Warrant; 1991 Garuda Emblem Act). Card/model therefore use a
  **3/4 flight pose, feather crest instead of royal chada, no seal/text/
  warrant implication** — temple/myth Garuda, not the state emblem.
- **Mae Thorani**: earth goddess (Vasundhara/Dharani) of Theravada
  Southeast Asia; witnessed the Buddha's merit and **wrung her long hair**
  so the water of generosity washed away Mara's army. Young woman, modest
  traditional dress, both hands twisting hair, torrent pouring. Still
  venerated (shrines, waterworks emblem — logo not copied). **No Buddha or
  Mara figures, never sexualised.**
- **Kinnari**: female kinnara of Himmapan; Manora/Manohara is the famous
  Thai heroine. Woman head/torso/arms in modest angel-like costume,
  **bird lower body** (swan/goose), wings, tail, bird feet — golden
  half-maiden/half-goose figures at Wat Phra Kaew. Not an apsara.
- **Tri Phet / Hujan Bunga Himmapan**: trident is canonical Ramakien
  (artefact still life, exactly 3 prongs, diamond tips); the flower-rain
  spell is an **invented** Himmapan spell, labelled as such, no deity/rite.

2D rules (blueprint anti-AI-slop): flat hand card, one clear subject, correct
anatomy/hands/weapons, one light source, restrained glow, text typeset by
UI never baked in, no sacred Thai text/amulet/emblem copying. 3D emergence
matches the art: same creature, pose language, colours, weapons; common
small, rare clear, epic dramatic, legendary cinematic (`legendaryArrival`).

## Sources

- Thailand Foundation, *Ramakien: Thailand's National Epic* — Phra Ram
  avatar of Vishnu, green body, magical arrow: https://thailandfoundation.or.th/ramakien-thailands-national-epic/
- Hanuman in Thai art/Ramakien (white monkey, Tri Phet, khon, Wat Phra Kaew
  murals): https://thaiamuletexchange.com/wiki/hanuman-in-thai-art-and-amulets
  and https://www.cittra-collective.com/blogs/thailand-culture-and-history/hanuman-thailand
- Phra Mae Thorani iconography (hair-wringing, Mara, dana parami):
  https://en.wikipedia.org/wiki/Phra%20Mae%20Thorani
- Emblem of Thailand / Garuda (Phra Khrut Pha, 1911, Vishnu's vahana,
  regulated royal/state use): https://en.wikipedia.org/wiki/Emblem_of_Thailand
  and https://thaigraph.com/patterns/garuda/
- Naga in Thai architecture (Phaya Nak, balustrades, Mucalinda, head counts):
  https://Thaigraph.com/patterns/naga/ and
  https://www.asianscholarship.org/asf/ejourn/articles/Phan%20Anh%20Tu3.pdf
- Kinnara/Kinnari + Manora (Himavanta, half-maiden half-goose, Wat Phra Kaew):
  https://en.wikipedia.org/wiki/Kinnara and
  https://southeastasianlibrarygroup.wordpress.com/2026/04/15/suthon-and-manora-a-jewel-of-thai-literature-art-and-performance/
- Himavanta/Himmapan creatures (Trai Phum Phra Ruang, Ramakien, Wat Phra Kaew
  murals): https://en.wikipedia.org/wiki/Himavanta_creatures

## Limits / honest caveats

- Sources are secondary (encyclopaedia/foundation/museum-adjacent pages),
  not Thai-language primary texts; transliteration varies (Khrut/Krut,
  Himmapan/Himavanta, Thorani/Dharani). A Thai cultural reviewer should
  check final art before release, especially Garuda and Mae Thorani.
- No art generated and no engine integration in this task (files-only
  scope); balance is formula-verified, not sim-verified. `buildModel`
  smoke-tested in Node with a THREE stub (all 8 build + idle, 13–51
  meshes); not visually rendered — coordinator should screenshot-check
  silhouettes (5 Naga heads, Kinnari bird lower body, Garuda non-emblem
  pose, Thorani hair torrent) before shipping.
- Living traditions: Ramakien/khon, Naga and Mae Thorani veneration, and
  the Garuda emblem are current Thai cultural/religious/royal symbols.
  Keep depictions dignified, avoid merchandise use of the Garuda card
  art in Thailand without legal advice, and never present invented
  spell/fusion content as canonical lore.
