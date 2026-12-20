# Aether Duel — Tibetan Expansion

Module: `game/src/myth-tibetan.js` (UMD, browser + Node, `AD.MYTH_TIBETAN`).
8 faction cards + 2 labelled invented Fusion cards. Coordinator wires it in;
no existing file was modified. Art files do not exist yet — `art`/`cardArt`
paths follow the catalogue convention for the art pass.

## Living-religion care (read first)

Tibetan Buddhism and Yungdrung Bon are **living religions**, not extinct
mythology. Bon is not "primitive Buddhism": Yungdrung Bon has its own canon,
monasteries and founder tradition (Tönpa Shenrab), and Bonpo object to being
described as a Buddhist variant. This expansion therefore:

- **Never** makes the Buddha, Tönpa Shenrab, Padmasambhava, the Dalai Lama or
  any living teacher a playable/killable card.
- Uses **no mantra, no Tibetan script (real or gibberish), no yungdrung
  symbol** (sacred in Bon; also easily misread in a game), no prayer wheel,
  dorje or phurba as loot/weapon, and no *gau* amulet box or its sacred
  contents.
- Prayer-flag cloth is **plain five-colour bands with no inscription** (real
  flags carry sacred texts). Flags are never trampled, discarded or burned.
- **Pehar** is a revered protector, not a demon/villain: dignified form, no
  severed-head necklace, no corpse under the lion, no oracle-possession or
  trance depiction, no ritual scene.
- **Gesar** is a culture hero and religious figure: heroic, no parody, no
  modern political-flag composition. Emanation claims are noted as
  tradition, not asserted as game fact.
- Voice design must **not imitate sacred chanting, mantra recitation or
  oracle speech** — synthetic tones only.
- Khampa rider is a dignified generic individual: no bandit/"wild man"
  stereotype, no caricature. Migoi is folklore, never claimed as a real
  species and never horror-gore.

## Roster & balance

Formula (catalogue standard): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10.
`validateExpansion(existingIds)` returns `[]` (verified in Node against
`data.js` slugs). Mean ratio **0.983**, range **0.942–1.042**.

| Card | Rarity/Type | Cost | ATK/HP | Effect (fx) | Ratio |
|---|---|---|---|---|---|
| Singa Salju | Common Unit | 2 | 2/3 | shield: −1 damage pertama (`shield`) | 1.042 |
| Penunggang Kham | Common Unit | 2 | 2/2 | pindah jalur sekali (`moveOnce`) | 1.000 |
| Khyung | Rare Unit | 4 | 4/3 | terbang + lacak terlemah (`flying`) | 0.956 |
| Lungta, Kuda Angin | Rare **Spell** | 3 | — | unit segaris +1 ATK 1 ronde, tarik 1 (`lungtaBless`*) | 0.942 |
| Migoi | Epic Unit | 5 | 4/6 | +1 ATK saat terluka (`enrage`) | 0.991 |
| Turkuois Penjaga | Epic **Artefact** | 4 | — | unitmu −1 damage diterima (`artTurquoise`*) | 0.944 |
| Raja Gesar dari Ling | Legendary Unit | 8 | 6/7 | serang 2 target (`multi2`) | 0.966 |
| Pehar Gyalpo | Legendary Unit | 7 | 5/6 | bekukan satu jalur (`freezeLane`) | 1.000 |
| Singa Salju Aether | Epic Fusion | 6 | 5/6 | terbang + shield (`shield`) | 0.985 |
| Khyung Badai | Legendary Fusion | 7 | 5/6 | bekukan satu jalur, terbang (`freezeLane`) | 1.000 |

\* New fx keys for engine implementation; until then map `lungtaBless` →
`laneAura` (lose the draw) and `artTurquoise` → `artAegis` (identical
behaviour). All other fx reuse existing engine keys.

Identity: plateau endurance + wind mobility — shield, lane-move, flying,
lane buff/draw, freeze. No poison/lifesteal/revive (deliberately: those
belong to other factions and sit badly with the source traditions).

## Hero power, arena, voice, fusion

- **Hero power — Angin Lungta** (cost 2, colour `#2a9d8f`): unitmu +1 ATK
  1 ronde + sembuhkan kristal terlemah 1; tanpa unit: tarik 1 kartu.
  Benchmarked against Zeus (3 dmg), Poseidon (wave + heal 2), Hades (token):
  comparable swing, never strictly better.
- **Arena — Celah Gunung Berbendera** (`ARENAS.tibetan`, arenas.js palette
  format, same lane/pillar footprint): snow peaks, plain stone pillars with
  snow caps and **plain** five-colour cloth bands, juniper-green braziers.
- **Voice** (`VOICES`, audio.js `{f,t}` shape): faction 130 Hz triangle;
  Gesar 117 Hz epic-singer baritone; Pehar 82 Hz deep dignified protector;
  Khyung 880 Hz brief sky-bird cry; snow lion 196 Hz joyful roar; Migoi
  73 Hz rumble. No chant/mantra/oracle imitation.
- **Fusion** (invented, labelled): Singa Salju Aether = Singa Salju +
  Pegasus (min combined 4); Khyung Badai = Khyung + Griffin Badai (min 6);
  +1 energy, engine fallback as in cards.js. Pehar and Gesar are never
  fusion ingredients — revered figures are not blended into inventions.

## Research sheet (canonical form → 2D + 3D spec)

Full machine-readable sheet: `RESEARCH` + `MODEL_SPECS` in the module.
2D art direction for every card: painterly, subject centred at `artFocus.y`,
snow-peak/plateau backdrop, no text, no script, no sacred symbols, no
thangka copy. 3D: `buildModel(id, THREE)` verified for all 10 cards in Node
with the vendored three.min.js (9–48 meshes, zero BoxGeometry, idle(t) runs).

- **Singa Salju** (gangs seng ge): white lion, turquoise/green curling mane,
  tail and leg tufts, pink-red nose/mouth, playful leap; one of the Four
  Dignities, fearlessness/joy, national emblem. 2D: single lion on snow
  peak, jewel optional. 3D `lion`: white body, 10 turquoise mane curls,
  turquoise tail tuft. Never a pet/mascot; do not copy the flag (pair +
  jewel + sun) composition; base card has **no wings**.
- **Penunggang Kham**: generic Khampa rider — wool chuba with wide sash,
  long black hair with red/black tassel braid, turquoise/coral/silver
  jewellery, decorated saddle, sturdy plateau horse. Belt knife sheathed or
  omitted. 3D `rider`: maroon chuba, red tassel tube, brown horse.
- **Khyung**: Bon sky bird merged with Indian garuda — **horned bird** (not
  humanoid garuda), hooked beak, jewel between horns, great wings, talons;
  serpent prey omitted (no gore). 3D `bird`: horn tubes + turquoise jewel.
- **Lungta** (rlung rta): galloping **wingless** horse bearing flaming
  jewels, centre of prayer flags; good fortune/life-force; Four Dignities
  at flag corners in real flags. 2D/3D `spell/lungta`: white horse, abstract
  flaming jewel, plain five-colour cloth on poles — **no inscription**.
- **Migoi** (mi rgod, "wild man"): bipedal, long arms, reddish-brown to
  dark/grey fur (white yeti is a Western picture-book invention), snowy
  forest slope, large footprints. Variants (Nyalmo/Chuti/Rang Shim Bombo)
  noted, not mixed. 3D `migoi`: lathe fur body, long arm segments.
- **Turkuois Penjaga**: **invented** artefact from turquoise heirloom
  jewellery — polished turquoise in plain silver on a cord, coral/amber
  beads, still life. Not a gau, no sacred contents, no ritual implement.
- **Raja Gesar dari Ling** (Norbu Dradul form): mounted dralha warrior —
  moustache/goatee, gold battle helmet with flags/streamers + victory
  banner, decorated armour, bamboo riding whip raised in right hand, reins
  + upright flag spear in left, sword/bow/quiver at belt, light brown horse
  with blue mane/tail at gallop (Himalayan Art form; white/blue horse and
  seated Dorje Tsegyal king form are variants — do not mix). Epic still
  sung orally today. 3D `rider` + helmet flags + spear + whip.
- **Pehar Gyalpo**: chief gyalpo protector, guardian of Samye, later
  Nechung; Five Kings, Activity aspect is the usual main form — **three
  faces, six arms** (right hook/arrow/sword, left knife/bow/staff),
  round broad-brimmed hat (tipshu), coloured silks, riding a white snow
  lion with green/turquoise mane, abstract flame halo. Colour sources
  conflict (white vs navy-blue Activity form): module uses white, noted,
  never mixed. Other kings ride elephant/lioness/horse/mule — not this
  card. Dorje Drakden (Nechung oracle emanation) is not depicted.
  3D `pehar`: lion + rider + 4 extra arms with stylised implements +
  2 side faces + flame ellipsoid. Gore details omitted by design.
- **Fusions**: invented; wings/lightning are clearly fusion additions.

## Sources

- Gesar iconography (Norbu Dradul / Dorje Tsegyal, helmet, whip, spear,
  horse): Himalayan Art Resources, Jeff J. Watt survey —
  https://www.himalayanart.org/search/set.cfm?setID=6368 and
  https://www.himalayanart.org/items/46001 ;
  Robert Beer thangka description (variant form) —
  https://tibetanart.com/artworks/47-ling-gesar
- Pehar (Five Kings, three faces/six arms, snow lion, Samye→Nechung):
  https://www.tibetanbuddhistencyclopedia.com/en/wiki/Pehar ;
  museum description — https://umma.umich.edu/objects/dorje-legpa-votive-plaque-1985-2-50/
- Snow lion (gangs seng ge, white/turquoise, Four Dignities, emblem):
  https://www.tibetanbuddhistencyclopedia.com/en/wiki/Snow_Lion
- Khyung / garuda merger, horns + jewel:
  https://kangrinboqesacredart.com/blogs/journal/garuda-khyung-tibetan-buddhism-meaning
- Lungta wind horse (rlung rta, flaming jewels, prayer flags, Four
  Dignities corners): Bellezza, "Modelling Good Fortune" —
  (Austrian Academy of Sciences festschrift volume);
  https://www.tibetanbuddhistencyclopedia.com/en/wiki/Longta
- Migoi / yeti folklore (mi rgod, fur colours, variants):
  https://en.wikipedia.org/wiki/Yeti
- Khampa dress (chuba, tassel braid, turquoise/coral):
  https://www.northcountrypublicradio.org/news/npr/5706442/khampa-horsemen-ride-the-winds-of-change
- Bon as living religion (Yungdrung Bon, distinct from Buddhism):
  https://en.wikipedia.org/wiki/Bön

## Limits / not done

- No art generated (2D spec only); no engine wiring, no commit/push.
- `lungtaBless` / `artTurquoise` need engine implementation or the stated
  fallbacks. Hero power and arena need coordinator integration like other
  expansion modules.
- Pehar colour variant conflict and Gesar horse-colour variants are
  documented choices, not settled canon; a Tibetan/Bonpo cultural review is
  recommended before public release, especially for Pehar and the flags.
- Balance is formula-verified only; no sim run for this faction yet.
