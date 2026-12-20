# Aether Duel — Mythology Expansion: Nusantara (10 cards)

Module: `game/src/myth-nusantara.js` (plain script, same contract as
`myth-norse-egypt-japan.js`: `window.AD.MYTH_NUSANTARA` in browser,
`module.exports` under Node). Exports `FACTIONS`, `VOICES`, `CARDS`,
`byId`, `TRADITIONS`, `ART_SPECS`, `FUSIONS`, `ARENAS`, `ARENA_LIST`,
`MODEL_SPECS`, `buildModel`, `registerModels`, balance helpers,
`emergenceFor`, `validate()` (returns `[]`, verified in Node; all 10
models also built + `idle(t)`-stepped against `game/vendor/three.min.js`).

**Slug:** Garuda is `nusantara-garuda` because bare `garuda` belongs to
the earlier Hindu set (`myth-hindu-china-aztec.js`); display name
unchanged, all internal references use the prefixed slug.

**Nusantara is not one mythology.** Every card carries a `tradition`
field naming the specific people/region it belongs to (Dayak, Batak
Toba, Bugis, Sundanese, Balinese Hindu, Javanese wayang, Javanese &
Sundanese, pan-archipelago Hindu-Buddhist). The faction is a playable
alliance of guardians, not a claim that these traditions are one system.
Rarity is deck frequency, not sacred rank.

## Roster & balance

Formula (house): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10. Recomputed from the
module, not hand-copied:

| Card | Tradition | Rarity/Type | Cost | ATK/HP | Effect | fx | Ratio |
|---|---|---|---|---|---|---|---|
| Enggang Dayak | Dayak | Common Unit | 2 | 2/2 | Terbang: lewati unit darat | `flying` | 0.938 |
| Singa Batak | Batak Toba | Common Unit | 2 | 1/4 | Perisai: -1 damage pertama | `shield` | 1.000 |
| Sawerigading | Bugis | Rare Unit | 4 | 4/4 | Berlayar: pindah jalur sekali | `moveOnce` | 0.933 |
| Panen Pohaci | Sundanese | Rare Spell | 3 | — | Sembuhkan kristal 3, unit segaris +1 HP | `spellPohaci`† | 0.957 |
| Kujang | Sundanese | Rare Artefact | 4 | — | Serangan pertama unitmu +1 damage | `artKujang`† | 0.933 |
| Barong Ket | Balinese | Epic Unit | 6 | 4/8 | Penjaga: unit segaris -1 damage pertama | `barongGuard`† | 0.955 |
| Rangda | Balinese | Epic Unit | 6 | 5/6 | Tatapan Rangda: bekukan 1 unit | `rangdaHex`† | 0.939 |
| Semar | Javanese | Epic Unit | 5 | 2/7 | Pituduh: sembuhkan kristal 2, unit segaris +1 HP | `semarGuide`† | 0.955 |
| Nyi Roro Kidul | Javanese & Sundanese | Legendary Unit | 8 | 5/8 | Ombak Selatan: tarik & kunci 1 unit, 2 damage ke jalurnya | `roroWave`† | 0.931 |
| Garuda | Hindu-Buddhist archipelago | Legendary Unit | 8 | 6/7 | Terbang: lewati unit darat, serangan pertama +2 | `garudaDive`† | 0.920 |

Counts: Common 2 · Rare 3 · Epic 3 · Legendary 2; Unit 8 · Spell 1 ·
Artefact 1. Ratio min 0.920, max 1.000, mean 0.946 — in line with the
base catalogue (mean 0.955) and the other expansions; legendaries sit
low in the band because they pay for game-shaping effects.

† New `fx` keys for the engine. Nearest existing fallback until
implemented: `spellPohaci` → `healCrystal` (stronger), `artKujang` →
`firstStrike` as a passive, `barongGuard` → `shield` on lane-mates,
`rangdaHex` → `freeze1`, `semarGuide` → `freyaBless`-style heal/buff,
`roroWave` → `pull` + `root2` on one target, `garudaDive` → `flying` +
`firstStrike`. No balance change is needed for any fallback except
`spellPohaci`→`healCrystal`, which would under-deliver its cost.

**Faction identity:** guardianship and balance — shields, healing, lane
control (move/pull/root/freeze) and one flying finisher. Deliberately
no direct-damage spell (cannot out-burst Olympus) and no revive
(cannot out-grind Underworld). Weakness: slow clock; wins by keeping
crystals alive and locking lanes, so direct crystal pressure and
spell-immune units are its natural counters.

## Hero power, arena, voice, fusion

- **Hero power — Pituduh Semar** (2 energy, once/turn): heal your
  weakest crystal 2 and your weakest unit gains Shield (-1 first
  damage); with no unit, draw 1. Comparable to Poseidon (lane damage +
  heal 2) and Odin (draw 1 + 1 damage); it is counsel, not an attack.
- **Arena — Gerbang Candi & Laut Selatan** (`nusantara`, unlock: beat
  the Nusantara faction). Palette fields match `arenas.js` exactly.
  Props: generic split-gate (candi bentar) silhouette behind the far
  crystals — not a replica of a named sacred temple — tiered meru-roof
  silhouette, distant volcano, frangipani + petals, rice-terrace steps,
  sea-green Southern Sea wave band beyond the far rim. Pillars stay on
  the rim following the lanes, plinths sunk into the floor.
- **Voice** (`VOICES`, audio.js `{f,t}` shape): Nyi Roro Kidul calm low
  alto with ocean-noise breath; Garuda resonant chest voice, raptor-cry
  formant on summon only; Barong wooden jaw-clack percussion with no
  speech (Barong does not speak in performance); Rangda dry, commanding
  older female voice, never cackling; Semar warm unhurried storyteller.
  Procedural gamelan-like metallophone partials only — no imitation
  chant or mantra.
- **Fusion recipes** (into the existing 6-card pool, +1 energy):
  Griffin Badai = Garuda + Pegasus; Leviathan Es = Nyi Roro Kidul +
  Kraken; Ksatria Eclipse = Semar + Charon (two guides who ferry
  heroes through). Barong + Rangda deliberately does **not** fuse into
  a "winner" — their pairing is balance, not annihilation.

## Canonical forms (research) → 2D + 3D spec

Full per-card painting briefs are in `ART_SPECS` in the module
(composition / palette / must-have / avoid); the procedural 3D models
follow the same brief (ellipsoid bodies, tube limbs/tails, lathe robes,
layered feather wings, no boxes; base at y=0, faces +Z, living idle:
breathing bob, head sway, wing flap, Barong jaw clack, Rangda tongue
sway, wave/rice particles). Emergence scale by rarity as house:
Common 0.85 simple, Rare 1.1 clear, Epic 1.3 dramatic, Legendary 1.6
cinematic.

- **Enggang Dayak** — rhinoceros hornbill (*Buceros rhinoceros*),
  *tingang* in Ngaju Dayak tradition: sacred messenger linking upper
  and earthly worlds, forest guardian, carved/woven/danced across
  Dayak communities (traditions vary by group; Kanayatn study:
  Sahertian 2021). Spec: black body, white-banded long tail, huge
  curved beak with upturned orange-red casque. Not a toucan, not a
  headdress on a human.
- **Singa Batak** — Toba Batak *singa*: composite supernatural guardian
  carved on house façades/beam ends, buffalo horns, bulging eyes,
  rectangular nose, spiral foliate carving, red/black/white *gorga*
  paint; beam + singa together evoke Naga Padoha (Met Museum). Spec:
  awakened carving on a serpent-like beam. Not a real lion.
- **Sawerigading** — Bugis prince of Luwu, central human hero of the
  *La Galigo / Sureq Galigo* epic; his great ship (from the felled
  Welenreng tree) is tied in shipwright tradition to pinisi boatbuilding
  of South Sulawesi (UNESCO ICH). Spec: banded woven sarong, sash,
  *badik* dagger at waist, two-masted sail behind. Clothing is
  stylised — see Limits. Not a pirate, not Javanese dress.
- **Panen Pohaci** (spell) — Nyi/Nyai Pohaci Sanghyang Asri, Sundanese
  form of Dewi Sri, rice goddess of Java/Sunda/Bali; rice sprig is her
  attribute, harvest rites include Seren Taun. Spec: the harvest
  itself — golden sheaf, drooping panicles, flooded terraces — **not**
  the goddess's body used as a weapon effect. Rice, never wheat.
- **Kujang** (artefact) — Sundanese blade, 20–25 cm, asymmetrical:
  pointed tip (*papatuk/congo*), bulging base curve (*eluk/silih*),
  inward belly curve (*tadah*), small blade holes (*mata*) sometimes
  gold/silver-filled; farmer's tool turned pusaka, pencak silat blade.
  Spec: profile silhouette first. Not a wavy keris, not a straight
  dagger.
- **Barong Ket** — Balinese lion-like guardian, Banaspati Raja, worked
  by two dancers; gilded mask, bulging eyes, hinged clacking jaw,
  shaggy fibre body with mirror-glass pieces, beard with frangipani;
  sacred masks are consecrated and kept in the temple. Spec: dance
  form, mirror discs, jaw-clack idle. Not a Chinese lion-dance copy,
  not a mascot. **No replica of a consecrated mask** — a game
  interpretation of the public dance form.
- **Rangda** — "the widow": fierce aspect of Durga in the Calonarang /
  Barong drama; white mask, bulging concentric eyes, flaring nostrils,
  curving fangs, long gold tongue, flame ornaments, horsehair cloak,
  long claws, white magic cloth (museum mask descriptions). Barong and
  Rangda enact *rwa bhineda* — complementary opposites held in
  balance; neither is destroyed and Rangda is **not** simply "evil".
  Spec: clothed, dignified, checkered sash; never nude, never a
  Halloween witch, no cackling caricature.
- **Semar** — Javanese wayang *punakawan* who is divine: Sang Hyang
  Ismaya in human form, *dhanyang* guardian of Java, counsellor who
  dares protest the gods. Canonical body: short and round, bulging
  belly/chest/rear, flat nose, protruding lower jaw, tired eye,
  checkered hipcloth; wayang wong pose leans forward, one hand palm-up
  on his back, other reaching forward with forefinger extended. Spec
  follows that pose exactly. Not a slim hero, not a jester.
- **Nyi Roro Kidul** — Queen of the Southern Sea (*Samudra Kidul*) in
  Javanese and Sundanese tradition (Mataram courts, south coast from
  Pelabuhan Ratu to Banyuwangi; Pajajaran/Dewi Kadita origin tellings;
  sea-green *hijau gadung* is her colour and is avoided by wearers on
  that coast). Depictions vary: beautiful woman, sometimes
  snake/fish-tailed. Spec chooses the dignified woman in sea-green
  kebaya/long dodot standing on waves. Not a mermaid pin-up, not a
  horror ghost.
- **Garuda** — divine bird of Hindu tradition (Mahabharata birth story,
  frees his mother Vinata from the nagas, becomes Vishnu's *vahana*),
  also Buddhist/Jain; iconography: beak, wings and talons of a raptor
  on a partly human body, golden-yellow wings, big open eyes, crown,
  sometimes holding an amrita jar; in Bali a temple guardian / Vishnu's
  vehicle. Spec: anthropomorphic form with amrita jar. **Never** a copy
  of the Garuda Pancasila state emblem (no shield, scroll or heraldic
  pose).

## Integration (coordinator)

1. Append `CARDS` to the catalogue; merge `FACTIONS.Nusantara` into
   `data.js`, `VOICES` into `audio.js`, `ARENAS.nusantara` palette into
   `arenas.js` + build its `props`, `FUSIONS` into the fusion table.
2. Register models via `registerModels(registry)` or call
   `buildModel(slug, THREE)`; emergence scale/arrival via
   `emergenceFor(card)`.
3. Implement the seven new `fx` keys (or ship the fallbacks above).
4. Commission art from `ART_SPECS`: flat 2D panel
   `assets/art/<slug>.jpg`, framed card `assets/cards/<slug>.jpg`,
   UI-typeset text, `artFocus` applied as object-position. Inspect
   each painting full-size and at hand size before acceptance
   (house anti-AI-slop QC); reject generic/wrong-tradition reads.

## Sources

- Nyi Roro Kidul: https://en.wikipedia.org/wiki/Nyi_Roro_Kidul ·
  https://arcana.asbn.jp/en/indonesia/nyai-roro-kidul
- Barong / Rangda (museum): https://artsandculture.google.com/story/twVxmtcfBw92Ig ·
  https://collection.shangrilahawaii.org/objects/6136/carved-and-painted-wooden-mask-of-rangda ·
  https://www.horniman.ac.uk/object/26.7.50/2/
- Semar / punakawan: https://en.wikipedia.org/wiki/Punakawan
- Garuda: https://www.divinityatlas.com/mythical-creatures/garuda ·
  https://asianartnewspaper.com/garuda-in-bali/
- Enggang (Dayak Kanayatn, Sahertian 2021):
  https://www.mendeley.com/catalogue/1c7ce7e5-96cc-3db9-ba47-232f014533fd/
- Sawerigading / pinisi: https://en.wikipedia.org/wiki/Phinisi ·
  https://ich.unesco.org/doc/src/35079.pdf
- Singa (Met Museum): https://www.metmuseum.org/art/collection/search/316064 ·
  https://www.metmuseum.org/art/collection/search/318925?where=Indonesia
- Kujang: https://en.wikipedia.org/wiki/Kujang_(weapon)
- Dewi Sri / Nyi Pohaci: https://en.wikipedia.org/wiki/Dewi_Sri

## Limits (honest)

- **No art files ship with this module** — `art`/`cardArt` paths follow
  the house convention but the 20 JPGs do not exist yet; `ART_SPECS` is
  the brief to paint/generate + QC them from. Do not ship the faction
  until art passes full-size inspection.
- **Seven new `fx` keys are not implemented in the engine** (fallbacks
  listed above). Balance ratios assume the stated effects.
- **No playtest/sim run** for this faction vs the others; ratios are
  formula-checked only, same caveat as the base catalogue doc.
- Traditions vary internally (Dayak groups, Batak subgroups, Barong
  forms, Nyi Roro Kidul tellings, spelling variants Nyai/Nyi,
  Pohaci/Puhaci). Specs pick one documented form per card and name it;
  Sawerigading's dress and the queen's kebaya are stylised game
  interpretations, not ethnographic reconstructions. Before public
  release, a cultural-consultant pass by practitioners from the named
  traditions is strongly recommended — especially Balinese Hindu
  (Barong/Rangda) and living-belief figures (Nyi Roro Kidul, Dewi Sri).
- 3D models are procedural interpretations matching the art brief, not
  scans; mesh counts 15–90 per model, verified to build and animate
  headlessly, not yet screenshot-QC'd in the arena.
