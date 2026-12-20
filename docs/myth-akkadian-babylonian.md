# Aether Duel — Akkadian / Babylonian mythology expansion

Module: `game/src/myth-akkadian-babylonian.js` (plain script,
`window.AD.MYTH_AKKADIAN_BABYLONIAN` / `module.exports`). This document
and that module are the only files in this expansion; nothing else was
modified, no art was generated, and nothing was committed or pushed.
Art paths on the cards (`assets/art/<slug>.jpg`,
`assets/cards/<slug>.jpg`) are reserved names for the coordinator's
art pass, following `ART_SPECS` in the module.

## Roster (8 = Common 2 / Rare 2 / Epic 2 / Legendary 2)

6 Units + 1 Spell + 1 Artefact. Rarity is deck frequency, not lore
rank: Shamash sits at Rare so Ishtar can be Epic and the two
Legendary slots stay with the Enūma Eliš pair, Marduk and Tiamat.
Id `ishtar-babylon` deliberately avoids colliding with the
Mesopotamian set's `ishtar` card in
`game/src/myth-celtic-meso-slavic-poly.js`.

| Card | Rarity | Type | Cost | ATK/HP | Effect |
|---|---|---|---|---|---|
| Mushussu — Naga Penjaga Marduk | Common | Unit | 2 | 2/3 | Perisai sisik: -1 damage pertama (`shield`) |
| Apkallu — Bijak Berjubah Ikan | Common | Unit | 2 | 1/4 | Sembuhkan kristal 1 (`healCrystal`) |
| Shamash — Hakim Matahari | Rare | Unit | 4 | 4/4 | Sinar keadilan: 2 damage ke unit musuh terkuat segaris (`shamashJudgement`, new) |
| Tujuh Angin — Angin Perang Marduk | Rare | Spell | 3 | — | 2 damage satu jalur dan dorong unit musuh ke jalur sebelah (`spellSevenWinds`, new) |
| Ishtar — Bintang Fajar Babilonia | Epic | Unit | 6 | 5/6 | Panah bintang: 2 damage satu jalur, unitmu segaris +1 ATK (`ishtarStar`, new) |
| Gerbang Ishtar — Bata Biru Lapis Lazuli | Epic | Artefact | 4 | — | Unit Akkadia-Babilonia +1 HP dan -1 damage pertama (`artIshtarGate`, new) |
| Marduk — Raja Para Dewa Babilonia | Legendary | Unit | 8 | 6/7 | Jaring dan angin: kunci satu jalur musuh 1 ronde, 2 damage segaris (`mardukNet`, new) |
| Tiamat — Laut Purba, Ibu Para Dewa | Legendary | Unit | 8 | 5/9 | Gelombang purba: tarik musuh ke jalurnya, 2 damage segaris (`tiamatSea`, new) |

New `fx` keys need engine implementation; until then the coordinator
can map them to the nearest existing behaviour: `shamashJudgement` →
single-target damage, `spellSevenWinds` → `spellWave`,
`ishtarStar` → `zeusLane` at 2 damage, `artIshtarGate` → `artHelm`
family passive, `mardukNet` → `freezeLane`, `tiamatSea` → `pull`.

## Balance

Formula as in `docs/catalogue-balance.md`:
`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`,
target ratio 0.90–1.10. Recomputed from the module in Node
(`validate()` returns `[]`, including against existing ids
`ishtar/pegasus/kraken/griffin-badai/naga-aether`):

| Card | eff | value | budget | ratio |
|---|---|---|---|---|
| Mushussu | 0.6 | 5.00 | 4.80 | 1.042 |
| Apkallu | 0.6 | 4.80 | 4.80 | 1.000 |
| Shamash | 1.8 | 9.00 | 9.00 | 1.000 |
| Tujuh Angin | 7.0 | 7.00 | 6.90 | 1.014 |
| Ishtar | 2.6 | 12.40 | 13.20 | 0.939 |
| Gerbang Ishtar | 8.5 | 8.50 | 9.00 | 0.944 |
| Marduk | 4.6 | 16.20 | 17.40 | 0.931 |
| Tiamat | 4.0 | 16.20 | 17.40 | 0.931 |

All 8 in band; mean **0.975**, min 0.931, max 1.042. Shape matches
the base catalogue: commons at the top of the band, legendaries
paying for game-ending effects, spell/artefact `effectValue` in line
with Petir Olympus (7.0 at cost 3) and Aegis/Trisula/Helm (8.5 at
cost 4). No simulation was run for this 8-card set; the formula is
the same directional check used for the other myth modules, and the
real engine sim remains the coordinator's call.

## Hero power, arena, voice, fusion

- **Hero power** (cost 2): *Jaring Anu* — 1 damage to one enemy unit
  and that unit gets -1 ATK for 1 round; with no enemy unit, draw 1.
  Benchmarked against the other myth hero powers (draw + small swing,
  no strictly-better effect). The net is Anu's gift to Marduk in
  Enūma Eliš Tablet IV.
- **Arena**: *Gerbang Ishtar Babilonia* (`gerbang-babilonia`, unlock:
  beat the Akkadian-Babylonian faction). Palette fields match
  `arenas.js` exactly; lapis-blue glazed brick, gold rosettes,
  Processional Way lion reliefs, seven-stage Etemenanki silhouette
  behind the gate, date palms and Euphrates reeds at the floor edge.
  Pillars follow the existing rim/plinth seating rules — never in a
  lane or in front of a crystal.
- **Voices** (`audio.js` `{f, t}` shape + character note): Marduk
  98 Hz triangle (kingly baritone), Tiamat 73 Hz sine (vast
  sea-mother contralto, grieving, not a monster growl),
  Ishtar 233 Hz triangle, Shamash 147 Hz triangle, Mushussu 87 Hz
  sawtooth, Apkallu 123 Hz sine, faction fallback 131 Hz triangle.
- **Fusion recipes** (into the existing fusion pool, no new fusion
  card; invented combinations, labelled as such):
  Griffin Badai = Mushussu + Pegasus (min combined cost 5);
  Naga Aether = Tiamat + Kraken (min combined cost 10). Both +1
  energy, as in `cards.js` FUSIONS.

## Canonical forms (research before art/model)

`RESEARCH`, `ART_SPECS` (2D) and `MODEL_SPECS` + `buildModel()` (3D)
in the module are one sheet per card: same creature, symbols,
colours and weapons in the painted panel and the procedural model.
No `BoxGeometry`; lathe robes/waves/towers, ellipsoid bodies, tube
necks/tails/winds, cone rays. `buildModel` follows the `models.js`
contract (Group, base y=0, faces +Z, `userData.idle(t)`, `parts`,
`meta`) and was smoke-tested for all 8 cards against a THREE stub
(mesh counts 20–159; the gate is heaviest because of its rosette
stars and two processional lions).

- **Marduk** — patron/chief god of Babylon, king of the gods in
  Enūma Eliš, worshipped at Esagila, linked with Jupiter; symbols
  are the spade (marru) and the mušḫuššu, shown beside his cult
  statue. In Tablet IV he arms with bow, mace, net, lightning and
  seven winds. Model/art: mature bearded god, horned crown, spade
  raised, bow at side, smaller mušḫuššu attendant at his feet (not
  ridden). Pictures of Marduk himself are rare, so the emblems carry
  the identity.
- **Tiamat** — primordial salt sea and mother of the gods; her name
  is the Akkadian word for sea. Enūma Eliš gives her a mouth, eyes,
  breasts/udder and a tail but never assembles a whole body, and
  **no ancient image is securely identified as her**; the familiar
  dragon is a later invention (a late Palmyra relief shows a woman
  with snake legs). So she is a dignified sea-mother woman rising
  from a vast wave body with a long tail — no dragon head, wings,
  horns, nudity focus or dismemberment.
- **Ishtar** — Akkadian/Babylonian form of Inanna, love and war,
  Venus. Akkadian seals (c. 2350–2150 BCE) show her with horned
  helmet, weapons rising behind her shoulders, sickle axe in hand,
  foot on a leashed lion, eight-pointed Venus star above. That seal
  type is the spec; the nude love form and the disputed Burney
  relief (owls, talons) are deliberately not used.
- **Shamash** — Akkadian sun god (Sumerian Utu), god of justice,
  Ebabbar temples at Sippar and Larsa. His certain identifiers are
  rays emanating from his shoulders and the large saw (šaššaru);
  the seated rod-and-ring form (Hammurabi stele, Sun God Tablet) is
  the later variant. Spec: bearded god stepping between dawn peaks,
  shoulder rays, saw in hand.
- **Mushussu** — mušḫuššu, Marduk's sacred animal on the Ishtar
  Gate: scaly serpent body, horned snake head with forked tongue
  and crest, lion forelegs, eagle talons on the hind legs, long
  tail. **No wings** (the winged form belongs to the Bašmu
  constellation, not the gate dragon).
- **Apkallu** — one of the seven pre-Flood sages serving Ea in the
  Apsu. Three iconographic types exist (winged human, fish-cloak,
  bird-headed); the fish-cloak type is the Babylonian form matching
  Berossus' Oannes, so it is the one used: bearded man, fish head
  above his own, fish body down his back to a tail at the ankles,
  bucket (banduddû) and cone purifier (mullilu) in hand. No single
  image certainly shows the sages; that uncertainty is stated, not
  hidden.
- **Tujuh Angin (spell)** — the seven winds Marduk creates in
  Tablet IV after stationing the four cardinal winds around his
  net. Spec: exactly seven countable wind streams converging into a
  glowing net over storm sea; no people, no dragon.
- **Gerbang Ishtar (artefact)** — Nebuchadnezzar II's gate
  (c. 569/575 BCE), eighth gate of Babylon on the Processional Way:
  lapis-blue glazed brick, alternating mušḫuššu (Marduk) and
  aurochs bull (Adad) relief rows, rosette borders, striding lions
  (Ishtar) along the Way. Abstract wedge marks only — no readable
  or fake cuneiform inscription.

Arena research: Esagila was Marduk's great temple; beside it stood
Etemenanki, the seven-stage ziggurat (~91 m square base, blue-glazed
summit shrine); the Processional Way ran from Esagila through the
Ishtar Gate to the Akitu house, its walls lined with enamelled
lions. The arena compresses that route into one backdrop.

Reserve figure researched but not rostered (8 slots were full):
**Nergal/Erra** — war, plague and underworld god of Kutha, lion-headed
mace and scimitar on cylinder seals, co-ruler of the underworld with
Ereshkigal. First candidate if this set ever expands to 10.

## Sources

- Marduk (symbols, Enūma Eliš, Esagila): https://en.wikipedia.org/wiki/Marduk
- Enūma Eliš summary (Tablet IV arming, seven winds, net): https://www.biblicaltraining.org/library/enuma-elish
- Tiamat (sea, mother, anthropomorphic/theriomorphic features): https://en.wikipedia.org/wiki/Tiamat
- Tiamat is not depicted as a dragon; no secure image: https://unseenlegions.com/near-east/tiamat/
- Ishtar seal iconography (Morgan Library): https://www.themorgan.org/exhibitions/online/she-who-wrote/cylinder-seal-ninishkun-ishtar
- Ishtar overview (star, lion, Venus, Burney dispute): https://www.worldhistory.org/ishtar/
- Shamash/Utu (rays, saw, rod-and-ring, Ebabbar): https://en.wikipedia.org/wiki/Utu
- Mušḫuššu anatomy and Ishtar Gate: https://en.wikipedia.org/wiki/Mu%C5%A1%E1%B8%ABu%C5%A1%C5%A1u
- Apkallu typology (Iconography of Deities and Demons, Univ. of Zurich): https://www.religionswissenschaft.uzh.ch/idd/prepublications/e_idd_apkallu.pdf
- Ishtar Gate (glazed brick, relief animals, rosettes): https://en.wikipedia.org/wiki/Ishtar_Gate
- Babylon: Esagila, Etemenanki, Processional Way (Britannica): https://www.britannica.com/place/Babylon-ancient-city-Mesopotamia-Asia/The-ancient-city
- Nergal (reserve figure, Oracc): https://oracc.museum.upenn.edu/amgg/Listofdeities/Nergal/

## Limits / coordinator notes

1. **No art yet.** Only the two files above exist for this set; the
   8 raw panels and framed cards still need generating from
   `ART_SPECS`, with `artFocus` applied as `object-position` when
   cropping (same framing fix as the base catalogue). Text must be
   UI-typeset, never baked into the painting.
2. **New `fx` keys** (listed above) need engine work or the stated
   fallbacks; hero power and artefact passive likewise.
3. **3D is spec + procedural builder, not rendered/QA'd in the real
   scene.** It was smoke-tested headlessly with a THREE stub only;
   proportions, the gate's mesh count and Tiamat's wave body need a
   visual pass in the gallery before shipping.
4. **Overlap with the Mesopotamian set** is intentional but bounded:
   that set already fields Ishtar/Gilgamesh/Enkidu/Pazuzu/Tablet
   Takdir. This set is the Akkadian/Babylonian theological core
   (Marduk–Tiamat–Ishtar–Shamash) with a non-colliding Ishtar id;
   if the coordinator merges both, deck-building should treat them
   as distinct factions or retire one Ishtar.
5. **Historical honesty**: Tiamat's form and the apkallu
   identification are scholarly reconstructions, and Marduk's own
   portrait is rare — the specs say so on the cards' research sheet
   rather than presenting invention as canon. Fusion recipes are
   invented game combinations, labelled as such.
6. Balance is formula-checked only (see above); no engine sim, no
   playtest. Watch Tiamat's 5/9 body and the artefact's faction-wide
   shield in the real sim — those are the two least certain values.
