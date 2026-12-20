# Aether Duel — Ethiopian expansion (8 cards)

Module: `game/src/myth-ethiopian.js` (plain script, `window.AD.MYTH_ETHIOPIAN`
in browser / `module.exports` under Node, same contract as
`myth-celtic-meso-slavic-poly.js`). This doc + that module are the only
files of this expansion; the coordinator wires it in (catalogue append,
hero power, voices, arena palette, fusion recipes, model registry) and
commissions the 8 paintings from `ART_SPECS` in the module. No engine,
catalogue or art files were changed here.

## Scope first: what "Ethiopian mythology" can and cannot mean here

Ethiopia is not one pantheon. It holds living Ethiopian Orthodox
Christianity, Islam, Beta Israel Judaism, Waaqeffanna and many other
traditional religions across many peoples, plus ancient Aksumite
religion and layered legend cycles. An 8-card set cannot represent
that, and must not flatten it into a generic "African mythology" deck.
This set therefore draws only on four documented strands, each labelled
for what it is:

1. **Pre-Christian Aksumite religion** attested in royal inscriptions
   (Mahrem, with Astar/Beher/Medr named in research notes).
2. **The Arwe → Angabo → Makeda legend cycle** (serpent-king,
   serpent-slayer, Queen of Sheba in Ethiopian tradition).
3. **Harari hyena folklore** (city hyenas as night guardians).
4. **The coffee-goat legend** — popular, apocryphal, and labelled so.

### Deliberately excluded (respectful limits)

- **Ark of the Covenant, its Aksum shrine, Jesus/Mary/saints,
  processional/Meskel crosses, Lalibela church interiors** — living
  Ethiopian Orthodox faith; never loot, weapons, arena props or
  killable units. No cross motifs anywhere in this set, including on
  clothing borders.
- **Waaqa / Ayyaana (Waaqeffanna)** — living Oromo religion; Waaqa is
  one and imageless, Ayyaana are manifestations/intermediaries, not a
  pantheon of boss monsters. Excluded from cards entirely.
- **Zar** — living possession/healing practice; not a demon card.
- **Buda / werehyena** — evil-eye accusations historically targeted
  Beta Israel and artisan castes (blacksmiths, potters, weavers) and
  caused real stigma/exclusion. The Harar hyena card is explicitly a
  real respected animal, with no human form and no buda association.
- **Queen Gudit/Yodit as villain** — legendary destroyer-queen whose
  telling carries anti-Jewish tropes; not used.
- **Prester John** — a European projection onto Ethiopia, not
  Ethiopian tradition; not used.
- **Sacrifice/prisoners** — attested in Mahrem thank-offerings and in
  serpent-tribute tales; never depicted. Angabo's lamb stays alive;
  no maiden-sacrifice scene for Arwe.
- **Sacred/fake text** — no Ge'ez, Amharic or invented inscription
  lettering baked into art or models; UI typesets all card text.

People are dignified, fully clothed and individually faced, with
deep-brown skin tones varied per figure. Makeda is a sovereign seeker
of wisdom, never sexualised and never shown in the Solomon bed-trick
scene. Clothing borders use geometric diamond/zigzag patterns only.

## Roster (8 = Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

Faction identity: highland endurance — heal/buff auras, root/control,
one poison-trick hero; no direct-damage race (that stays Olympus).
Rarity is deck frequency, not lore rank.

| Card | Rarity/Type | Cost | ATK/HP | Effect (fx) |
|---|---|---|---|---|
| Hiena Harar — Penjaga Gerbang Malam | Common Unit | 2 | 3/2 | Lacak roh: serang unit terlemah (`huntWeak`) |
| Kambing Kopi — Penari Ceri Merah | Common Unit | 2 | 2/3 | Lompatan ceri: pindah jalur sekali (`moveOnce`) |
| Angabo — Pemburu Ular Raja | Rare Unit | 4 | 4/4 | Jebakan jalan: bakar 1 (`burn`) |
| Arus Abay — Banjir Nil Biru | Rare Spell | 4 | — | 2 damage + dorong mundur (`spellWave`) |
| Makeda — Ratu Saba | Epic Unit | 5 | 3/6 | Karavan ratu: unit segaris +1 HP, sembuhkan kristal 2 (`makedaCaravan`, new) |
| Stela Aksum — Menara Batu Berjendela | Epic Artefact | 4 | — | Unitmu -1 damage diterima (`artAegis`) |
| Arwe — Ular Raja Empat Ratus Tahun | Legendary Unit | 8 | 5/9 | Lilitan raja ular: kunci 2 unit musuh (`root2`) |
| Mahrem — Yang Tak Terkalahkan | Legendary Unit | 8 | 7/6 | Perang Mahrem: 2 damage satu jalur, unit segaris +1 ATK (`mahremWar`, new) |

New fx keys for the engine: `makedaCaravan` (fallback `healCrystal`,
weaker) and `mahremWar` (fallback `zeusLane` is stronger — 3 lane
damage with no buff — so implement it rather than map it if balance
matters). All other fx reuse existing engine keys with the same
numbers as their catalogue counterparts (Arus Abay = Gelombang Pasang
profile; Stela Aksum = Aegis profile).

## Balance

Formula (BLUEPRINT): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10. Recomputed by
importing the module in Node (`validateExpansion()` returns `[]`):

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Hiena Harar | 5.00 | 4.80 | 1.042 |
| Kambing Kopi | 4.80 | 4.80 | 1.000 |
| Angabo | 8.40 | 9.00 | 0.933 |
| Arus Abay | 8.20 | 9.00 | 0.911 |
| Makeda | 10.40 | 11.10 | 0.937 |
| Stela Aksum | 8.50 | 9.00 | 0.944 |
| Arwe | 16.00 | 17.40 | 0.920 |
| Mahrem | 15.80 | 17.40 | 0.908 |

Mean **0.949**, in line with the existing catalogue mean (0.955):
commons efficient but fragile, legendaries paying for game-ending
effects (Arwe is the HP-9 root tank; Mahrem the 7-ATK lane swing).
No AI-vs-AI faction simulation was run for this set — the coordinator
should include Ethiopian in `game/sim.mjs` pairings after wiring and
watch Makeda's aura + hero-power heal stacking (the identity is
endurance; if it stalls past the 7–15 minute target, first lever is
hero power heal 2→1, not unit stats).

## Research per card (canonical form → art/model lock)

Full sheet is `RESEARCH[id]` in the module; summary of what must not
change:

- **Hiena Harar.** Spotted hyena: sloping back (forequarters higher
  than hindquarters), rounded ears, blunt dark muzzle, sandy-grey
  coat with irregular dark round spots, short neck crest, bushy
  dark-tipped tail. Harar's 16th-century walls have hyena holes
  (*waraba nudul*); many Harari residents regard the night hyenas as
  guardians that clear rubbish and devour jinn, and feeders call them
  by name. Honesty limit: the modern nightly feeding is documented
  from the 1950s; the guardian belief/wall holes are the older
  tradition — art shows wall + hole + dusk, not a tourist feeding.
- **Kambing Kopi.** Goat with curved ridged horns, horizontal pupils,
  beard, cloven hooves, beside a coffee shrub with glossy leaves and
  ripe red cherries. The legend is apocryphal: earliest written
  version is Nairon (Rome, 1671) with an unnamed herder in Arabia
  Felix; "Kaldi" is a 20th-century popularisation — so the card names
  the goat, not Kaldi. True kernel: *Coffea arabica* originates in
  southwestern Ethiopian highland forests. No monk/monastery scene.
- **Angabo.** The outsider who kills Arwe/Wainaba and is made king
  (name/method/relation to Makeda vary: Agabos/Agazi; poisoned white
  lamb + *Euphorbia* juice; buried iron instrument + fire on the
  Aksum road; knife enclosures). He wins by preparation, not duelling
  — hence `burn` from the road-and-fire strand. Art/model: traveller
  with covered bowl + short spear, living white lamb, road to Aksum.
  Never depict feeding poison or any sacrifice.
- **Arus Abay.** Abay (Blue Nile) from Lake Tana, Tis Abay falls,
  strongly seasonal kiremt flood carrying dark highland silt. Art/
  model: silt-darkened wave in a basalt gorge with foam/spray —
  never clear tropical blue, no dam, no people in peril.
- **Makeda.** Queen of Sheba in Ethiopian tradition; *Kebra Nagast*
  (preserved late-13th/14th-century manuscripts, traditions possibly
  older) tells her journey, Menelik I and Solomonic descent; panel
  paintings use the Lion of Judah as her symbol and join the Wainaba/
  Angabo story as prelude. Art/model: cream handwoven-cotton dress
  with geometric woven border + shawl, gold circlet/jewellery, spice
  vessel, small lion, camel caravan. Limit: habesha kemis/tibeb in
  this form is later than the legend setting — artistic inspiration,
  not claimed ancient dress; no cross motifs, no Ark, no Solomon.
- **Stela Aksum.** 3rd–4th-century monolithic stele (*hawilti*):
  tapered stone tower carved as a multi-storey building — stacked
  false windows, false door, projecting beam-end bosses,
  semicircular top; royal tomb markers up to ~33 m (Ezana stele
  ~21 m standing; Obelisk of Aksum ~24 m, taken to Rome 1937,
  returned 2008). Artefact card is a game abstraction of a monument
  in place — never loot/weapon/ruin, no invented inscription.
- **Arwe.** Serpent-king of the king lists, 400-year reign before
  Angabo/the Solomonic line (also Wainaba; Amharic *zendo*). One
  chronicle strand describes cubit-long teeth, a three-cubit horn,
  flame-like eyes under black brows, iron-and-lead hide — card uses
  single horn + ember eyes + dark iron-toned scales. Legless and
  wingless, never a European dragon, not a default fire-breather
  (fire is Angabo's weapon in that strand), no sacrifice scene.
- **Mahrem.** Pre-Christian Aksumite god in Ezana's trilingual
  inscriptions alongside Astar, Beher and Medr; Greek versions render
  him Ares, epithets call him invincible, kings claim to be his son —
  dynastic war/protector god. **No canonical portrait survives**
  (anthropomorphic statues are mentioned, form unknown), so spear +
  round shield + circlet + mantle + plain radiance are labelled
  artistic reconstruction. Never Greek hoplite helmet or Roman armour
  (Ares is a translation, not his form); no crescent-disc emblem
  (Astar/South Arabian sphere, not attributed to Mahrem); no
  sacrifice/prisoners.

## Hero power, arena, voice, fusion

- **Hero power — Upacara Kopi (cost 2):** heal weakest crystal 2 and
  weakest friendly unit +1 HP; no unit → heal crystal 3. The coffee
  ceremony (*buna*): green beans roasted, ground, brewed in a clay
  *jebena*, served in three rounds (*abol, tona, baraka*) as
  hospitality/social bond. It is a living cultural practice, framed
  here as renewal/hospitality, not magic. (Not UNESCO-inscribed;
  do not claim otherwise.) Split-heal swing is benchmarked against
  the other expansion hero powers.
- **Arena — Dataran Tinggi Aksum** (`aksum-highlands`, unlock: beat
  Ethiopian): open stelae field/highland terrace at dawn, palette in
  arenas.js format, pillars as granite false-window stele columns on
  the standard rim/plinth system (never in a lane or before a
  crystal), mesas/terraces/acacia/coffee shrubs as props. Explicitly
  not a church interior or shrine; no crosses/inscriptions.
- **Voices** (audio.js `{f, t}` shape): Ethiopian fallback 147 Hz
  triangle; Makeda 196 triangle (dignified alto); Angabo 165 triangle;
  Arwe 65 sawtooth (serpent bass); Mahrem 98 triangle (baritone).
- **Fusion recipes** into the existing pool (invented cross-mythology
  combinations, labelled as such; no new fusion cards):
  Hydra Api = Arwe + Phoenix; Titan Aether = Mahrem + Hercules.
  Both `minCombinedCost 8`, `energyCost 1`, with the standard engine
  fallback so a pure-Ethiopian deck is never locked out.

## 2D art + 3D model spec

- **2D:** `ART_SPECS[id]` per card — composition, palette, must /
  must-not, `artFocus` (0.34–0.48). Flat painted panel, one clear
  subject/story moment, correct anatomy/hands/weapons, one light
  source, restrained glow, painterly texture, no baked text, varied
  poses (BLUEPRINT anti-AI-slop rules). Paintings do not exist yet;
  coordinator commissions them to these briefs and inspects at full
  size and hand size before acceptance. Paths reserved:
  `assets/art/<slug>.jpg`, `assets/cards/<slug>.jpg`.
- **3D:** `buildModel(id, THREE)` in the module — living procedural
  models matching the art briefs (same creature/pose language/
  colours/accessories), base y=0, faces +Z, `userData.idle(t)` with
  breathing, head/ear/tail sway, blinking, cloth sway, wave crest
  motion, stele glow pulse, aura particles; rarity scale
  Common 0.85 / Rare 1.05 / Epic 1.28 / Legendary 1.55, cinematic
  arrival for legendaries via `emergenceFor()`. No BoxGeometry
  (stele is an extruded tapered slab with semicircular top).
  Smoke-tested in Node against `game/vendor/three.min.js`: all 8
  models build, `idle()` runs, 0 box geometries (mesh counts:
  hiena 68, kambing 46, angabo 48, arus 21, makeda 51, stela 36,
  arwe 20, mahrem 28). Not visually rendered/QC'd in a browser here —
  coordinator should screenshot the gallery before shipping, per
  Gun's prove-with-frames rule.

## Sources

Research was done before fixing forms (search, 2026-12-21 WIB).
Secondary/encyclopaedia sources are named as such; inscription and
legend claims are reported with their variants, not as settled fact.

- Aksumite gods (Mahrem/Astar/Beher/Medr, Ezana inscriptions,
  son-of-Mahrem, thank-offerings): "Pagan Religious Practices in
  Medieval Ethiopia", *Entangled Religions* 11.5 (2022) —
  https://er.ceres.rub.de/index.php/ER/article/download/9864/9429/8611?inline=1
- Aksumite religion (triad variants, Greek Ares/Uranus/Gaea
  correspondences, anthropomorphic statues, speculative readings):
  *Encyclopaedia Aethiopica* entry, reproduced at
  https://www.habeshahistory.com/encyclopedia/aksumite-religion-p0387-a-y2878-v4
- Arwe/Angabo/Makeda variants (400 years, poison/fire/knife strands,
  Makeda kills renewed serpent, king lists): *Encyclopaedia
  Aethiopica* "Arwe" entry —
  https://www.habeshahistory.com/encyclopedia/arwe-p0386-a-y5392
- Makeda/Kebra Nagast dating, Wainaba→Angabo→Makeda panel sequence,
  Lion of Judah symbol: Biblical Archaeology Society, "The Legend of
  Solomon and Sheba" —
  https://library.biblicalarchaeology.org/sidebar/the-legend-of-solomon-and-sheba/
- Harar hyenas (jinn-guardian belief, feeding history): Bradt Guides,
  "The hyena men of Harar" — https://www.bradtguides.com/the-hyena-men-of-harar/
  and CNN on Harar/Mekelle urban hyenas, waraba nudul wall holes —
  https://www.cnn.com/world/africa/bone-crushing-hyenas-cleaning-ethiopian-streets-spc?cid=external-feeds_iluminar_meta
- Spotted hyena anatomy: Oakland Zoo —
  https://www.oaklandzoo.org/animals/spotted-hyena/
- Coffee legend apocrypha (Nairon 1671, Kaldi name 20th century):
  https://en.wikipedia.org/wiki/Kaldi
- Coffee ceremony (jebena, three rounds, hospitality; not
  UNESCO-inscribed): https://coffeestudies.com/beans-roast-origin/ethiopian-coffee-ceremony
- Aksum stelae (false doors/windows, heights, UNESCO 1980):
  https://en.wikipedia.org/wiki/King_Ezana%27s_Stela and
  https://en.wikipedia.org/wiki/Obelisk_of_Axum
- Blue Nile/Abay (Lake Tana source, seasonality, silt):
  https://www.edgepedia.org/blue-nile and NASA Earth Observatory on
  Gilgel Abay/Lake Tana flooding —
  https://science.nasa.gov/earth/earth-observatory/floods-across-africas-sahel-17207/
- Clothing (habesha kemis, shemma, tibeb, netela; regional/religious
  variation incl. cross motifs we exclude):
  https://www.ethiopianculture.org/ethiopian-traditional-clothing
- Waaqeffanna exclusion (living religion, Waaqa one/imageless,
  Ayyaana intermediaries): https://en.wikipedia.org/wiki/Waaqeffanna
- Buda/werehyena exclusion (stigma toward Beta Israel/artisans):
  https://en.wikipedia.org/wiki/Werehyena and Atlas Obscura,
  "The Myth of the Werehyena and the Fear of the Other in the Horn of
  Africa" — https://www.atlasobscura.com/articles/monster-mythology-werehyena

## Limits / open items for the coordinator

1. Paintings, engine wiring (incl. 2 new fx), gallery screenshots and
   faction simulation are **not** done here — files-only scope.
2. Mahrem and Angabo/Makeda dress are artistic reconstructions where
   canonical form is unknown/later; keep the labels in any store/
   credits text. Do not market the set as "the Ethiopian pantheon".
3. Transliterations vary (Mahrem/Mahram, Arwe/Wainaba/Waynaba,
   Angabo/Agabos, Aksum/Axum, Abay/Abbay); card names use the most
   recognisable forms, variants recorded in `RESEARCH`.
4. If Ethiopian reviewers/community consultants are available before
   release, Makeda, the coffee ceremony hero power and the Harar
   hyena framing are the three items most worth their check.
