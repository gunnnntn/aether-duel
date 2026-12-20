# Aether Duel — Finnish (Kalevala) Expansion

Module: `game/src/myth-finnish.js` (plain script like `data.js`/`arenas.js`:
`window.AD.MYTH_FINNISH` in browser, `module.exports` under Node).
Coordinator wires it in; this expansion modifies no existing file.
Art files are **not** created here (file-scope limit): `art`/`cardArt`
paths follow the existing convention `assets/art/<id>.jpg` /
`assets/cards/<id>.jpg`, and `ART_SPEC[id]` in the module is the
prompt-ready 2D spec for whoever generates the panels.

## Roster (8 faction cards + 2 invented fusions)

Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Unit + 1 Spell + 1 Artefact.
**Väinämöinen is the faction hero and the Spell, not a unit** — that is
the only way Ukko, Louhi, Lemminkäinen, Ilmarinen *and* the Sampo all
fit an 8-card roster with a spell and an artefact. His kantele song is
the spell; his hero power carries his singer-sage role.

| id | Name | Rarity | Type | Cost | ATK/HP | Effect (fx) | Ratio |
|---|---|---|---|---|---|---|---|
| saunatonttu | Saunatonttu | Common | Unit | 1 | 1/2 | Sembuhkan kristal 1 (`healCrystal`) | 1.037 |
| hiiden-hirvi | Hiiden Hirvi | Common | Unit | 2 | 3/2 | Lacak: serang unit terlemah (`huntWeak`) | 1.042 |
| lemminkainen | Lemminkäinen | Rare | Unit | 4 | 4/4 | Bangkit lemah sekali (`reviveWeak`) | 0.978 |
| nyanyian-kantele | Nyanyian Kantele | Rare | Spell | 3 | – | Musuh segaris -2 ATK 1 ronde (`spellFog`) | 1.014 |
| ilmarinen | Ilmarinen | Epic | Unit | 5 | 4/5 | Tempaan: unit segaris +1 ATK (`laneAura`) | 0.973 |
| sampo | Sampo | Epic | Artefact | 4 | – | Awal giliran: kristal terlemah sembuh 2 (`artSampo`*) | 0.944 |
| ukko | Ukko | Legendary | Unit | 8 | 6/7 | Petir: 3 damage ke satu jalur (`zeusLane`) | 0.931 |
| louhi | Louhi | Legendary | Unit | 7 | 5/6 | Gelap Pohjola: bekukan satu jalur (`freezeLane`) | 0.980 |
| hirvi-bersayap | Hirvi Bersayap | Epic | Fusion | 5 | 4/5 | Terbang (`flying`) — invented | 0.973 |
| kokko-api | Kokko Api | Legendary | Fusion | 7 | 5/7 | Bekukan satu jalur (`freezeLane`) — invented | 1.000 |

\* `artSampo` is the one new fx key; the engine/coordinator must implement
it (start-of-turn heal weakest crystal 2, artefact slot). Every other fx
key already exists in `cards.js`/`data.js`, so no other engine change is
needed. Effect flavour is tied to the research: Lemminkäinen revives
because his mother rakes him from the Tuonela river and revives him;
Louhi freezes a lane because she hides the sun and moon and sends fog/
darkness; Ukko reuses Zeus's lane-lightning because both are sky-thunder
gods striking with a hammer; the kantele spell debuffs a lane because
Väinämöinen's playing puts all Pohjola to sleep.

## Balance

Formula as in `cards.js`: `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10.
Recomputed by importing the module in Node (not copied):
`validateExpansion()` returns `[]`; all 10 cards in band,
min **0.931** (Ukko, same stat line as Zeus), max **1.042**
(Hiiden Hirvi), commons at the top of the band and legendaries below
1.00, matching the existing catalogue's shape
(`docs/catalogue-balance.md`). Hero power and fusions are excluded from
the ratio, as in the base catalogue. No simulation was run for this
single-faction module; the ratios are the balance claim, nothing more.

## Hero power, voice, arena, fusion

- **Hero:** Väinämöinen, colour `#3e7ea6`. Power *Nyanyian Väinämöinen*
  (cost 2): enemies in one lane −1 ATK for 1 round; if the lane is
  empty, heal your weakest crystal 2. Benchmarked against Zeus
  (3 damage), Poseidon (wave + heal 2) and Hades (token): comparable
  swing, no strictly-better effect, and it is control/heal rather than
  a third direct-damage power.
- **Voice:** `VOICES` in audio.js shape `{f, t}` — Finnish faction
  fallback 130 Hz triangle (low runo chant), Väinämöinen 98 Hz sine,
  Ukko 82 Hz sawtooth, Louhi 220 Hz sawtooth, Lemminkäinen 185 Hz
  square, Ilmarinen 110 Hz triangle, Saunatonttu 175 Hz triangle.
- **Arena:** `pohjola` — *Tepi Danau Pohjola*, unlock "Menang melawan
  kubu Finlandia". Palette fields use the exact `arenas.js` field names.
  Pillars integrated under the same rim/footprint rules as existing
  arenas (lanes x −4.9/0/+4.9, three mirrored pillar pairs + brazier
  pair on two-step plinths sunk into the floor, never in a lane or
  before a crystal): white birch-trunk pillars with dark bark bands and
  spruce-branch capitals, snow-capped plinths, kiuas-stone braziers,
  aurora ribbons behind the far crystals, spruce/birch silhouettes and
  frozen-lake sheen on the rim. Lane colours and readability unchanged.
- **Fusions (invented, labelled):** Hirvi Bersayap = Hiiden Hirvi +
  Pegasus; Kokko Api = Louhi + Phoenix. Same recipe shape as
  `cards.js` (`minCombinedCost` engine fallback, +1 energy). Kokko is
  grounded in folklore (the kokko eagle spews fire / thunderbird link),
  but the fire-eagle card itself is a game invention and is labelled
  as such in `RESEARCH`.

## Research — canonical forms (researched before art/model)

The *Kalevala* is Elias Lönnrot's 1849 literary compilation of Karelian/
Finnish oral runo songs, not a verbatim ancient scripture; character
forms below follow the Kalevala plus the older folk tradition where they
differ, and the module's `RESEARCH[id]` sheet records
form/head/body/limbs/clothing/weapons/symbols/colours/variants/limits/
mustNotChange per card. `ART_SPEC` (2D) and `MODEL_SPECS` +
`buildModel(id, THREE)` (3D) both follow that sheet, so the flat panel
and the emerged 3D form show the same creature, pose language, colours
and weapon/armour. 3D contract matches `models.js`: `THREE.Group`,
base y=0, faces +Z, `userData {idle(t), parts, meta}`, no
`BoxGeometry` (lathe/ellipsoid/tube/segment forms only), rarity only
scales size/drama via `emergenceFor()`.

- **Ukko** — sky/weather/thunder god; the name literally means "old
  man/grandfather" (*ukkonen*, "little Ukko", is the ordinary word for
  thunder), called *ylijumala* (overgod) in the Kalevala, and he
  appears in myth through natural effects when invoked. Weapon is the
  hammer *Ukonvasara* (axe/sword variants exist), probably from the
  boat-shaped stone battle axe; found stone axes were taken for his
  spent thunderbolts. He makes storms riding his chariot over the
  clouds. Card/model: broad grey-bearded elder on thunderclouds, stone
  hammer raised, lightning tube, rain particles. **Never young, never
  a Thor copy** (no winged helmet, no red beard); the name Perkele,
  demonised under Christianity, is not used.
- **Louhi** — *Pohjolan emäntä*, Mistress of Pohjola: formidable sage
  and ruler who sets the bride tasks, demands and hoards the Sampo,
  sends disease/fog/storm, hides the sun and moon, and in the Sampo
  pursuit transforms into a giant *kokko* eagle carrying warriors on
  her wings and back, with talons made from scythes/sickles and a body
  built from her wrecked ship (runo 43). In human form the songs make
  her an old, gap-toothed woman. Card/model uses the canonical visual
  form from Akseli Gallen-Kallela's *The Defence of the Sampo* (1896):
  huge dark eagle with a pale crone-like human face, scythe talons,
  tiny warrior silhouettes on her back. She is a powerful ruler/sage,
  **not a hag caricature and not a pin-up witch**.
- **Lemminkäinen** — reckless, handsome hero (composite of Kaukomieli /
  Ahti Saarelainen), usually depicted young and good-looking with wavy
  **red hair**. Louhi's three tasks: ski down the Elk of Hiisi, bridle
  Hiisi's fire-breathing gelding (with Ukko's iron hail), shoot the
  Swan of Tuonela with one arrow. He is killed at the black river of
  Tuonela, cut to pieces by Tuoni's son, then raked out with a long
  copper rake Ilmarinen forges for his mother, joined with charms and
  revived with ointment a bee fetches from above the ninth heaven.
  Card/model: young red-haired warrior, sword at hip, crossbow on
  back, black river + distant white swan in the art. Death/revival is
  the `reviveWeak` effect; **no gore or dismemberment is shown**.
- **Ilmarinen** — the eternal smith (*seppä*) who forged the vault of
  the sky so seamlessly no hammer or tong mark shows, and who forges
  the Sampo; an older sky/weather-god figure recast as hero-smith.
  Card/model: mature bearded smith in leather apron, hammer raised
  over an anvil, tongs holding glowing metal, sparks rising to a
  starry dome. Craftsman dignity, **no dwarf caricature**.
- **Sampo** — the magic mill of plenty Ilmarinen forges for Louhi from
  the tip of a swan's feather, a barren cow's milk, one barley grain
  and a ewe's wool, after destroying four beautiful-but-evil first
  products (crossbow, ship, cow, plough). It has a many-coloured lid
  (*kirjokansi*), grinds flour on one side, salt on the second, money
  on the third — a measure to eat, one to sell, one to store — and
  Louhi locks it in the stone/copper hill behind nine locks, roots
  nine fathoms deep. The folk poems barely describe it and scholars
  have read it as world-pillar/sky vault/treasure chest; the card uses
  the Kalevala's three-sided mill form and notes the mystery rather
  than pretending certainty. Model: lathe mill body, turning
  six-colour lid, three chutes pouring flour/salt/coins, root feet.
  No readable text on the lid, no modern machine parts.
- **Väinämöinen** (hero + spell) — eternal singer-sage (*tietäjä*),
  born old, son of Ilmatar; in art (Gallen-Kallela) an old man with
  long white beard and hair. On the Sampo voyage he kills a monstrous
  pike and makes the first kantele from its jawbone, pegs from its
  teeth, strings from a demon-horse's hair; his playing makes all
  nature weep and later lulls Pohjola to sleep so the Sampo can be
  carried out. A second kantele is later made of birch. Spell card/
  model: curved pike-jaw frame (tube), five strings, teeth pegs,
  golden sound-wave rings over a sleeping hall. He also has a
  sun-bright fire sword forged by Ilmarinen — not shown, to keep the
  singer (not warrior) reading.
- **Saunatonttu** — sauna guardian *haltija/tonttu*, living behind the
  *kiuas* stove or under the benches, enforcing sauna manners. Older
  tradition: a small, grey-clad, bearded old man (female sauna spirits
  are also recorded; sometimes only an invisible presence). The bright
  red cap is the later Christmas *joulutonttu* (19th-century
  Scandinavian import via illustrators such as Jenny Nyström), so the
  card uses grey clothes and a muted red-brown cap, birch whisk
  (*vihta*), kiuas stones and steam. Respectful, **not a cute
  Christmas gnome**.
- **Hiiden Hirvi** — the Elk of Hiisi, Louhi's first task for
  Lemminkäinen, in the Kalevala telling made by the Hiisi folk from
  willow and rushes and chased on skis. *Hiisi* originally meant a
  sacred grove, later a giant/demon; the elk is a made creature, not a
  god. Card/model: true elk (broad palmate antlers, not a deer's
  branching antlers), willow/rush hint in the coat, snow forest, ski
  tracks, one foreleg raised mid-leap.
- **Background not carded:** the bear was the most sacred animal,
  never named aloud (euphemisms *otso*, *mesikämmen*, *kontio*), so no
  bear card was made; the Swan of Tuonela appears only as a distant
  background element, never as a killable unit; Aino's tragedy is not
  gamified; Tapio/Mielikki (forest), Ahti/Vellamo (water) and Tuonela
  (land of the dead, no moral judgement) inform the arena/flavour only.

## Respectful limits

- Finnish paganism has a small modern revival; depictions are dignified,
  with no ritual scenes, no sacred text baked into art, and no
  caricature of living sauna custom.
- Pohjola is a mythic northland, not a portrait of any real northern
  people; Sámi tradition is distinct and is not conflated or borrowed.
- Louhi is a ruler/sage, not a hag joke; Lemminkäinen's death is told
  without gore; the sacred bear and the Tuonela swan are not made into
  killable units.
- Fusion cards are invented cross-mythology combinations and are
  labelled "Fusion …" in their epithet and `RESEARCH` entry.

## Verification

Node import of `game/src/myth-finnish.js`:
`validateExpansion()` → `[]` (rarity/type split, ratios, keywords,
research/art/model spec coverage, fusions, hero power, voice, arena).
`buildModel(id, THREE)` run for all 10 cards against the repo's vendored
`game/vendor/three.min.js`: every model builds, `idle(1.23)` runs
without error, mesh counts 15–63 per card, **0 BoxGeometry** anywhere.
Not verified: in-browser rendering/screenshots and engine behaviour of
the new `artSampo` fx (coordinator integration), and no art panels exist
yet for these ids.

## Sources

- Finnish mythology overview (Ukko, haltija/tonttu, Tuonela, bear,
  swan): https://en.wikipedia.org/wiki/Finnish_mythology
- Finnish and Finnic mythology survey (Ukko, Tapio/Mielikki, Ahti,
  haltija system): https://the-epoch-institute.org/mythology/finnish-and-finnic-mythology
- Kalevala characters (Finnish Literature Society, Tietävä):
  https://tietava.finlit.fi/en/kalevala/what-is-the-kalevala-and-who-are-the-characters-whose-adventures-we-can-read-about-in-it/
- Forging of the Sampo, runos 7/8/10 retelling (ingredients, three
  mills, kirjokansi, nine locks, scholarly uncertainty):
  https://www.mythandstars.com/mythology/finnish/stories/the-forging-of-the-sampo
- Theft of the Sampo, runos 39–43 (pike-jaw kantele, Pohjola put to
  sleep, Louhi as giant eagle):
  https://www.mythandstars.com/mythology/finnish/stories/the-theft-of-the-sampo
- Louhi (kokko transformation, Gallen-Kallela *Defence of the Sampo*
  1896): https://en.wikipedia.org/wiki/Loviatar
- Lemminkäinen (young, good-looking, wavy red hair; composite hero):
  https://en.wikipedia.org/wiki/Surma_(Finnish_mythology)
- Lemminkäinen and the Swan of Tuonela, runos 12–15 (tasks, death,
  mother's rake, bee's ointment):
  https://www.mythandstars.com/mythology/finnish/stories/lemminkainen-and-the-swan-of-tuonela
- Väinämöinen (old man, long white beard in Gallen-Kallela; kantele
  from pike jaw; fire sword): https://the-epoch-institute.org/god/vainamoinen
- Saunatonttu (small bearded grey-clad guardian behind the kiuas; red
  cap is the later Christmas tonttu):
  https://suomenkansallismuseo.fi/en/exhibit/tontut-2/ and
  https://finland.fi/life-society/finnish-mythical-creatures-still-lurk/
- Kalevala primary text basis: Elias Lönnrot (compiler), *Kalevala*
  (New Kalevala, 1849), runos 7–15, 39–49 as cited above.
