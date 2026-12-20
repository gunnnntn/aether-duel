# Aether Duel — Mythology Expansion: Māori (8 cards)

Module: `game/src/myth-maori.js` (plain script, `window.AD.MYTH_MAORI` in
browser, `module.exports` under Node — same contract as
`myth-norse-egypt-japan.js`). Coordinator wires it in; nothing else was
touched. Exports: `FACTIONS`, `VOICES`, `CARDS`, `byId`, `FUSIONS`,
`ARENAS`, `ARENA_LIST`, `ART_SPECS`, `MODEL_SPECS`, `buildModel`,
`registerModels`, `SOURCES`, balance helpers, `emergenceFor`, `validate`
(returns `[]`, verified in Node; all 8 models also built headless against
`game/vendor/three.min.js`, idle anims stepped, 0 box geometries).

**Slugs:** `maori-taniwha`, `maori-mere-pounamu`, `maori-tangaroa` and
`maori-maui` carry the `maori-` prefix because the bare slugs belong to
the earlier Polynesian set (`myth-celtic-meso-slavic-poly.js`); display
names, art/model specs and recipes use the prefixed slugs throughout.

## Respect first — living culture, not a dead pantheon

Māori traditions are living, held by iwi/hapū, and vary between them;
there is no single canon. This roster uses one widely recorded telling
(Te Ara, the Encyclopedia of New Zealand) and says so in-game copy should
too. Atua are ancestors with continuing influence, not just "gods" to
collect. Hard rules baked into every spec below:

- **No invented tā moko** on any face/body — moko is whakapapa, not a
  texture. Faces are bare; identity comes from garment, object, domain.
- **No copied iwi-specific designs**: no whakairo carving, kōwhaiwhai
  rafter patterns, or tāniko borders traced from real taonga. Woven bands
  are original, plain, geometric.
- **No real karakia text, no haka imitation, no marae/wharenui replica**
  as arena or backdrop. The arena is an original coastal forest edge.
- **Macrons always** in display names (Māori, Māui, Tāne-mahuta,
  Tāwhirimātea, Te Ika-a-Māui, pūtōrino, kākahu); ASCII only in ids/keys.
- Rarity = deck frequency, not lore rank (a kaitiaki taniwha can be
  Common while Māui the hero is Legendary).
- **Before any commercial release**: engage Māori artists/consultants,
  check names/pronunciation with speakers, and review against IPONZ's
  Aratohu Mātauranga guidance. This module is a respectful draft, not a
  substitute for that relationship.

## Research → design (canonical forms used)

- **Atua / separation**: Ranginui (sky father) and Papatūānuku (earth
  mother) were forced apart by their children; Tāne pushed with his legs,
  light entered (Te Ao Mārama). Tāne = forest/birds, Tangaroa = sea/fish,
  Tāwhirimātea = wind/weather — the one brother who opposed the
  separation and whose storms followed. → Tāne's effect is light/forest
  growth + knowledge; Tāwhirimātea's is a grieving storm, not evil.
- **Tāne-mahuta**: forest and birds are his children; he also brought the
  three baskets of knowledge (ngā kete wānanga). → hero power + 3 woven
  kete and birds in art/3D; giant kauri behind him.
- **Tangaroa**: atua of sea and fish; first catch returned to him. → tide
  that heals/buffs rather than a trident (he is not Poseidon); fish
  circle him; pūtātara shell trumpet (taonga puoro family of Tangaroa).
- **Māui**: trickster hero; fished up Te Ika-a-Māui (North Island) with a
  hook from his grandmother Muri-ranga-whenua's jawbone. → hook-pull
  effect, jawbone hook + flax line + waka prow; spell is the land-fish
  rising. Explicitly not the Disney *Moana* likeness.
- **Taniwha**: forms vary by tribal tradition — reptilian, shark, whale,
  log, shape-changing; some terrifying, others kaitiaki (guardians) who
  receive karakia and a green twig offering. → ONE guardian form chosen
  (long reptilian river taniwha, spined crest, webbed feet) and labelled
  as one form; green twig on the bank; pull = the river drawing you in.
- **Patupaiarehe**: fairy-like beings of misty peaks/deep forest, light
  skin, red/fair hair, **never tattooed**, red flax garments, luring with
  flute music. → pūtōrino (torpedo-shaped flute) at the lips, mist,
  −ATK aura; no wings/pointed ears (not European fairies).
- **Mere pounamu**: short flat greenstone club, highly prized, symbol of
  authority. → artefact still-life, translucent green edge, flax wrist
  cord through the drilled handle.
- **Garments/instruments**: kākahu cloaks (korowai/kaitaka family, muka
  flax fibre), piupiu-like free-hanging waist strands, pūtōrino/kōauau
  flutes. → lathe cloaks + swinging strand skirts in 3D; plain bands only.

## Roster (8 = Common 2, Rare 2, Epic 2, Legendary 2; 6U + 1 Spell + 1 Artefact)

Balance: `value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`,
target ratio 0.90–1.10. Recomputed from the module, not copied:

| Card | Rarity/Type | Cost | ATK/HP | EffVal | Value | Budget | Ratio | Effect (fx) |
|---|---|---|---|---|---|---|---|---|
| Patupaiarehe | Common Unit | 2 | 2/2 | 1.4 | 5.0 | 4.8 | **1.042** | Musuh segaris −1 ATK (`sirenAura`) |
| Taniwha | Common Unit | 2 | 1/4 | 1.0 | 5.2 | 4.8 | **1.083** | Tarik musuh ke jalurnya (`pull`) |
| Te Ika-a-Māui | Rare Spell | 4 | — | 8.4 | 8.4 | 9.0 | **0.933** | 2 damage + dorong mundur (`spellWave`) |
| Mere Pounamu | Rare Artefact | 4 | — | 8.2 | 8.2 | 9.0 | **0.911** | Unit Māori +1 ATK (`artMere`*) |
| Tangaroa | Epic Unit | 6 | 4/8 | 2.2 | 12.6 | 13.2 | **0.955** | Unit segaris +1 HP, sembuh kristal 2 (`tangaroaTide`*) |
| Tāwhirimātea | Epic Unit | 6 | 5/6 | 2.4 | 12.2 | 13.2 | **0.924** | 2 damage satu jalur (`tawhiriStorm`*) |
| Tāne-mahuta | Legendary Unit | 8 | 5/8 | 4.6 | 16.0 | 17.4 | **0.920** | Unit segaris +1/+1, tarik 1 (`taneForest`*) |
| Māui | Legendary Unit | 8 | 6/7 | 4.4 | 16.0 | 17.4 | **0.920** | Tarik musuh terkuat + 2 damage (`mauiHook`*) |

Mean ratio **0.961**, min 0.911, max 1.083 — all in band. Commons sit at
the top (efficient, fragile), legendaries at 0.920 (paying for
game-shaping effects), matching the base catalogue's shape.

\* New fx keys for the engine, with nearest existing fallbacks until
implemented: `artMere`→`artTrisula` (faction +1 ATK), `tangaroaTide`→
`tritonBuff`+`healCrystal`, `tawhiriStorm`→`raijinDrums`/`zeusLane`
(2 dmg lane), `taneForest`→`laneAura`+`deathDraw`-style draw,
`mauiHook`→`pull` + 2 damage to the pulled unit.

Identity vs other factions: lane control by *drawing in* (taniwha, Māui
hook, land-fish push) + growth/heal (Tangaroa tide, Tāne light) + one
storm lane-clear. No direct crystal burn, no revive — distinct from
Olympus (burn/buff), Sea (freeze/root/draw), Underworld (drain/revive).

## Hero power, arena, voice, fusion

- **Hero power** (faction `Maori`, god Tāne-mahuta, colour `#2e9e77`):
  *Ngā Kete Wānanga*, cost 2 — draw 1, heal weakest crystal 1. In line
  with Odin's draw+damage and Poseidon's damage+heal; knowledge, not force.
- **Arena** `te-ao-marama` — *Te Ao Mārama, Tepi Ngahere dan Laut*,
  unlock: beat the Māori faction. Palette fields match `arenas.js`
  exactly. Props: ponga tree ferns + kauri trunks on rim rocks, river
  ribbon to a sea horizon, distant waka silhouette, mist bands, circling
  birds. Pillars: weathered grey-green stone, plain woven-flax banding
  (original, not tāniko/kōwhaiwhai copies), pounamu trim. Not a marae.
- **Voices** (`VOICES`, audio.js `{f,t}` shape): Tāne-mahuta warm grounded
  baritone, Māui bright quick tenor, Tangaroa deep tide swell,
  Tāwhirimātea grieving storm tenor, Patupaiarehe distant flute-like,
  faction fallback warm/clear. Timbre only — no accent or chant imitation;
  record with Māori speakers if lines are ever voiced.
- **Fusion recipes** into the existing pool: Leviathan Es =
  Taniwha + Hippocampus (min combined 5); Griffin Badai =
  Patupaiarehe + Pegasus (min combined 5). Both +1 energy, as base rules.

## 2D art spec (per card in `ART_SPECS`)

Flat 2D hand card, painterly, one subject/story moment, restrained glow,
correct hands/weapons/instruments, text typeset by UI (never baked).
Each entry gives subject, pose, palette, background, and a `mustNot`
list (no invented tā moko, no trident on Tangaroa, no fairy wings on
patupaiarehe, no dragon wings/fire on taniwha, no *Moana* likeness, no
copied carving/patterns, no map outlines on the land-fish). Art paths
follow the catalogue convention (`assets/art/<slug>.jpg`,
`assets/cards/<slug>.jpg`) with `artFocus` per card — **no art files are
shipped**; the coordinator generates/QCs them piece by piece per the
anti-slop rules, checking hands, the pūtōrino shape, the mere profile,
and the jawbone hook curve at full size and hand size.

## 3D spec (per card in `MODEL_SPECS`, builder in module)

Every card emerges alive from its card, same being/pose language/colours
as the 2D spec; rarity scales size/drama (`emergenceFor`: Common 0.85
simple, Rare 1.1 clear, Epic 1.3 dramatic, Legendary 1.6 cinematic).
Procedural, no boxes: ellipsoid bodies, tapered limbs, lathe kākahu
cloaks, swinging flax strand skirts, tube coils/spirals/lines.

- Patupaiarehe: pūtōrino to lips, mist particles, red flax garment.
- Taniwha: coiled in pool ring, spined crest, webbed feet, lashing tail,
  green-twig offering, head sway.
- Te Ika-a-Māui (spell): fish/stingray landmass with hills rising on a
  flax line + bone hook, foam rings, spray.
- Mere Pounamu (artefact): spatulate greenstone club over muka cloth,
  translucent edge light, wrist cord, slow turn.
- Tangaroa: tide rings + 5 circling fish, pūtātara shell trumpet.
- Tāwhirimātea: 3 rotating wind spirals, rain streaks, streaming cloak.
- Tāne-mahuta: kauri trunk + canopy, 3 woven kete, 4 orbiting birds.
- Māui: leaning back on the flax line, jawbone hook raised, waka prow
  bobbing behind, spray.

Verified headless: 8/8 build, mesh counts 10–80, idle(t) steps clean,
0 `BoxGeometry`, unknown id returns `null`.

## Sources

- Te Ara — Traditional Māori religion / Ngā atua:
  https://teara.govt.nz/en/traditional-maori-religion-nga-karakia-a-te-maori/page-1
- Te Ara — Taniwha (Basil Keane): https://teara.govt.nz/en/taniwha
- Te Ara — Patupaiarehe (Martin Wikaira): https://teara.govt.nz/en/patupaiarehe
- Te Ara — Māui: https://teara.govt.nz/en/first-peoples-in-maori-tradition/page-3
- Te Ara — Whenua, the North and South islands:
  https://teara.govt.nz/en/whenua-how-the-land-was-shaped/page-2
- Te Ara — Tangaroa, god of the sea:
  https://teara.govt.nz/en/te-hi-ika-maori-fishing/page-1
- Te Ara — Rākau Māori weapons:
  https://teara.govt.nz/en/traditional-maori-warfare-riri/page-3
- Te Ara — Kākahu woven cloaks:
  https://teara.govt.nz/en/maori-weaving-and-tukutuku-te-raranga-me-te-whatu/page-2
- Te Ara — Taonga puoro:
  https://teara.govt.nz/en/maori-musical-instruments-taonga-puoro/page-2
- IPONZ — Aratohu Mātauranga checklist:
  https://www.iponz.govt.nz/assets/pdf/Trade-marks/aratohu-matauranga-checklist.pdf

## Limits / open items for coordinator

1. **No art files** — paths + specs only; generation + anti-slop QC pending.
2. **5 new fx keys** need engine implementation (fallbacks listed above);
   hero power likewise needs wiring into the hero-power resolver.
3. **No sim run** — balance is formula-checked only (0.911–1.083); watch
   pull-heavy lane control in `game/sim.mjs` vs Sea freeze/root.
4. **Cultural review not done by Māori consultants** — required before
   commercial release (see Respect section). Traditions vary by iwi;
   this is one recorded telling.
5. Module not imported by `main.js`/`data.js` yet — coordinator merges
   `FACTIONS`/`VOICES`/`ARENAS`/`FUSIONS` and registers models.
