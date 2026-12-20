# Aether Duel — Celtic / Mesopotamian / Slavic / Polynesian expansion

Module: `game/src/myth-celtic-meso-slavic-poly.js` (coordinator wires it in;
no existing file was modified). Art: `game/assets/art/<slug>.jpg` (440×611
painted panel, no baked text) + `game/assets/cards/<slug>.jpg` (420×600
framed, UI-typeset in the existing compose_cards format). Contact sheets:
`screenshots/myth-cmsp-{celtic,mesopotamian,slavic,polynesian,all,art}.jpg`.

## Counts

- 32 faction cards: 8 per mythology — Common 2, Rare 2, Epic 2,
  Legendary 2 in every set (not everything legendary).
- Spell/Artefact in every set: Celtic Kabut Avalon (Spell) + Kuali Dagda
  (Artefact); Mesopotamian Banjir Utnapishtim (Spell) + Tablet Takdir
  (Artefact); Slavic Badai Musim Dingin (Spell) + Bulu Burung Api
  (Artefact); Polynesian Mere Pounamu (Artefact) + Letusan Vulkanik (Spell).
- 8 Fusion cards, 2 per mythology, each recipe = 1 home-mythology card +
  1 existing Greek card (cross-mythology by construction), +1 energy,
  combined-cost fallback like cards.js.
- Total new cards/art/framed: 40. Hero power, voice profiles and arena
  theme spec per faction are in the module (`HERO_POWERS`, `VOICES`,
  `ARENAS` in arenas.js palette format, pillars integrated on the same
  rim coordinates/footprint rules; only capital/motif/material change).

## Balance

`value = atk + hp*0.8 + effectValue`, `budget = cost*2.1 + 0.6`.
All 40 ratios inside 0.90–1.10: min 0.911 (Banjir Utnapishtim),
max 1.063 (Lamassu Muda). Retuned 2026-12-21 against power creep
(`docs/mythology-balance-plan.md` §9): set mean ratio 0.993 → **0.958**
(non-fusion 0.994 → **0.964**, Greek baseline 0.961; faction means
Celtic 0.959 / Mesopotamian 0.964 / Slavic 0.967 / Polynesian 0.964;
rarity means Common 1.028 / Rare 0.947 / Epic 0.937 / Legendary 0.940;
fusions 0.990 → **0.938**, every fusion inside 0.90–0.95). Levers:
legendaries −1 HP, fusions −1 HP or −0.5 effectValue, epic/rare effect
trims; commons untouched (already below the Greek common mean 1.043). `validateExpansion(existingIds)` returns []
(counts, rarity split, keywords, research/model presence, collisions).
Hero powers cost 2, benchmarked against Zeus/Poseidon/Hades in data.js —
comparable swing, none strictly better. New fx keys needing engine wiring:
`artCauldron`, `artTablet`, `artFirebird`, `artMere`, `drawOnPlay`
(all other fx reuse existing engine keys).

## Research rule (Gun) — method and sources

Every figure was researched for canonical form before finalising art and
3D model. The full per-character sheet (form, head/body/limbs, clothing,
weapons, symbols, colours, variants, respectful limits, must-not-change)
lives in `RESEARCH` in the module and is summarised in the table below.
Art panels and `buildModel()` follow that sheet; mismatches found in QA
were regenerated (see QA log).

Key sources consulted (2026-12-21):
- Gundestrup Cauldron / Cernunnos (antlered human, cross-legged, torc,
  ram-horned serpent, stag): https://en.wikipedia.org/wiki/Gundestrup_Cauldron
- Celtic deities, Dagda cauldron, Morrigan crow, kelpie/banshee:
  https://www.worldhistory.org/audioplayer/en/2-1715/ and
  https://thepopularlist.com/celtic-gods/
- Cú Chulainn appearance, Gáe Bolg, ríastrad:
  https://www.thecollector.com/celtic-heroes-cu-culainn/ and
  https://talesofmythandmagic.co.uk/cu-chulainn/
- Mesopotamian figures (lamassu, scorpion-men, Tablet of Destinies,
  Ishtar star/lion, flood): https://mythic-dream.com/codex/pantheon/mesopotamian
- Pazuzu amulet form (four wings, human torso, lion forepaws, vulture
  feet, snake tail), British Museum:
  https://www.britishmuseum.org/collection/object/W_1899-0418-5?selectedImageId=1613595360
  and head form https://www.britishmuseum.org/collection/image/985879001
- Slavic figures (Perun silver head/golden moustache + axe/oak, Veles
  serpent, Baba Yaga mortar + chicken-leg hut, leshy/domovoi/rusalka,
  firebird feather): https://mythic-dream.com/codex/pantheon/slavic and
  https://www.lalalibrary.art/texts/references/slavic-mythology.html
  (Perun–Veles battle is a scholarly reconstruction; labelled as such.)
- Tangaroa, Māui jawbone hook / Te Ika-a-Māui, taniwha, mere pounamu
  (Te Ara, NZ government encyclopedia):
  https://teara.govt.nz/en/te-hi-ika-maori-fishing/page-1 ,
  https://teara.govt.nz/en/whenua-how-the-land-was-shaped/page-2 ,
  https://teara.govt.nz/en/artwork/10896/tamure-and-kaiwhare
- Pele (Kīlauea/Halemaʻumaʻu, red dress/long black hair variants, living
  reverence, no single authorised portrait):
  https://hawaii.com/blog/the-perpetuation-of-the-goddess-pele-and-the-land-she-creates
- Polynesian respect note (living traditions, some knowledge belongs to
  families/iwi; public information only):
  https://atlantedeimiti.com/en/mythology/polinesiana/

Respectful limits applied: Polynesian figures are dignified generic forms
— no sacred symbols, no tā moko/tattoo patterns, no iwi-specific taniwha
or carving design copied, no Disney Māui likeness, Pele labelled an
artist's interpretation with no ritual/offerings depiction. Tablet art
uses abstract wedge impressions, never readable fake cuneiform. Ishtar
and Rusalka are modest/dignified, not sexualised. Fusion cards are
labelled invented combinations in epithet, research sheet and flavour.

## QA log (art + model vs research sheet, close-up)

1. First Mesopotamian sheet rejected: 13 panels with duplicates and a
   full scorpion instead of a scorpion-man. Regenerated as strict 5×2.
2. Cernunnos first panel was deer-headed — canonical form is a human
   head with antlers. Regenerated: human, cross-legged, torc in hand,
   ram-horned serpent, stag beside (verified close-up).
3. Morrigan first panel was a winged woman — canonical shapeshift is a
   crow. Regenerated: queen with spear, crow on shoulder, no wings.
4. Pazuzu first panel was a lion quadruped — British Museum form is
   human torso, lion head/paws, vulture talons, four wings, snake tail,
   goat horns. Regenerated to that form; model builder matches.
5. Māui first panel was a child with a metal hook — regenerated as a
   young adult with a pale bone (jawbone) hook; focal crop then fixed
   so the hook is not clipped in the framed card (verified close-up).
6. All four framed contact sheets inspected visually: names/epithets
   fit, cost gems and ATK/HP badges correct, no baked text in art,
   subjects not chopped (minor: Gilgamesh/Ishtar lions partly cropped
   at card-window edge, Baba Yaga hut legs below window — forms still
   read correctly; raw art panels show the full scene).
7. Models: all 40 `buildModel(id, THREE)` build and `idle(t)` runs
   under a THREE stub (842 meshes total, 3–55 per card, rarity scale
   0.78/0.95/1.18/1.45, fusion ×1.09). No BoxGeometry; shaped
   lathe/ellipsoid/tube/segment forms, wings/antlers/tails/aura animate.
   Model specs (`MODEL_SPECS`) mirror the researched forms: e.g.
   Cernunnos seated + antlers + torc + serpent + stag; Pazuzu four
   wings + talons + snake tail; Baba Yaga in mortar with pestle;
   Māui bone hook; mere as flattened greenstone lathe.

## Honest limits

- Art is sheet-generated gouache panels sliced and portrait-cropped;
  panel resolution is modest and a few secondary elements (lions, hut
  legs) sit at crop edges in the framed window.
- 3D models are procedural stylised figures matching form/palette/props,
  not sculpted likenesses; they were verified by construction + stub
  execution, not rendered in the live game (coordinator integration).
- No cultural consultation was done; Polynesian and other living-
  tradition depictions follow public sources and the limits above, and
  should be reviewed before any commercial release.
- Engine wiring (new fx keys, faction decks, arena builder entries,
  voice map merge) is the coordinator's step; nothing existing was
  overwritten and nothing was committed/pushed.

## Balance table

| Card | Faction | Rarity | Type | Cost | ATK/HP | effectValue | Ratio |
|---|---|---|---|---|---|---|---|
| Kelpie (`kelpie`) | Celtic | Common | Unit | 2 | 2/3 | 0.4 | 1.000 |
| Druid Penjaga (`druid-penjaga`) | Celtic | Common | Unit | 2 | 1/4 | 0.6 | 1.000 |
| Banshee (`banshee`) | Celtic | Rare | Unit | 3 | 2/3 | 2.1 | 0.942 |
| Kabut Avalon (`kabut-avalon`) | Celtic | Rare | Spell | 3 | 0/0 | 6.6 | 0.957 |
| Cú Chulainn (`cu-chulainn`) | Celtic | Epic | Unit | 5 | 5/4 | 2.2 | 0.937 |
| Kuali Dagda (`kuali-dagda`) | Celtic | Epic | Artefact | 4 | 0/0 | 8.5 | 0.944 |
| Cernunnos (`cernunnos`) | Celtic | Legendary | Unit | 7 | 5/6 | 4.7 | 0.948 |
| Morrigan (`morrigan`) | Celtic | Legendary | Unit | 7 | 5/5 | 5.5 | 0.948 |
| Manusia Kalajengking (`manusia-kalajengking`) | Mesopotamian | Common | Unit | 2 | 3/2 | 0.4 | 1.042 |
| Lamassu Muda (`lamassu-muda`) | Mesopotamian | Common | Unit | 2 | 1/5 | 0.1 | 1.063 |
| Enkidu (`enkidu`) | Mesopotamian | Rare | Unit | 4 | 4/4 | 1.3 | 0.944 |
| Banjir Utnapishtim (`banjir-utnapishtim`) | Mesopotamian | Rare | Spell | 4 | 0/0 | 8.2 | 0.911 |
| Pazuzu (`pazuzu`) | Mesopotamian | Epic | Unit | 5 | 4/5 | 2.4 | 0.937 |
| Tablet Takdir (`tablet-takdir`) | Mesopotamian | Epic | Artefact | 4 | 0/0 | 8.5 | 0.944 |
| Gilgamesh (`gilgamesh`) | Mesopotamian | Legendary | Unit | 8 | 6/6 | 5.2 | 0.920 |
| Ishtar (`ishtar`) | Mesopotamian | Legendary | Unit | 7 | 5/5 | 5.5 | 0.948 |
| Domovoi (`domovoi`) | Slavic | Common | Unit | 1 | 1/2 | 0.2 | 1.037 |
| Rusalka (`rusalka`) | Slavic | Common | Unit | 2 | 2/3 | 0.6 | 1.042 |
| Leshy (`leshy`) | Slavic | Rare | Unit | 3 | 3/4 | 0.5 | 0.971 |
| Badai Musim Dingin (`badai-musim-dingin`) | Slavic | Rare | Spell | 3 | 0/0 | 6.6 | 0.957 |
| Baba Yaga (`baba-yaga`) | Slavic | Epic | Unit | 5 | 4/5 | 2.4 | 0.937 |
| Bulu Burung Api (`bulu-burung-api`) | Slavic | Epic | Artefact | 4 | 0/0 | 8.5 | 0.944 |
| Perun (`perun`) | Slavic | Legendary | Unit | 8 | 6/6 | 5.2 | 0.920 |
| Veles (`veles`) | Slavic | Legendary | Unit | 7 | 4/6 | 5.4 | 0.928 |
| Penjaga Arus (`penjaga-arus`) | Polynesian | Common | Unit | 2 | 2/3 | 0.6 | 1.042 |
| Navigator Bintang (`navigator-bintang`) | Polynesian | Common | Unit | 2 | 1/4 | 0.6 | 1.000 |
| Taniwha (`taniwha`) | Polynesian | Rare | Unit | 4 | 3/5 | 1.6 | 0.956 |
| Mere Pounamu (`mere-pounamu`) | Polynesian | Rare | Artefact | 3 | 0/0 | 6.5 | 0.942 |
| Letusan Vulkanik (`letusan-vulkanik`) | Polynesian | Epic | Spell | 5 | 0/0 | 10.5 | 0.946 |
| Tangaroa (`tangaroa`) | Polynesian | Epic | Unit | 6 | 4/6 | 3.6 | 0.939 |
| Māui (`maui`) | Polynesian | Legendary | Unit | 6 | 5/4 | 4.2 | 0.939 |
| Pele (`pele`) | Polynesian | Legendary | Unit | 7 | 5/5 | 5.5 | 0.948 |
| Rusa Badai (`rusa-badai`) | Fusion | Epic | Fusion | 5 | 4/5 | 2.3 | 0.928 |
| Ratu Gagak Eclipse (`ratu-gagak-eclipse`) | Fusion | Legendary | Fusion | 7 | 5/6 | 4.7 | 0.948 |
| Singa Bersayap Aether (`singa-bersayap-aether`) | Fusion | Epic | Fusion | 6 | 5/5 | 3.2 | 0.924 |
| Raja Sungai Bintang (`raja-sungai-bintang`) | Fusion | Legendary | Fusion | 8 | 6/7 | 4.8 | 0.943 |
| Beruang Badai (`beruang-badai`) | Fusion | Epic | Fusion | 6 | 5/6 | 2.6 | 0.939 |
| Phoenix Burung Api (`phoenix-burung-api`) | Fusion | Legendary | Fusion | 7 | 5/5 | 5.5 | 0.948 |
| Taniwha Kraken (`taniwha-kraken`) | Fusion | Legendary | Fusion | 8 | 5/7 | 5.8 | 0.943 |
| Pelayar Lava (`pelayar-lava`) | Fusion | Epic | Fusion | 5 | 4/5 | 2.3 | 0.928 |

## Research sheet summary (full sheet in module `RESEARCH`)

| Card | Canonical form | Must not change | Limits |
|---|---|---|---|
| Kelpie | Scottish water horse (each-uisce Irish cousin) that drowns riders | must read as horse in water, never unicorn/pegasus | folklore creature, no sacred limit |
| Druid Penjaga | Celtic priestly learned class; elder guardian invented as generic | elder + robe + oak staff | modern Druidry is a living religion; keep generic, no ritual depiction |
| Banshee | bean sidhe, woman of the mound, death-omen wailer | wailing pose, shroud, pallor | funerary omen; sorrowful not horror-gore |
| Kabut Avalon | Avalon, isle of apples in Arthurian tradition | empty misty island, apple trees | no people, no Arthur depiction needed |
| Cú Chulainn | Ulster hero, son of Lugh, small beautiful beardless youth of 17 | young, beardless, spear + shield, red cloak | hero not god; no gore barbs shown |
| Kuali Dagda | Dagda cauldron of plenty, inexhaustible food | bronze cauldron, steam, abundance glow | artefact only, no ritual scene |
| Cernunnos | Gaulish antlered god; Gundestrup Cauldron plate A + Pillar of the Boatmen name | human head + antlers, cross-legged, torc, serpent, stag | no Wiccan ritual framing |
| Morrigan | Irish war/fate goddess, often trio (Badb, Macha, Nemain), shapeshifts to crow/raven | crow present, no winged-woman form | sovereignty/fate, not pin-up fantasy |
| Manusia Kalajengking | Scorpion-men guard Mount Mashu in Epic of Gilgamesh Tablet IX | human head/torso + scorpion lower body and tail | guardian, not horror monster |
| Lamassu Muda | Assyrian palace gate guardian, winged bull/lion with bearded human head | human head + bull body + wings | young/small reading is game invention, labelled Muda |
| Enkidu | Wild man made from clay by Aruru, raised with animals, friend of Gilgamesh | wild hair, skins, cedar setting | none |
| Banjir Utnapishtim | Flood survivor Utnapishtim, Epic of Gilgamesh Tablet XI | wave + boat + ziggurat | no Noah conflation in text |
| Pazuzu | Wind demon, protector against Lamashtu; bronze amulets (British Museum 1899,0418.5) | four wings, human torso, lion head/paws, talon feet, snake tail | protective figure, not generic devil; no horns-and-pitchfork |
| Tablet Takdir | Tablet of Destinies, held by Kingu in Enuma Elish, stolen by Anzu | clay tablet, abstract wedges, no letters | no readable fake cuneiform text |
| Gilgamesh | King of Uruk, two-thirds god, Epic of Gilgamesh | beard, axe, lion | hero-king, not god portrait |
| Ishtar | Inanna/Ishtar, love and war, Venus; Akkadian seals | eight-pointed star, lion, bow | dignified, no sexualised depiction |
| Domovoi | East Slavic house spirit behind the stove | small, beard, stove, cat | household guardian, kind if respected |
| Rusalka | Water/field/wood spirit, drowned or unbaptised girl in folklore | white dress, reeds, water | modest dress, sorrowful not sexualised |
| Leshy | Forest master, tall green-bearded, changes size | green beard, forest cloak, pines | none |
| Badai Musim Dingin | Winter storm (invented spell, Slavic winter setting) | snow vortex, pines, cabin | labelled spell, no deity claim |
| Baba Yaga | Folklore elder of the forest, tests/helps heroes | mortar + pestle + chicken-leg hut | wise elder, not horror hag caricature |
| Bulu Burung Api | Zhar-Ptitsa firebird feather, glowing like coal, starts quest | one glowing feather | artefact only |
| Perun | East Slavic thunder god, Kyiv idol: silver head, golden moustache (Primary Chronicle) | axe raised, oak, lightning | reconstructed myth labelled as such in docs |
| Veles | God of cattle, underworld, magic; serpent at world-tree roots in reconstructed myth | serpent in water below, opposed to Perun above | Perun-Veles battle is scholarly reconstruction, note in docs |
| Penjaga Arus | Generic ocean guardian spirit (invented, task example Moana spirit guardian) | plain cloak, waves, staff | invented generic; no sacred design, no named atua |
| Navigator Bintang | Polynesian wayfinder, star paths/swells/birds, voyaging canoe | canoe, sail, stars, upward gaze | living navigation tradition; generic, no named navigator |
| Taniwha | Maori supernatural water being, guardian or dangerous, river/cave/sea | serpentine guardian in water, friendly-majestic | no iwi-specific taniwha name/design copied |
| Mere Pounamu | Mere pounamu, greenstone short club, taonga/heirloom weapon (Te Ara) | green stone club shape, plain presentation | taonga; respectful still life, no fake carving pattern |
| Letusan Vulkanik | Volcanic eruption, lava meeting ocean (place spell) | volcano + lava + sea | natural phenomenon; not a Pele portrait |
| Tangaroa | Atua of sea and fish, son of Ranginui/Papatuanuku in Maori tradition (Te Ara); Kanaloa in Hawaii | ocean elder, fish, plain cloak | living tradition; generic dignified, no sacred symbols/tattoo |
| Māui | Pan-Polynesian hero; Maori: fishes up Te Ika-a-Maui with grandmother Murirangawhenua jawbone hook, snares sun | young adult, bone hook, rope/sun | living traditions; no tattoo patterns, no Disney likeness |
| Pele | Hawaiian akua of volcanoes, home Halemaumau, Kilauea; living reverence | red/black, long black hair, volcano | artist interpretation only; no offerings/ritual, no taking-lava joke, no sexualised form |
| Rusa Badai | INVENTED fusion: Celtic stag + Olympus storm | winged stag, lit antlers | labelled fusion invention |
| Ratu Gagak Eclipse | INVENTED fusion: Morrigan crow + eclipse/underworld | crow before eclipse | labelled fusion invention |
| Singa Bersayap Aether | INVENTED fusion: lamassu/winged lion + aether | winged lion, stars | labelled fusion invention |
| Raja Sungai Bintang | INVENTED fusion: Mesopotamian king + sea/river | king, barge, stars | labelled fusion invention |
| Beruang Badai | INVENTED fusion: Slavic bear (Veles form) + storm | rearing bear, lightning, pines | labelled fusion invention |
| Phoenix Burung Api | INVENTED fusion: Slavic firebird + Greek phoenix | glowing bird rising from embers | labelled fusion invention |
| Taniwha Kraken | INVENTED fusion: taniwha + kraken | serpent + tentacles in sea | generic taniwha only, labelled fusion |
| Pelayar Lava | INVENTED fusion: Polynesian voyager + lava wave | canoe, sail, glowing wave | generic voyager, labelled fusion |

## Hero powers / voices / arenas

- **Celtic** — Kabut Morrigan (2): Musuh di satu jalur -1 ATK selama 1 ronde. Jika jalur kosong: tarik 1 kartu. Voice: 147Hz triangle, warm low chant, mist-soft.
- **Mesopotamian** — Tablet Takdir (2): Tarik 1 kartu dan sembuhkan kristalmu terlemah 1. Voice: 131Hz triangle, bronze-resonant, measured.
- **Slavic** — Kapak Perun (2): 2 damage ke satu unit musuh; jika selamat, unit itu membeku 1 ronde. Voice: 139Hz triangle, hearth-warm, pine-dark.
- **Polynesian** — Arus Tangaroa (2): Geser satu unit musuh ke jalur sebelahnya, atau sembuhkan kristalmu terlemah 3. Voice: 155Hz sine, open ocean warmth, unhurried.
- Arena **Lingkaran Batu Berkabut** (`celtic`, unlock: Menang melawan kubu Celtic): pillars — rough standing-stone monoliths with carved spiral (abstract, no ogham text), mossy plinths, oak-leaf capital band, mist braziers. Ambient wisps, pillarH 1.05.
- Arena **Gerbang Ziggurat Lapis** (`mesopotamian`, unlock: Menang melawan kubu Mesopotamia): pillars — glazed lapis-brick pillars with stepped ziggurat capital, abstract wedge-impression band (no readable cuneiform), lamassu-relief plinths. Ambient embers, pillarH 1.12.
- Arena **Hutan Pinus Bersalju** (`slavic`, unlock: Menang melawan kubu Slavic): pillars — carved pine-log pillars with snow caps, oak-and-axe capital motif, izba-style notched plinths, hearth braziers. Ambient wisps, pillarH 1.
- Arena **Laguna Vulkanik** (`polynesian`, unlock: Menang melawan kubu Polinesia): pillars — plain basalt pillars with woven-pattern-free smooth bands (no sacred carving copied), coral-sand plinths, voyaging-canoe prow capital silhouette, lava braziers. Ambient bubbles, pillarH 0.96.

Named voice profiles: cernunnos, morrigan, banshee, cu-chulainn, gilgamesh, ishtar, pazuzu, enkidu, perun, veles, baba-yaga, domovoi, maui, pele, tangaroa, taniwha.
