# Aether Duel — Korean Mythology Expansion

Module: `game/src/myth-korean.js` (`window.AD.MYTH_KOREAN` / Node
`module.exports`). Coordinator wires it in; no existing file was modified.
Art JPGs are **not** generated (file scope: this doc + the JS module only) —
each card carries a full 2D brief in `RESEARCH[id].art2d` and a living
procedural 3D builder `buildModel(id, THREE)` matching that brief.

## Roster (8 = Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

| Card | Rarity/Type | Cost | ATK/HP | Effect | fx |
|---|---|---|---|---|---|
| Dokkaebi | Common Unit | 2 | 2/3 | Tipu daya: pindah jalur sekali | `moveOnce` (existing) |
| Haechi | Common Unit | 2 | 1/4 | Sisik penjaga: −1 damage pertama | `shield` (existing) |
| Gumiho | Rare Unit | 3 | 2/4 | Manik rubah: hisap, sembuh sebesar damage | `lifesteal` (existing) |
| Sumpah Ungnyeo | Rare Spell | 3 | — | Sembuhkan kristal 3, unit terlemah +2 HP | `spellUngnyeo` (new) |
| Sansin | Epic Unit | 5 | 3/6 | Berkat gunung: sembuh kristal 2, unit segaris +1 HP | `sansinBless` (new) |
| Cheonbuin | Epic Artefact | 4 | — | Unit Korea +1 HP | `artCheonbuin` (new) |
| Dangun Wanggeom | Legendary Unit | 8 | 5/8 | Dirikan negeri: unit segaris +1 ATK, sembuh kristal 2 | `dangunFound` (new) |
| Hwanin | Legendary Unit | 8 | 6/7 | Mandat langit: tarik 2, unit segaris +1 ATK | `hwaninMandate` (new) |

Rarity is deck frequency, not lore rank (a lone Haechi/Dokkaebi is Common;
the founding figures are Legendary). Identity: endurance, judgement and
mandate — heal/buff/lifesteal, no direct-damage race, distinct from
Olympus (burst), Sea (control), Underworld (revive).

New-fx fallbacks until engine hooks land: `spellUngnyeo→healCrystal`,
`sansinBless→tritonBuff`, `artCheonbuin→artTablet`-style +1 HP passive,
`dangunFound→laneAura`, `hwaninMandate→odinRavens` (draw part only).

## Balance (value = atk + hp×0.8 + effectValue; budget = cost×2.1 + 0.6)

Recomputed by importing the module in Node; `validate()` returns `[]`.

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Dokkaebi | 4.80 | 4.80 | 1.000 |
| Haechi | 4.80 | 4.80 | 1.000 |
| Gumiho | 6.60 | 6.90 | 0.957 |
| Sumpah Ungnyeo | 6.60 | 6.90 | 0.957 |
| Sansin | 10.40 | 11.10 | 0.937 |
| Cheonbuin | 8.50 | 9.00 | 0.944 |
| Dangun Wanggeom | 16.00 | 17.40 | 0.920 |
| Hwanin | 16.00 | 17.40 | 0.920 |

All inside 0.90–1.10; commons efficient/fragile, legendaries pay for
game-shaping effects — same curve as the Greek catalogue (mean 0.955;
Korean mean 0.954). No sim run: 8-card faction vs full decks needs the
coordinator's engine sim (`game/sim.mjs`) after integration; watch
Hwanin draw-2 + aura (benchmark Odin, identical stat line) and
Sumpah Ungnyeo heal swing vs Poseidon hero power.

## Hero power, arena, voice, fusion

- **Hero power — Meterai Hwanung (2):** sembuhkan kristal terlemah 2 dan
  unit terlemah +1 ATK; tanpa unit: tarik 1. Benchmarked vs Amaterasu
  hero (heal 3 + buff) / Poseidon (damage + heal): comparable, not better.
- **Arena — Puncak Taebaek & Sindansu** (unlock: menang vs Korea):
  palette in `arenas.js` field shape; great Sindansu tree behind far
  crystals, dancheong abstract-band pillar capitals (no readable
  characters), stone altar, layered fog ridges, stone haechi on rim,
  blue dokkaebibul wisps. Pillars on rim following lanes, plinths sunk
  into floor, never in a lane or before a crystal.
- **Voice:** `VOICES` in audio.js `{f,t}` shape + timbre — Hwanin 82 Hz
  sine sky-bass, Dangun 110 triangle, Sansin 98, Gumiho 294 sine alto,
  Dokkaebi 147 square, Haechi 87 sawtooth + bell, faction 165.
- **Fusion recipes** (into existing pool, no new card): Haechi + Cerberus
  → Hydra Api; Dokkaebi + Oni → Titan Aether (distinct in lore, merged
  only as labelled game fusion); Gumiho + Kitsune → Naga Aether.

## Research — canonical forms (summary; full sheet in `RESEARCH`)

- **Hwanin / Hwanung / Dangun:** earliest record *Samguk Yusa* (Iryeon,
  1280s, citing lost *Gogi*). Hwanin, lord of heaven (text note: Buddhist
  Śakra/Jeseok), lets son Hwanung descend Mt Taebaek with 3,000 followers
  and three heavenly seals (*cheonbuin*), beneath the Sindansu altar tree,
  founding Sinsi. Bear + tiger pray to become human; given mugwort + 20
  garlic, 100-day sunlight taboo; bear endures 21 days ("three sevens")
  → Ungnyeo; tiger fails. Ungnyeo + Hwanung → Dangun Wanggeom, founder of
  Gojoseon. 2333 BCE is a later calculation, not the earliest text.
  No canonical portrait of Hwanin/Dangun exists — dignified elder/young
  king forms are labelled artistic invention; no Joseon crown, no flag.
- **Haechi (Haetae):** Korean form of xiezhi; Joseon palace/inspectorate
  (Saheonbu) justice beast. Lion-like muscular body, sharp scales, curly
  mane, **one** forehead horn, neck bell, dragon tail; discerns
  right/wrong, rams the guilty, wards fire/disaster. Not the cute Seoul
  mascot, not the Chinese goat form.
- **Dokkaebi:** folk trickster born from worn household objects (broom,
  poker, pestle, sieve), **not** a dead person's ghost (*gwisin*).
  Tall bearded human-like figure, *paeraengi* hat, smooth wooden
  *bangmangi* club that summons goods, *gamtu* invisibility hat, blue
  *dokkaebibul* flame, ssireum wrestling challenges, rewards kind /
  punishes greedy. **No horns**: the horned tiger-skin ogre is a disputed
  import via Japanese oni imagery in colonial-era textbooks — explicitly
  rejected in art + 3D.
- **Gumiho:** nine-tailed fox; nine tails from *Shanhaijing* (Cheonggu),
  Korean-specific *yeou guseul* fox bead held in the mouth and passed to
  drain energy (bead + fox-sister tales). Early Korean texts say
  old/white fox without counting tails. Base form = white fox, exactly
  nine tails, bead glowing in mouth; modest, no sexualised pin-up, no gore.
- **Sansin:** mountain god of a specific mountain, shrines at temples;
  white-bearded elder with tiger companion/messenger, pine + peaks.
  Living reverence — dignified, no ritual scene copied.
- **Cheonbuin:** the three seals' physical form is not described in the
  text; three jade/bronze/ivory seals are labelled invention, abstract
  grooves only, **no fake readable hanja/hangul**.
- **Sumpah Ungnyeo (spell):** cave + mugwort + garlic + dawn shaft,
  bear rising, tiger tracks leaving. Endurance, not mockery.

## 2D + 3D spec

2D: flat painterly card panel per `art2d` brief (one subject/story moment,
correct anatomy/limb counts — nine tails, one horn, two dokkaebi legs —
one light source, restrained glow/saturation, painterly texture, text
typeset by UI never baked, QC at full + hand size, `artFocus.y` supplied).
3D: `buildModel` procedural ellipsoid/lathe/tube/segment forms (no boxes),
base y=0, faces +Z, rarity scale 0.82/0.98/1.20/1.48, living idle
(breathing bob, blue-flame orbit, bell swing, bead pulse, nine-tail sway,
seal levitation, tiger head-turn, cloud float), aura ring, spell =
cave/dawn/mugwort/garlic manifestation, artefact = three floating seals.
Emerged form matches the 2D brief's creature, colours and props.
Legendaries use cinematic arrival via `emergenceFor()`.

## Sources

- Dangun/Hwanin/Hwanung/Ungnyeo: https://arcana.asbn.jp/en/korea/dangun ;
  https://en.wikipedia.org/wiki/Creation_myth_of_Joseon ;
  https://koreaculturenow.com/dangun-myth/
- Haechi: https://www.mcst.go.kr/english/policy/kocis/newsView.jsp?pSeq=85
  (Ministry of Culture, Sports and Tourism) ;
  https://en.wikipedia.org/wiki/Xiezhi
- Dokkaebi: https://arcana.asbn.jp/en/korea/dokkaebi ;
  https://en.wikipedia.org/wiki/Dokkaebi ;
  https://www.koreanhistoryuncovered.com/2026/12/korean-dokkaebi-explained-real-folklore-vs-japanese-oni-western-goblins.html
- Gumiho: https://arcana.asbn.jp/en/korea/gumiho ;
  https://cv.cm/en/folklore/gumiho/
- Sansin / imugi / yong context: https://godsandmonsters.info/welcome-to-gods-and-monsters/korean-mythology/ ;
  https://en.wikipedia.org/wiki/Korean_dragon

## Limits / coordinator notes

1. No art JPGs (scope = 2 files); generate from `art2d` briefs, QC per
   anti-AI-slop rules, filenames `assets/art/<slug>.jpg` +
   `assets/cards/<slug>.jpg`.
2. Five new `fx` keys need engine implementation (fallbacks above).
3. 3D builder smoke-tested under Node with a THREE stub (all 8 build +
   idle); not rendered in-browser here — visual QC still required.
4. Balance is formula-verified only; run engine sim after integration.
5. Imugi/yong and Cheonjiwang deliberately omitted (roster = 8; Hwanin
   line chosen per task) — candidates for a second Korean wave.
