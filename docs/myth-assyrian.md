# Aether Duel — Assyrian Expansion

Module: `game/src/myth-assyrian.js` (UMD, browser + Node, same schema as
`cards.js`; coordinator wires it in — `data.js`/`cards.js` untouched).
Scope: Neo-Assyrian specifically (Nineveh / Nimrud-Kalhu /
Dur-Sharrukin-Khorsabad), deliberately distinct from the generic
Mesopotamian set already in `myth-celtic-meso-slavic-poly.js`: full
gate-colossus Lamassu (not Lamassu Muda), Ishtar **of Nineveh** (a
distinct Neo-Assyrian aspect, not generic Ishtar), Ashur in the winged
disc, and a historical queen's mural crown as artefact.

## Roster (8 faction + 2 fusion)

| Card | Rarity | Type | Cost | ATK/HP | Eff | Value | Budget | Ratio |
|---|---|---|---|---|---|---|---|---|
| Prajurit Perisai Asyur | Common | Unit | 2 | 2/3 | 0.6 | 5.00 | 4.80 | 1.042 |
| Pemanah Nineveh | Common | Unit | 2 | 3/2 | 0.4 | 5.00 | 4.80 | 1.042 |
| Apkallu Elang | Rare | Unit | 3 | 2/4 | 1.4 | 6.60 | 6.90 | 0.957 |
| Pohon Suci Nimrud | Rare | Spell | 3 | 0/0 | 7.0 | 7.00 | 6.90 | 1.014 |
| Lamassu Gerbang | Epic | Unit | 6 | 4/8 | 1.8 | 12.20 | 13.20 | 0.924 |
| Mahkota Tembok Libbali | Epic | Artefact | 4 | 0/0 | 8.5 | 8.50 | 9.00 | 0.944 |
| Ishtar dari Nineveh | Legendary | Unit | 7 | 5/6 | 4.7 | 14.50 | 15.30 | 0.948 |
| Ashur | Legendary | Unit | 8 | 6/7 | 5.2 | 16.80 | 17.40 | 0.966 |
| Cakram Sayap Aether (fusion) | Epic | Fusion | 6 | 5/6 | 2.4 | 12.20 | 13.20 | 0.924 |
| Singa Bintang Nineveh (fusion) | Legendary | Fusion | 7 | 5/7 | 4.0 | 14.60 | 15.30 | 0.954 |

Balance: `value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`.
Recomputed by importing the module in Node: `validateExpansion()` returns
`[]`; ratio min 0.924, max 1.042, mean 0.971 — all inside 0.90–1.10.
Commons sit at the efficient top of the band (fragile), legendaries pay
for lane/multi-target effects, spell carries the tempo premium, fusions
sit low because they also consume 2 board units + 1 energy. All `fx`
keys already exist in the engine (`shield`, `firstStrike`, `sirenAura`,
`spellFog`, `artAegis`, `zeusLane`, `multi2`, `griffin`) — no new engine
behaviour required. Faction identity: disciplined wall + protected
archers + purification debuffs, finishing with lane/multi-target gods;
it does not out-damage Olympus (no 3-damage single-target spell) and has
no revive (Underworld) or freeze/root (Sea).

- **Hero power** — Panah Cakram Ashur (2 energy): 1 damage to all enemy
  units in one lane; if that lane is empty, draw 1. Benchmarked against
  Zeus (3 to one unit): weaker per target, never strictly better.
- **Arena** — Gerbang Nineveh: glazed turquoise/lapis brick gate-towers
  with crenellated mural-crown capitals on lamassu-relief plinths,
  sacred-tree braziers, winged-disc lintel between the rear pair only.
  Same rim coordinates/plinth rules as `arenas.js`; lanes/crystals and
  lane colours unchanged; abstract relief only, no readable cuneiform.
- **Voice** — `VOICES` in audio.js format `{f, t, character}`: faction
  bronze-resonant measured; Ashur deep distant baritone; Ishtar of
  Nineveh bright commanding alto; Lamassu stone-deep rumble; Apkallu
  raptor edge under a calm sage voice.
- **Fusion** — Cakram Sayap Aether = Apkallu Elang + Pegasus;
  Singa Bintang Nineveh = Ishtar dari Nineveh + Phoenix. Both labelled
  invented cross-mythology combinations; `minCombinedCost` fallback as
  in `cards.js`.

## Research — canonical forms (researched before art/model)

Per-card `RESEARCH` / `ART_SPECS` (2D) / `MODEL_SPECS` + `buildModel()`
(3D) in the module follow this sheet. 2D: flat painted panel, one clear
subject, correct anatomy/hands/weapons, one light source, restrained
glow, text typeset by UI never baked in, inspected at full + hand size.
3D: emerged form matches the art (same creature, pose language, colours,
weapon/armour), alive idle (breath, wing beat, head turn, hover for
Ashur, stone-slow breath for Lamassu), rarity scales size/drama only,
spell/artefact manifest as 3D object, no `BoxGeometry` (verified: no
call in file; all 10 `buildModel()` smoke-tested in Node with a THREE
stub, 22–60 meshes each, Lamassu `legCount = 5`).

- **Ashur** — head of the Assyrian pantheon, god of the city Assur become
  imperial god. Canonical Neo-Assyrian image is **not** a free-standing
  body: a bearded archer emerging from a winged disc, hovering above the
  king (Northwest Palace, Nimrud, 9th c. BCE), bow drawn (blessing-hand
  variant exists); his emblem travelled with the army. Model/art: torso
  only inside the disc, wings spread, tail feathers below, sacred tree +
  tiny king below for scale. **Limit: identification is debated** — the
  winged disc is also read as Shamash the sun god; the British Museum's
  Kurkh Stela entry gives both readings. The game follows the common
  Assyrian reading and this doc flags the debate; do not present it as
  settled. The emblem is also on the modern Assyrian flag — use the
  ancient motif respectfully, do not copy the flag.
- **Lamassu Gerbang** — gate colossus (lamassu/šēdu/aladlammû) in pairs
  at palace/city gates (Nimrud, Khorsabad, Nineveh), gypsum alabaster,
  4 m+, up to ~30 t. Bearded **human** head with horned tiara, **bull**
  body (lion variant exists), two feathered wings, and **five legs** by
  convention — standing from the front, striding from the side.
  Esarhaddon: figures "whose appearance repels evil… guardians of the
  path of the king." Art uses an oblique gate view so all five legs
  read; model builds exactly five. Distinct from the existing
  common Lamassu Muda (young/small game reading) by scale, stone
  material, five legs and gate setting. **Limit:** living Assyrian
  heritage and heritage destroyed at Nineveh/Nimrud in 2015 — dignified
  guardian, never a monster; inscription band abstract wedges only,
  never fake readable cuneiform. Sumerian Lamma (goddess) is different
  iconography; do not merge.
- **Ishtar dari Nineveh** — in the Neo-Assyrian period Ishtar of Nineveh
  and Ishtar of Arbela were treated as **two distinct goddesses** in
  Ashurbanipal's inscriptions/treaties, both bound to the king; in
  Assyrian theology she is wife of Ashur. Warrior aspect: flounced robe,
  weapons rising from the shoulders (seal tradition), bow in hand, one
  foot on her lion; astral aspect: eight-pointed star (Venus), with the
  rosette rising as her symbol in the Neo-Assyrian period; colours
  carnelian red and lapis blue. **Limits:** dignified full robe, never
  sexualised (the naked terracotta form is not used); exactly eight star
  points; distinct from the generic Mesopotamian Ishtar card by the
  Nineveh lion + rosette + flounced robe + shoulder weapons.
- **Apkallu Elang** — eagle-headed winged protective figure of palace
  reliefs: raptor head, human torso in fringed robe, bucket (*banduddû*)
  in the left hand, cone/purifier (*mullilu*) raised in the right.
  Identification with the seven pre-Flood sages is suggested by buried
  figurines/ritual texts, **not certain** for any single relief; the
  cone's exact nature (pine cone vs date-palm spathe) is debated.
  Human-headed and fish-cloaked apkallu are separate types — do not
  merge them into one figure.
- **Pohon Suci Nimrud** (spell) — stylised palmette "sacred tree" of
  Ashurnasirpal II's Northwest Palace (883–859 BCE), flanked by winged
  genii with bucket+cone, winged disc above; placed at corners/doorways
  as protection. It is no real plant; the Met reads it as fertility,
  abundance and prosperity of Assyria. Meaning (purification vs
  pollination) is debated — presented as symbol, not doctrine.
- **Mahkota Tembok Libbali** (artefact) — mural crown (city-wall crown
  with towers) of Libbali-sharrat, queen of Ashurbanipal (r. 669–631
  BCE), from the Garden Party relief and her Assur stele; it marks the
  principal queen and the inviolability of the empire. She is a
  **historical queen, not a goddess**; no physical mural crown has been
  excavated, so the form is known from relief/stele only. Artefact is a
  still life (crown on cushion, garden vine behind) — no wearer portrait.
- **Prajurit Perisai / Pemanah Nineveh** (commons) — Neo-Assyrian
  infantry from palace reliefs: pointed bronze/iron helmet
  (characteristic Assyrian form), scale armour, large shield rounded at
  top/straight at bottom, spear and dagger; archers fire from behind a
  shield-bearer (Lachish reliefs, Sennacherib, c. 700–692 BCE), quiver
  on a cross-belt. **Limits:** generic soldiers only — no captive,
  siege-victim or torture imagery, no glorification of conquest; no
  Greek hoplite crest or Roman shield shapes.
- **Fusions** are invented and labelled as such in name, epithet,
  flavour and research sheet.

## Sources

- British Museum, Kurkh Stela (winged disc = Ashur, or as some hold,
  Shamash; star of Ishtar): https://www.britishmuseum.org/collection/object/W_1863-0619-2?selectedImageId=29451001
- Oracc / Univ. of Pennsylvania, Inana/Ištar (Nineveh & Arbela as
  distinct goddesses, warrior form, lion, eight-pointed star, colours):
  https://oracc.museum.upenn.edu/amgg/Listofdeities/InanaIshtar/index.html
- Oracc, Nergal (considered, not rostered — southern cult centre Kutha,
  kept out to stay Assyrian-specific):
  https://oracc.museum.upenn.edu/amgg/Listofdeities/Nergal/
- Metropolitan Museum, relief panel, Northwest Palace Nimrud (winged
  figure, bucket+cone, horned cap, rosette/Ishtar, sacred tree meaning,
  apkallu suggestion): https://www.metmuseum.org/art/collection/search/322491
- World History Encyclopedia, Lamassu from Ashurnasirpal II palace
  (five legs, gate guardian): https://www.worldhistory.org/image/2295/lamassu-from-ashurnasirpal-ii-palace/
- World History Encyclopedia, Assyrian archers, Lachish reliefs
  (archer + shield-bearer pairing): https://www.worldhistory.org/image/3036/assyrian-archers/
- Toledo Museum, Southwest Palace relief (pointed helmets, spears,
  shields, daggers, Nineveh): https://emuseum.toledomuseum.org/objects/56364/southwest-palace-relief-with-warriors-marching-through-strea
- Oracc Munich, scholars/apkallu (three forms: fish-cloaked,
  eagle-headed, winged human with horned crown):
  http://oracc.ub.uni-muenchen.de/saao/saa10/ScholarsasGuardians/index.html
- Queens of the Neo-Assyrian Empire (Libbali-sharrat, mural crown,
  Garden Party relief): https://en.wikipedia.org/wiki/Queens_of_the_Neo-Assyrian_Empire
- Lamassu overview (pairs at gates, five legs, bull/lion variants):
  https://en.wikipedia.org/w/index.php?title=Lamassu&printable=yes

## Limits / coordinator notes

- No art files generated (spec only): `art`/`cardArt` paths follow the
  catalogue convention and will 404 until panels are painted and QC'd
  per `ART_SPECS`; apply `artFocus` as object-position when cropping.
- Duplicate-identity risk to resolve at integration: Lamassu Gerbang vs
  Mesopotamian Lamassu Muda, Ishtar dari Nineveh vs Mesopotamian Ishtar,
  Ashur disc vs any Shamash reading. Names/epithets already disambiguate
  in UI; do not merge the cards.
- Ashur disc identification and sacred-tree/apkallu meanings are
  scholarly debates (above) — flavour text avoids claiming them settled.
- Not simulated in the real engine; balance is formula-only, same
  caveat as `docs/catalogue-balance.md`. Watch Lamassu (4/8 wall) and
  the hero power's lane-wide ping in `game/sim.mjs` before tuning.
- No commit/push made; only this doc and `game/src/myth-assyrian.js`
  were created.
