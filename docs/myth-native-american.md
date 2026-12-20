# Aether Duel — Mythology Expansion: Native American

Module: `game/src/myth-native-american.js` (plain script, `window.AD.MYTH_NATIVE_AMERICAN`
in browser, `module.exports` in Node). Coordinator wires it in; this task touched
only this doc and that module. No commit/push.

## Framing and respect rules (read first)

"Native American" is an umbrella over hundreds of living nations, not one
mythology. Every card is therefore tagged to a **specific named nation/tradition**
in its epithet and in the module's `RESEARCH[id].nation` field. The faction
display name is "Asli Amerika Utara"; the hero figure is Yéil (Raven) of the
**Tlingit** — explicitly not a pan-Indigenous god (the `god` field exists only
for `data.js` shape compatibility).

Banned from art, models, arena and text (generic stereotypes / closed material):

- No feather headdress/war bonnet, teepee, totem pole, dreamcatcher, peace
  pipe, face paint, "tribal" pattern wallpaper, broken-English speech, or
  imitation chanting/sacred song. The National Museum of the American Indian's
  *Americans* exhibition (co-curator Paul Chaat Smith, Comanche) is the framing
  reference: the feather-headdress image is an artificial, generic symbol
  detached from actual nations.
- No closed/sacred figures or ceremonies: no Katsinam, no Yeibichai, no
  skinwalker, no White Buffalo Calf Woman, no regalia/ceremony depiction.
- No copied designs: no Northwest Coast formline/crest art, no named/family
  Cherokee basket pattern, no reproduced Agawa Rock pictographs.
- Human figures (Kluskap, Sky Woman, Pukwudgie) wear plain clothing, no regalia.
- Fusion cards are modern game inventions, labelled "(rekaan)" on the card.

## Roster (8) + Fusion (2)

| Card | Nation / tradition | Rarity | Type | Cost | ATK/HP | Effect (fx) |
|---|---|---|---|---|---|---|
| Azeban | Abenaki | Common | Unit | 2 | 2/3 | Pindah jalur sekali (`moveOnce`) |
| Pukwudgie | Ojibwe origin, later Wampanoag folklore | Common | Unit | 2 | 3/2 | Serang unit terlemah (`huntWeak`) |
| Jaring Iktomi | Lakota (also Dakota) | Rare | Spell | 4 | — | Kunci 2 unit musuh 1 ronde (`root2`) |
| Keranjang Rivercane | Cherokee | Rare | Artefact | 3 | — | Unitmu +1 HP (`artRivercane` → fallback `artTablet`) |
| Kluskap | Wabanaki (Mi'kmaq / Wolastoqiyik / Passamaquoddy / Penobscot / Abenaki variants) | Epic | Unit | 5 | 4/5 | Musuh segaris −1 ATK (`sirenAura`) |
| Mishipeshu | Anishinaabe (Ojibwe/Odawa/Potawatomi) | Epic | Unit | 6 | 5/6 | Tarik musuh ke jalurnya (`pull`) |
| Animikii | Anishinaabe (Ojibwe) | Legendary | Unit | 8 | 7/6 | 3 damage ke satu jalur (`zeusLane`) |
| Sky Woman | Haudenosaunee | Legendary | Unit | 7 | 5/7 | Sembuhkan kristal 4, unit segaris +1 HP (`skyWomanEarth` → fallback `healCrystal`) |
| Raven Petir Aether | Fusion Tlingit × Anishinaabe (rekaan) | Epic | Fusion | 6 | 5/6 | Terbang + petir 1 (`griffin`) |
| Mishipeshu Aether | Fusion Anishinaabe × Laut (rekaan) | Legendary | Fusion | 8 | 6/8 | Kunci 2 unit musuh (`root2`) |

Identity: trickery, control and sustain (move/hunt/root/−ATK/pull/heal), with
one direct-damage finisher (Animikii). Weakness by design: no cheap direct
damage and no revive, so it cannot out-tempo Olympus or out-last Underworld.

**Hero power** — Cahaya Yéil (cost 2): 1 damage to one enemy unit and draw 1;
with no enemy unit, heal your weakest crystal 3. Benchmarked against Zeus
(3 damage), Poseidon (1 lane damage + heal 2) and the Mesopotamian draw+heal
hero from the Celtic/Meso/Slavic/Polynesian expansion: comparable swing, not
strictly better. Yéil bringing light (stars, moon, daylight released from the
rich man's house on the Nass River) is the Tlingit story behind "draw = light
reveals".

**Fusion recipes:** Raven Petir Aether = Animikii + Pegasus (min combined
cost 8, +1 energy); Mishipeshu Aether = Mishipeshu + Kraken (min 8, +1 energy).

**Arena** — Tepi Danau Superior (Lake Superior north shore, Anishinaabe
homeland; unlock: beat this faction). Palette fields match `arenas.js`
exactly; pillars stay on the existing rim/plinth system (lanes x −4.9/0/+4.9,
mirrored pairs, plinths sunk into the floor). Props: cold lake horizon,
copper-veined basalt, white pine/birch silhouettes, storm band vs dawn light
(Animikii/Mishipeshu balance), plain birch-white pillar band with copper trim.
No totem carving, no pictograph copies, no teepee shapes.

**Voices** (`VOICES`, audio.js `{f,t}` shape): faction fallback plus Azeban,
Pukwudgie, Kluskap, Mishipeshu, Animikii, Sky Woman, Yéil. Procedural blips
with animal/weather timbres only — never imitation chanting or accented speech.

## Balance (recomputed, `validate()` returns `[]`)

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`, target 0.90–1.10.

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Azeban | 5.0 | 4.8 | 1.042 |
| Pukwudgie | 5.0 | 4.8 | 1.042 |
| Jaring Iktomi | 8.4 | 9.0 | 0.933 |
| Keranjang Rivercane | 6.9 | 6.9 | 1.000 |
| Kluskap | 10.6 | 11.1 | 0.955 |
| Mishipeshu | 12.2 | 13.2 | 0.924 |
| Animikii | 16.0 | 17.4 | 0.920 |
| Sky Woman | 14.2 | 15.3 | 0.928 |
| Raven Petir Aether (fusion) | 12.4 | 13.2 | 0.939 |
| Mishipeshu Aether (fusion) | 16.2 | 17.4 | 0.931 |

Roster mean ratio **0.968**; commons efficient/fragile at the top of the band,
legendaries paying for game-ending effects, as in the base catalogue. New fx
keys needing engine work: `artRivercane`, `skyWomanEarth` (fallbacks exported
as `FX_FALLBACK`); all other fx reuse existing engine keys.

## Research notes per card (canonical form)

Full machine-readable sheet: `RESEARCH` in the module (form/head/body/limbs/
clothing/weapons/symbols/colours/variants/limits/mustNotChange).

- **Azeban (Abenaki).** Raccoon trickster of Abenaki tales from Wobanakik
  (Dawnland); mischievous/foolish rather than dangerous, deceives animals for
  food, shouts at a waterfall and falls in. Form: an ordinary raccoon — black
  mask, ringed tail — never clothed or human-handed.
- **Pukwudgie (Ojibwe → Wampanoag).** Honest layered history: the name comes
  from Ojibwe *bagwajinini/bgoji-nini* ("wild person"), printed by Schoolcraft
  (1839) and popularised by Longfellow's *Hiawatha*, then transposed onto
  Wampanoag little-people folklore in Massachusetts, where the original local
  name is lost (folklorist Stephen Gencarella). The card credits the Ojibwe
  origin instead of claiming an ancient Wampanoag name. Form: 2–3 ft
  grey-skinned forest person, large nose/ears/fingers; shapeshift/vanish
  variants; enemy of Maushop in Wampanoag tellings. Not a cryptid troll.
- **Jaring Iktomi (Lakota).** Iktomi the spider trickster — wise and foolish,
  namer of animals/inventor of language in some tellings, schemes often trap
  himself (Spurlock Museum, storyteller Dovie Thomason, Lakota/Kiowa Apache;
  Zitkala-Sa, Yankton Dakota, *Old Indian Legends*, 1901). The spell shows
  only a natural dew web between prairie grasses with a small spider at the
  rim — explicitly **not** a dreamcatcher (a different, Ojibwe object).
- **Keranjang Rivercane (Cherokee).** Double-weave rivercane basket: two
  baskets woven in one piece, turned at the rim and woven back down, tight
  enough in skilled hands to hold water; women weavers, designs handed mother
  to daughter (Western Carolina University Cherokee Traditions; Hood Museum,
  Dartmouth). Dyes: walnut, bloodroot, butternut. Because patterns once
  belonged to families, art/model use abstract diagonal twill only — no named
  pattern (e.g. Arrow Point, Man-in-a-Coffin) is copied.
- **Kluskap (Wabanaki).** Culture hero/transformer shared across Mi'kmaq
  (Kluskap), Wolastoqiyik/Maliseet (Koluskap), Passamaquoddy, Penobscot and
  Abenaki (Glooscap) cycles: first human in some tellings, shapes landscapes,
  shrinks oversized animals, binds the wind bird, frees hoarded water; a
  teacher, not a god (University of New Brunswick NBLE; University of Maine
  Northeast Archives). Plain tunic/cloak, staff, raised calming hand; no
  headdress or chief costume.
- **Mishipeshu (Anishinaabe).** Underwater panther / great lynx
  (Ojibwe *Mishibizhiw*), home at Michipicoten Island, Lake Superior;
  opposing yet complementary to the thunderbirds; raises storms and currents,
  guards Lake Superior copper. Form: cougar/lynx body, deer/bison-like horns,
  upright scales/spikes along the back, exceptionally long serpentine tail.
  No wings, no dragon head, no copied Agawa Rock pictograph.
- **Animikii (Anishinaabe).** Thunderbird (plural *Animikiig*): wings make
  thunder, lightning comes from its eyes when they open; in the Leech Lake
  account told by tribal historian Larry Aitken, the eagle *migizi* is its
  manifestation/messenger (Penn Museum Ojibwe archive). Smithsonian NMAI's
  Anishinaabe survey pairs *Animikii miinwaa Mishibizhiw* as narrative
  counterparts — the same pairing used for Epic/Legendary here. This is
  specifically the Anishinaabe being, not a generic totem-pole thunderbird;
  no formline/crest design.
- **Sky Woman (Haudenosaunee).** Falls from the sky world through the hole of
  the uprooted celestial tree, grasping seeds; birds catch her on their wings;
  Great Turtle offers his back; muskrat brings earth that grows into Turtle
  Island (Oneida Nation cultural heritage account; versions vary across the
  six nations). Reverent depiction: plain long dress, seeds in hand, birds
  supporting her, turtle below — the turtle must always be present.
- **Yéil / Raven (Tlingit, hero + fusion).** Culture hero/trickster who brings
  light: stars, moon and daylight released from the rich man's house on the
  Nass River (Seattle Art Museum; Tlingit artist Rico Lanáat' Worl's "Raven
  Story"; Swanton's *Tlingit Myths and Texts*, 1909). Plain natural raven;
  no formline/crest art copied.
- **Fusions** are labelled inventions combining the above with Pegasus/Kraken
  slots; they claim no traditional form.

## 2D + 3D spec

2D: `ART_SPEC` in the module gives composition/palette/must/mustNot per card;
painted panel at `assets/art/<id>.jpg`, framed card at `assets/cards/<id>.jpg`,
all text typeset by UI (never baked), `artFocus` set per card. Anti-AI-slop
rules from the blueprint apply (one subject, correct anatomy, one light
source, restrained glow, inspected at full and hand size).

3D: `buildModel(id, THREE)` returns a living procedural model per card —
Group base at y=0, faces +Z, `userData {idle(t), parts, meta}`, rarity scale
Common 0.78 / Rare 0.95 / Epic 1.18 / Legendary 1.45, legendary+fusion
cinematic emergence via `emergenceFor()`. No box geometry; ellipsoid/lathe/
tube/tapered-segment forms only, colours sampled from `ART_SPEC`. Verified in
Node with a THREE stub: all 10 models build and idle without error
(19–66 meshes each), `validate()` returns `[]`.

## Sources

- Azeban: https://en.wikipedia.org/wiki/Azeban ·
  https://www.native-languages.org/abenaki-legends.htm
- Pukwudgie: https://en.wikipedia.org/wiki/Pukwudgie ·
  https://erenow.org/common/american-myths-legends-tall-tales-3-volumes-encyclopedia-american-folklore/352.php
- Iktomi: https://www.spurlock.illinois.edu/events/event.php?ID=827 ·
  https://sites.ohio.edu/library-archives-blog/2025/01/16/jour-4130-zitkala-sa/
- Cherokee rivercane: https://www.wcu.edu/library/DigitalCollections/CherokeeTraditions/ArtsAndCrafts/rivercanebaskets.html ·
  https://hoodmuseum.dartmouth.edu/objects/46.17.9535
- Kluskap: https://nble.lib.unb.ca/node/96 ·
  https://digitalcommons.library.umaine.edu/songstorysamplercollection/43/
- Mishipeshu / Animikii: https://en.wikipedia.org/wiki/Underwater_panther ·
  https://ojibwearchive.sas.upenn.edu/category/content-area/ask-elders ·
  https://www.si.edu/object/siris_sil_1012891
- Sky Woman: https://oneida-nsn.gov/wp-content/uploads/2016/04/ONEIDA-NATION-CULTURAL-SYMBOLS-IN-AND-AROUND-ONEIDA-RESERVATION-9.13.pdf ·
  https://pressbooks.bccampus.ca/astronomy1105/back-matter/a-15-indigenous-astronomy/
- Yéil Raven: https://samblog.seattleartmuseum.org/tag/tlingit/ ·
  https://sitkasoup.com/artist-profile-rico-lanaat-worl/ ·
  https://publicdomainreview.org/collection/tlingit-myths-and-texts-1909
- Stereotype framing (NMAI *Americans*): https://www.thirteen.org/programs/pbs-newshour/how-our-vision-of-native-americans-shaped-culture-1522360564/

## Limits / honest caveats

- **No Indigenous consultant review.** This is desk research from published
  museum/university/nation sources, not community approval. Before any public
  release, a paid review by Indigenous consultants/artists (ideally from the
  named nations) is strongly recommended; Sky Woman (creation story) and
  Animikii/Mishipeshu (living Anishinaabe tradition) are the cards most likely
  to need changes or removal if reviewers object.
- **Not representative.** Eight cards cannot cover Indigenous North America:
  no Southwest/Pueblo/Diné, California, Great Basin, Arctic, or most Plains
  and Southeast nations. That is a scope limit, not a claim that these eight
  stand for all. Closed traditions were deliberately left out rather than
  mined for content.
- Spellings vary by nation, dialect and transcription (Mishipeshu/Mishibizhiw,
  Kluskap/Koluskap/Glooscap, Azeban/Azban); the module records variants.
- Art panels are specified, not generated, in this task; models are procedural
  and were verified with a THREE stub in Node, not rendered in the live game.
- Two new fx keys (`artRivercane`, `skyWomanEarth`) need engine implementation
  or their exported fallbacks. Hero power and fusion recipes are game
  inventions benchmarked on paper, not playtested.
