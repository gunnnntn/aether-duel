# Aether Duel — World Mythology Catalogue (51 mythologies, 408 roster cards)

Registry (machine-readable, same data): `game/src/mythology-registry.js` — `MYTHOLOGIES`, `validateMythologyRegistry()` (returns `[]`), counts 51 / 408.

## Gun research rule (mandatory, every character)

1. **Research before making.** No 2D art, no 3D model, no voice line for a character until its research sheet below is verified against sources (primary texts / museum / nation-or-community sources first, encyclopaedias second, pop summaries never alone).
2. **Canonical form as exactly as possible.** Sheet fields per character: sources · canonical appearance · body/head/limbs · clothing · weapons · symbols · colours · variants · sacred/respectful limits · must-not-change.
3. **2D + 3D must match** each other *and* the sheet: same body/head/limbs, clothing, weapon, symbols, colours. Rarity scales drama/size only — never changes identity.
4. **QA gate (phase builders):** close-up screenshots (front / side / face / weapon-symbol) side-by-side vs sheet + source images. Fail = remodel, not recolour-only. Record chosen variant; never mix variants in one model.
5. **Consultation-gated cards** (marked PROVISIONAL / EXCLUDED / consultant-gated) must not be built until permission/consultant sign-off is recorded in the sheet. Some may be replaced or withdrawn — that is a correct outcome, not a failure.
6. Scripts: real language/script only, checked (hieroglyphs, cuneiform, hanzi, Tifinagh, kente/tapa patterns, tā moko, peʻa, sacred drum designs — never decorative copies). Diacritics/macrons/ʻokina are part of the name.

**Honest status of sheets:** sheets here are *seeded canonical briefs* grounded in the sources listed per mythology (web research done for lesser-known traditions, cited below), not a substitute for the builder's close-up verification in step 4. A sheet-seeded card is **not** build-ready until verified.

## Families & overlap rules (no duplicate cards)

- **Ancient Near East family:** Mesopotamian = Gilgamesh epic hub (heroes/monsters) · Sumerian = Inanna/Enki layer · Akkadian/Babylonian = Marduk/Ishtar · Assyrian = Ashur/Nineveh · Hurrian = Kumarbi cycle (Teshub) · Hittite = Tarhunna/Arinna state cult · Ugaritic = Baal Cycle (El/Anat/Baal) · Canaanite/Phoenician = Tyre/Sidon/Carthage (Melqart/Tanit). Linked forms (Inanna↔Ishtar, Teshub↔Tarhunna) are cross-referenced, allocated once per set, never duplicate summons.
- **Polynesian family:** Polynesian = voyaging-ancestor hub (Māui/Hina/Tinirau) · Māori / Hawaiian / Samoan-Tongan = local atua/akua with local names, language, consultation. Māui appears as hub card + Māori local-form card with distinct epithet/art/sheet.
- **Classical Mediterranean:** Greek / Roman / Etruscan distinct — Roman is civic/household religion, not Greek copies; Etruscan identifications flagged as approximations.
- **Native American / Aboriginal Australian / Papuan-Melanesian:** not single mythologies. Every card is nation/people-labelled, provisional pending that nation's consultation; restricted/sacred content excluded.

## Phase plan

| Phase | Mythologies | Cards | Basis |
|---|---|---|---|
| 1 (building) | 11 | 88 | Greek done; Norse/Egyptian/Japanese/Hindu/Chinese/Aztec-Maya/Celtic/Mesopotamian/Slavic/Polynesian |
| 2 | 15 | 120 | Well-documented, feasible art/research, consultants identifiable |
| 3 | 18 | 144 | Fragmentary sources or deeper consultation/language work |
| 4 | 7 | 56 | Consultation-gated / restricted / highly diverse — permission first, may shrink |

- **Phase 1:** Greek, Norse, Egyptian, Japanese, Hindu, Chinese, Aztec & Maya, Celtic, Mesopotamian, Slavic, Polynesian
- **Phase 2:** Roman, Persian, Armenian, Finnish, Baltic, Inca, Yoruba, Korean, Thai, Vietnamese, Nusantara, Māori, Hawaiian, Sumerian, Akkadian / Babylonian
- **Phase 3:** Arab Pre-Islamic, Canaanite / Phoenician, Hittite, Caucasus, Hungarian, Basque, Etruscan, Mapuche, Guarani, Akan, Zulu, Ethiopian, Mongolian, Tibetan, Filipino, Samoan & Tongan, Assyrian, Ugaritic
- **Phase 4:** Sámi, Inuit, Native American, Berber / Amazigh, Aboriginal Australian, Papuan & Melanesian, Hurrian

## Summary table

| # | Set | Region | Family | Phase | Hero power (short) | Arena |
|---|---|---|---|---|---|---|
| 1 | Greek — Olympians & Heroes | Greece / Aegean | Classical Mediterranean | 1 | Olympian Judgement | Mount Olympus marble terraces above Aegean storm-sea |
| 2 | Norse — Aesir, Vanir & Ragnarök | Scandinavia / Iceland | Germanic | 1 | Ragnarök Clock | Yggdrasil roots over fjord, aurora and ash-fall |
| 3 | Egyptian — Gods of the Nile | Egypt / Nile Valley | Ancient Near East & Africa | 1 | Book of the Dead | Nile temple pylons, sphinx avenue, dawn over papyrus marsh |
| 4 | Japanese — Kami & Yokai | Japan | East Asia | 1 | Kami Blessing | Torii gate, cherry blossom, misty mountain shrine |
| 5 | Hindu — Devas & Epics | South Asia / India | South Asia | 1 | Dharma Wheel | Temple gopuram, lotus pond, Himalayan dawn |
| 6 | Chinese — Celestial Court & Legends | China | East Asia | 1 | Mandate of Heaven | Celestial palace clouds, jade terraces, pine and crane |
| 7 | Aztec & Maya — Mexica and Maya Worlds | Mesoamerica (Mexico / Guatemala / Yucatán) | Mesoamerica | 1 | Calendar Round | Tenochtitlan lake temple / Maya pyramid in jungle, cenote light |
| 8 | Celtic — Tuatha Dé Danann & Otherworld | Ireland / Wales / Scotland / Brittany | Celtic Europe | 1 | Otherworld Mist | Standing stones, misty green hills, salmon river |
| 9 | Mesopotamian — Epic of Gilgamesh World | Iraq / Tigris-Euphrates | Ancient Near East (family hub) | 1 | Tablet of Destinies | Ziggurat at dusk, cedar forest, lapis gates |
| 10 | Slavic — Gods of Thunder & Forest | Eastern Europe | Slavic Europe | 1 | Perun's Oak | Oak grove, wooden idol shrine, river bend at storm-light |
| 11 | Polynesian — Voyaging Ancestors (Central) | Central Polynesia / voyaging triangle | Polynesian (family hub) | 1 | Star Compass | Double-hulled voyaging canoe, star path over open ocean |
| 12 | Roman — Gods of the City & Empire | Italy / Roman world | Classical Mediterranean | 2 | SPQR Discipline | Forum marble, aqueduct, legion standards at dawn |
| 13 | Persian — Zoroastrian & Shahnameh Heroes | Iran / Persia | Iranian | 2 | Flame of Asha | Fire temple, cypress, Mount Damavand dawn |
| 14 | Arab Pre-Islamic — Gods of the Kaaba & Desert | Arabian Peninsula (pre-7th c.) | Arabian | 3 | Caravan of Stars | Desert caravan, standing stones, oasis at night |
| 15 | Canaanite / Phoenician — Gods of Tyre & Sidon | Levant coast / Phoenicia | Ancient Near East (family) | 3 | Purple of Tyre | Phoenician harbour, purple dye vats, cedar ships |
| 16 | Hittite — Thousand Gods of Hatti | Anatolia (Turkey) | Ancient Near East (family) | 3 | Thousand Gods | Hattusa lion gate, Yazilikaya rock reliefs, storm over plateau |
| 17 | Armenian — Gods of the Highlands | Armenian Highlands | Caucasus & Anatolia | 2 | Dragon-Slayer's Birth | Mount Ararat view, highland temple, apricot orchards |
| 18 | Caucasus — Nart Sagas | North Caucasus | Caucasus & Anatolia | 3 | Nart Feast | Elbrus/Kazbek peaks, stone towers, mountain feast hall |
| 19 | Finnish — Kalevala Singers | Finland / Karelia | Northern Europe | 2 | Song of Creation | Birch forest, lake, northern lights, Pohjola ice in distance |
| 20 | Baltic — Dievas, Perkūnas & Saulė | Lithuania / Latvia / Old Prussia | Northern Europe | 2 | Laima's Thread | Oak grove, amber coast, sun chariot over fields |
| 21 | Hungarian — Turul & World Tree | Hungary / Carpathian Basin | Central Europe | 3 | World Tree | World Tree Világfa, steppe, Danube bend, golden apples |
| 22 | Basque — Mari of Anboto | Basque Country (Spain/France) | Western Europe | 3 | Mari's Weather | Anboto cave peak, green Pyrenean valleys, cromlech stones |
| 23 | Etruscan — Gods of the Twelve Cities | Etruria (Tuscany, Italy) | Classical Mediterranean | 3 | Haruspicy | Tufa tombs, bronze mirrors, cypress hills |
| 24 | Sámi — Sun, Wind & Reindeer | Sápmi (Norway/Sweden/Finland/Russia) | Northern Europe | 4 | Beaivi's Return | Tundra, reindeer herd, aurora, lavvu silhouette (respectful, not costume) |
| 25 | Inuit — Sea Mother & Arctic Spirits | Inuit Nunangat / Arctic (Canada/Greenland/Alaska) | Arctic North America | 4 | Sedna's Gift | Sea ice, iceberg, qajaq, aurora over Arctic ocean |
| 26 | Native American — Named Nations (not one mythology) | North America — specific nations per card | Indigenous North America | 4 | Council of Nations | Landscape per card's nation — no generic 'plains' backdrop for all |
| 27 | Inca — Children of the Sun | Andes (Peru/Bolivia/Ecuador/Chile) | Andes | 2 | Ayni Reciprocity | Machu Picchu terraces, Andean peaks, golden sun disc |
| 28 | Mapuche — Pillan & Two Serpents | Wallmapu (Chile/Argentina) | Southern Cone | 3 | Balance of Serpents | Araucaria forest, volcano, Pacific coast, rewe (sacred — consultant-checked depiction) |
| 29 | Guarani — Tupã & Seven Monsters | Paraguay / Brazil / Argentina / Bolivia | South America | 3 | Land Without Evil | Atlantic forest, yerba mate grove, Iguazu mist |
| 30 | Yoruba — Orisha of Ife | Yorubaland (Nigeria/Benin/Togo) + diaspora | West Africa | 2 | Àṣẹ Flow | Ife bronze court, Osun river grove, thunder hills |
| 31 | Akan — Nyame, Asase Yaa & Anansi | Ghana / Côte d'Ivoire | West Africa | 3 | Anansi's Stories | Kente courtyard, rainforest, golden stool court (sacred — careful) |
| 32 | Zulu — Creator & Rain Princess | KwaZulu-Natal, South Africa | Southern Africa | 3 | Rain Princess Blessing | Drakensberg foothills, waterfall pool, reed bed dawn |
| 33 | Ethiopian — Aksum, Sheba & Highland Spirits | Ethiopia / Horn of Africa | East Africa | 3 | Ark Procession | Aksum stelae, Lalibela rock churches (respectful), Simien peaks |
| 34 | Berber / Amazigh — Anzar & Tanit | North Africa (Morocco/Algeria/Tunisia/Libya) | North Africa | 4 | Anzar's Rain | Atlas mountains, oasis, Carthage stelae, desert edge |
| 35 | Korean — Dangun, Sansin & Dokkaebi | Korea | East Asia | 2 | Mountain Spirit Blessing | Baekdu mountain, pine, tiger, hanok shrine |
| 36 | Mongolian — Eternal Blue Sky | Mongolia / steppe | Central Asia | 3 | Eternal Blue Sky | Steppe ger, sacred mountain ovoo (respectful), horse herd |
| 37 | Tibetan — Protectors & Epic of Gesar | Tibet / Himalayas | Himalayas | 3 | Wind Horse Blessing | Himalayan monastery (respectful exterior), prayer flags, snow peaks |
| 38 | Thai — Ramakien, Naga & Phi | Thailand | Southeast Asia | 2 | Merit Making | Wat temple spires, Chao Phraya river, lotus, naga stairs |
| 39 | Vietnamese — Dragon & Fairy Ancestors | Vietnam | Southeast Asia | 2 | Children of Dragon & Fairy | Ha Long Bay karsts, Red River delta, mountain temple |
| 40 | Filipino — Bathala, Diwata & Anito | Philippines (Tagalog focus, labelled) | Southeast Asia | 3 | Anito Blessing | Rice terraces, balete tree, island sea dawn |
| 41 | Nusantara — Dewata, Wayang & Archipelago Spirits | Indonesia / Malay Archipelago | Southeast Asia | 2 | Gotong Royong | Borobudur/Prambanan silhouette (respectful), volcano, rice terraces, sea |
| 42 | Aboriginal Australian — Dreaming (Consultation-Gated) | Australia — specific nations per card | Oceania | 4 | Country Cares | Landscape of specific nation only, no generic outback for all |
| 43 | Māori — Atua & Tāne | Aotearoa New Zealand | Polynesian (family) | 2 | Whakapapa | Wharenui carvings (consultant-checked, not copied), kauri forest, waka |
| 44 | Hawaiian — Akua of Fire, Sea & Hula | Hawaiʻi | Polynesian (family) | 2 | Pele's Lava | Kīlauea caldera, ʻōhiʻa lehua forest, ocean cliffs |
| 45 | Samoan & Tongan — Tagaloa & Nafanua | Samoa / Tonga | Polynesian (family) | 3 | Va Relationships | Fale, reef, volcanic island, tapa cloth |
| 46 | Papuan & Melanesian — Culture Heroes of Many Peoples | New Guinea / Solomon Islands / Vanuatu / Fiji | Melanesia | 4 | Culture Hero Twins | Sepik river, highlands, reef islands — specific people per card |
| 47 | Sumerian — First Cities & Inanna | Sumer (southern Iraq) | Ancient Near East (family) | 2 | Me Decrees | Eridu/Uruk ziggurat, marsh reeds, lapis and gold |
| 48 | Akkadian / Babylonian — Marduk & Ishtar | Babylon / Akkad (Iraq) | Ancient Near East (family) | 2 | Enuma Elish Order | Ishtar Gate blue bricks, Babylon processional way, Euphrates |
| 49 | Assyrian — Ashur & Empire of Nineveh | Assyria (northern Iraq) | Ancient Near East (family) | 3 | Siege Engine | Nineveh walls, lamassu gate, Tigris, relief panels |
| 50 | Hurrian — Kumarbi Cycle | Mitanni / northern Syria-Iraq | Ancient Near East (family) | 4 | Kingship in Heaven | Yazilikaya procession, mountain Kumme, storm clouds |
| 51 | Ugaritic — Baal Cycle of Ras Shamra | Ugarit (Syrian coast) | Ancient Near East (family) | 3 | Baal's Rain | Mount Zaphon palace, cedar, Mediterranean storm |

## Respectful-treatment notes (summary)

- Living religions/cultures (Hindu, Tibetan Buddhist, Thai, Nusantara/Bali, Yoruba/Ifa, Akan, Zulu, Māori, Hawaiian, Samoan/Tongan, Sámi, Inuit, Mapuche, Guarani, Mongolian, Korean musok, Filipino Indigenous, Aboriginal nations, Native nations, Papuan/Melanesian peoples): dignified epithets, no deity-as-joke/villain, no sacred object/rite as loot or SFX imitation, consultant review before release.
- Sacred/restricted exclusions are built into rosters (e.g. Wandjina excluded pending Worrorra permission; Golden Stool, kultrun, bulul, opon Ifa, prayer wheel/flags, Faravahar, khachkar, Ark — all consultant-gated or replaceable).
- Pre-Islamic Arab set: historical framing, scholar review, no depiction of Prophet/Islamic sacred sites. Persian: Ahura Mazda/sacred fire supreme dignity. Hindu: no degrading defeat poses for supreme forms.
- No generic stereotypes: no leprechaun, tiki, 'witch doctor', generic headdress/tipi, copied tā moko/peʻa/dot-painting/kente patterns.

## Sources — lesser-known traditions (web research, accessed for this catalogue)

- Finnish/Kalevala: https://tietava.finlit.fi/en/kalevala/what-is-the-kalevala-and-who-are-the-characters-whose-adventures-we-can-read-about-in-it/
- Baltic: https://www.Britannica.com/summary/Baltic-religion
- Baltic: https://the-epoch-institute.org/mythology/baltic-mythology
- Hungarian: https://en.wikipedia.org/wiki/Hungarian_mythology
- Basque: https://the-epoch-institute.org/mythology/basque-mythology
- Basque: https://nabasque.eus/mythology.html
- Armenian: https://en.wikipedia.org/wiki/Armenian_mythology
- Caucasus/Nart: https://en.wikipedia.org/wiki/Nart_saga
- Caucasus/Nart: https://circassianapp.com/blog/nart-sagas
- Hittite/Hurrian: https://the-epoch-institute.org/mythology/hittite-and-hurrian-mythology
- Hurrian: https://ancient-philosophia.org/myths/teshub-kumarbi/
- Ugaritic/Canaanite: https://the-epoch-institute.org/mythology/canaanite-and-ugaritic-mythology
- Ugaritic: https://hermetism.org/encyclopedia/ugaritic-west-semitic-religion/
- Mapuche: https://the-epoch-institute.org/culture/mapuche
- Mapuche: https://en.wikipedia.org/wiki/Ten_Ten-Vilu
- Guarani: https://en.wikipedia.org/wiki/Guarani_mythology
- Guarani: https://the-epoch-institute.org/mythology/mythologies-of-south-america
- Akan: https://en.wikipedia.org/wiki/Akan_religion
- Akan: https://the-epoch-institute.org/mythology/akan-mythology
- Zulu: https://hcemagazine.com/african-mythology-gods-and-monsters/
- Berber/Amazigh: https://en.wikipedia.org/wiki/Ancient_Berber_religion
- Mongolian: https://mythologies.wiki/mythology/mongolian/
- Mongolian: https://travelnhistory.com/legends/mongolian-mythology/
- Vietnamese: http://vietnamwar.lib.umb.edu/country/docs/OriginPeopleLand.html
- Filipino: https://www.edgepedia.org/philippine-mythology
- Papuan/Melanesian: https://the-epoch-institute.org/mythology/melanesian-and-micronesian-mythology
- Sámi: https://en.wikipedia.org/wiki/Sámi_shamanism
- Inuit: https://the-epoch-institute.org/mythology/inuit-mythology
- Inuit: https://en.wikipedia.org/wiki/Inuit_spiritual_beliefs

Per-mythology primary/canonical sources are listed in each section and in every card's research sheet. Web sources above ground names/forms for lesser-known sets; builders must still verify close-up per Gun rule.

---

## 1. Greek — Olympians & Heroes — Phase 1

- **Region:** Greece / Aegean · **Family:** Classical Mediterranean
- **Hero power:** Olympian Judgement: deal 1 to a lane, gain Shield if a Legendary is present
- **Arena:** Mount Olympus marble terraces above Aegean storm-sea
- **Voice profile:** Resonant theatrical baritone/alto, epithet-first lines, lyre+thunder bed
- **Cross-myth fusion:** Zeus + Thor (Norse) = Sky-Father Tempest, double thunderbolt-hammer
- **Respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Hoplite of the Phalanx | `greek-hoplite-of-the-phalanx` |
| Common | Unit | Siren of the Rocks | `greek-siren-of-the-rocks` |
| Rare | Unit | Pegasus | `greek-pegasus` |
| Rare | Spell | Olympian Lightning | `greek-olympian-lightning` |
| Epic | Unit | Heracles | `greek-heracles` |
| Epic | Artefact | Aegis of Athena | `greek-aegis-of-athena` |
| Legendary | Unit | Athena | `greek-athena` |
| Legendary | Unit | Zeus | `greek-zeus` |

### Research sheets (per character — verify before making)

#### Hoplite of the Phalanx (Common Unit) `greek-hoplite-of-the-phalanx`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece
- **Canonical appearance:** adult human warrior, crested Corinthian helmet, muscular limbs; bronze cuirass, red cloak, greaves
- **Body/head/limbs:** adult human warrior, crested Corinthian helmet, muscular limbs
- **Clothing:** bronze cuirass, red cloak, greaves
- **Weapons:** round aspis shield, long dory spear
- **Symbols:** round aspis shield, long dory spear
- **Colours:** bronze, crimson, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Must-not-change:** Keep exactly: adult human warrior, crested Corinthian helmet, muscular limbs; signature: round aspis shield, long dory spear; palette: bronze, crimson, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Siren of the Rocks (Common Unit) `greek-siren-of-the-rocks`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece
- **Canonical appearance:** woman head/torso, bird wings and taloned legs (archaic form); feathered mantle, no modern mermaid tail
- **Body/head/limbs:** woman head/torso, bird wings and taloned legs (archaic form)
- **Clothing:** feathered mantle, no modern mermaid tail
- **Weapons:** lyre, beckoning song waves
- **Symbols:** lyre, beckoning song waves
- **Colours:** sea-teal, gold, bone
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Must-not-change:** Keep exactly: woman head/torso, bird wings and taloned legs (archaic form); signature: lyre, beckoning song waves; palette: sea-teal, gold, bone. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Pegasus (Rare Unit) `greek-pegasus`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece
- **Canonical appearance:** white winged horse, feathered wings from shoulders, four equine legs; none; gold bridle in some variants
- **Body/head/limbs:** white winged horse, feathered wings from shoulders, four equine legs
- **Clothing:** none; gold bridle in some variants
- **Weapons:** hooves striking spring, star mark
- **Symbols:** hooves striking spring, star mark
- **Colours:** white, silver, sky-blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Must-not-change:** Keep exactly: white winged horse, feathered wings from shoulders, four equine legs; signature: hooves striking spring, star mark; palette: white, silver, sky-blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Olympian Lightning (Rare Spell) `greek-olympian-lightning`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece
- **Canonical appearance:** forked thunderbolt descending from storm cloud, no character body; n/a — energy effect
- **Body/head/limbs:** forked thunderbolt descending from storm cloud, no character body
- **Clothing:** n/a — energy effect
- **Weapons:** thunderbolt, eagle silhouette
- **Symbols:** thunderbolt, eagle silhouette
- **Colours:** electric white, gold, storm grey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Must-not-change:** Keep exactly: forked thunderbolt descending from storm cloud, no character body; signature: thunderbolt, eagle silhouette; palette: electric white, gold, storm grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Heracles (Epic Unit) `greek-heracles`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece
- **Canonical appearance:** powerfully muscled bearded hero, lion head as hood; Nemean lion skin over shoulder, bare chest
- **Body/head/limbs:** powerfully muscled bearded hero, lion head as hood
- **Clothing:** Nemean lion skin over shoulder, bare chest
- **Weapons:** olive-wood club, bow
- **Symbols:** olive-wood club, bow
- **Colours:** lion tawny, bronze, deep red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Must-not-change:** Keep exactly: powerfully muscled bearded hero, lion head as hood; signature: olive-wood club, bow; palette: lion tawny, bronze, deep red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Aegis of Athena (Epic Artefact) `greek-aegis-of-athena`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece
- **Canonical appearance:** round/oval shield bearing Gorgoneion face, serpent fringe; n/a — artefact
- **Body/head/limbs:** round/oval shield bearing Gorgoneion face, serpent fringe
- **Clothing:** n/a — artefact
- **Weapons:** Gorgon head, snakes, owl mark
- **Symbols:** Gorgon head, snakes, owl mark
- **Colours:** bronze, ivory, dark teal
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Must-not-change:** Keep exactly: round/oval shield bearing Gorgoneion face, serpent fringe; signature: Gorgon head, snakes, owl mark; palette: bronze, ivory, dark teal. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Athena (Legendary Unit) `greek-athena`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece
- **Canonical appearance:** tall goddess, calm face, long hair under Corinthian helmet pushed up; peplos, aegis breastplate
- **Body/head/limbs:** tall goddess, calm face, long hair under Corinthian helmet pushed up
- **Clothing:** peplos, aegis breastplate
- **Weapons:** spear, shield, owl companion
- **Symbols:** spear, shield, owl companion
- **Colours:** white, gold, olive
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Must-not-change:** Keep exactly: tall goddess, calm face, long hair under Corinthian helmet pushed up; signature: spear, shield, owl companion; palette: white, gold, olive. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Zeus (Legendary Unit) `greek-zeus`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece
- **Canonical appearance:** mature bearded sky king, broad torso, commanding stance; himation over one shoulder, laurel/oak wreath
- **Body/head/limbs:** mature bearded sky king, broad torso, commanding stance
- **Clothing:** himation over one shoulder, laurel/oak wreath
- **Weapons:** forked thunderbolt, eagle, sceptre
- **Symbols:** forked thunderbolt, eagle, sceptre
- **Colours:** white, gold, storm blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.
- **Must-not-change:** Keep exactly: mature bearded sky king, broad torso, commanding stance; signature: forked thunderbolt, eagle, sceptre; palette: white, gold, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 2. Norse — Aesir, Vanir & Ragnarök — Phase 1

- **Region:** Scandinavia / Iceland · **Family:** Germanic
- **Hero power:** Ragnarök Clock: each turn a doom counter; at 3, all units gain Enrage
- **Arena:** Yggdrasil roots over fjord, aurora and ash-fall
- **Voice profile:** Gravelly saga cadence, kennings, war-horn and raven cries
- **Cross-myth fusion:** Thor + Perkūnas (Baltic) = Oak-Thunder Charioteer
- **Respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Einherjar Spearman | `norse-einherjar-spearman` |
| Common | Unit | Huginn & Muninn | `norse-huginn-muninn` |
| Rare | Unit | Valkyrie | `norse-valkyrie` |
| Rare | Spell | Seiðr Thread | `norse-seir-thread` |
| Epic | Unit | Fenrir | `norse-fenrir` |
| Epic | Artefact | Mjölnir | `norse-mjolnir` |
| Legendary | Unit | Freya | `norse-freya` |
| Legendary | Unit | Thor | `norse-thor` |

### Research sheets (per character — verify before making)

#### Einherjar Spearman (Common Unit) `norse-einherjar-spearman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones
- **Canonical appearance:** human warrior, bearded, round shield arm; mail shirt, wool cloak, conical helmet
- **Body/head/limbs:** human warrior, bearded, round shield arm
- **Clothing:** mail shirt, wool cloak, conical helmet
- **Weapons:** spear, round painted shield
- **Symbols:** spear, round painted shield
- **Colours:** iron, undyed wool, red/white shield
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Must-not-change:** Keep exactly: human warrior, bearded, round shield arm; signature: spear, round painted shield; palette: iron, undyed wool, red/white shield. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Huginn & Muninn (Common Unit) `norse-huginn-muninn`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones
- **Canonical appearance:** two black ravens, sharp beaks, spread wings; none
- **Body/head/limbs:** two black ravens, sharp beaks, spread wings
- **Clothing:** none
- **Weapons:** thought/memory wing runes (subtle)
- **Symbols:** thought/memory wing runes (subtle)
- **Colours:** black, iridescent blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Must-not-change:** Keep exactly: two black ravens, sharp beaks, spread wings; signature: thought/memory wing runes (subtle); palette: black, iridescent blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Valkyrie (Rare Unit) `norse-valkyrie`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones
- **Canonical appearance:** armoured woman warrior, long braided hair, feather cloak in some variants; mail, cloak, helmet (winged helmet is modern opera — avoid as canonical)
- **Body/head/limbs:** armoured woman warrior, long braided hair, feather cloak in some variants
- **Clothing:** mail, cloak, helmet (winged helmet is modern opera — avoid as canonical)
- **Weapons:** spear, shield, horse optional
- **Symbols:** spear, shield, horse optional
- **Colours:** steel, white, blood-red accent
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Must-not-change:** Keep exactly: armoured woman warrior, long braided hair, feather cloak in some variants; signature: spear, shield, horse optional; palette: steel, white, blood-red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Seiðr Thread (Rare Spell) `norse-seir-thread`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones
- **Canonical appearance:** glowing fate threads on distaff/spindle, no body; n/a
- **Body/head/limbs:** glowing fate threads on distaff/spindle, no body
- **Clothing:** n/a
- **Weapons:** distaff, spindle, thread web
- **Symbols:** distaff, spindle, thread web
- **Colours:** pale gold, ash grey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Must-not-change:** Keep exactly: glowing fate threads on distaff/spindle, no body; signature: distaff, spindle, thread web; palette: pale gold, ash grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Fenrir (Epic Unit) `norse-fenrir`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones
- **Canonical appearance:** colossal wolf, grey-black fur, bared fangs, chain-scarred legs; broken Gleipnir ribbon-chain
- **Body/head/limbs:** colossal wolf, grey-black fur, bared fangs, chain-scarred legs
- **Clothing:** broken Gleipnir ribbon-chain
- **Weapons:** jaws, broken fetter
- **Symbols:** jaws, broken fetter
- **Colours:** ash grey, black, silver
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Must-not-change:** Keep exactly: colossal wolf, grey-black fur, bared fangs, chain-scarred legs; signature: jaws, broken fetter; palette: ash grey, black, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mjölnir (Epic Artefact) `norse-mjolnir`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones
- **Canonical appearance:** short-handled hammer, blocky head, leather loop; n/a
- **Body/head/limbs:** short-handled hammer, blocky head, leather loop
- **Clothing:** n/a
- **Weapons:** hammer, lightning, goat motif
- **Symbols:** hammer, lightning, goat motif
- **Colours:** iron, bronze, lightning white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Must-not-change:** Keep exactly: short-handled hammer, blocky head, leather loop; signature: hammer, lightning, goat motif; palette: iron, bronze, lightning white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Freya (Legendary Unit) `norse-freya`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones
- **Canonical appearance:** goddess, long hair, falcon-feather cloak; cloak, Brísingamen necklace
- **Body/head/limbs:** goddess, long hair, falcon-feather cloak
- **Clothing:** cloak, Brísingamen necklace
- **Weapons:** falcon cloak, cats/chariot optional
- **Symbols:** falcon cloak, cats/chariot optional
- **Colours:** gold, amber, falcon brown
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Must-not-change:** Keep exactly: goddess, long hair, falcon-feather cloak; signature: falcon cloak, cats/chariot optional; palette: gold, amber, falcon brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Thor (Legendary Unit) `norse-thor`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones
- **Canonical appearance:** red-bearded broad god, fierce eyes; tunic, iron gloves Járngreipr, Megingjörð belt
- **Body/head/limbs:** red-bearded broad god, fierce eyes
- **Clothing:** tunic, iron gloves Járngreipr, Megingjörð belt
- **Weapons:** Mjölnir, goat chariot
- **Symbols:** Mjölnir, goat chariot
- **Colours:** red, iron, storm blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.
- **Must-not-change:** Keep exactly: red-bearded broad god, fierce eyes; signature: Mjölnir, goat chariot; palette: red, iron, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 3. Egyptian — Gods of the Nile — Phase 1

- **Region:** Egypt / Nile Valley · **Family:** Ancient Near East & Africa
- **Hero power:** Book of the Dead: revive a fallen unit as a blessed spirit once per match
- **Arena:** Nile temple pylons, sphinx avenue, dawn over papyrus marsh
- **Voice profile:** Measured temple chant, sistrum and deep drum, formal epithets
- **Cross-myth fusion:** Ra + Amaterasu (Japanese) = Twin Suns of Dawn
- **Respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Medjay Archer | `egyptian-medjay-archer` |
| Common | Unit | Scarab of Khepri | `egyptian-scarab-of-khepri` |
| Rare | Unit | Anubis | `egyptian-anubis` |
| Rare | Spell | Flood of the Nile | `egyptian-flood-of-the-nile` |
| Epic | Unit | Bastet | `egyptian-bastet` |
| Epic | Artefact | Eye of Horus | `egyptian-eye-of-horus` |
| Legendary | Unit | Isis | `egyptian-isis` |
| Legendary | Unit | Ra | `egyptian-ra` |

### Research sheets (per character — verify before making)

#### Medjay Archer (Common Unit) `egyptian-medjay-archer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only
- **Canonical appearance:** lean human archer, dark skin, shaved/short hair; white shendyt kilt, broad collar
- **Body/head/limbs:** lean human archer, dark skin, shaved/short hair
- **Clothing:** white shendyt kilt, broad collar
- **Weapons:** composite bow, quiver
- **Symbols:** composite bow, quiver
- **Colours:** white linen, gold, turquoise
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Must-not-change:** Keep exactly: lean human archer, dark skin, shaved/short hair; signature: composite bow, quiver; palette: white linen, gold, turquoise. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Scarab of Khepri (Common Unit) `egyptian-scarab-of-khepri`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only
- **Canonical appearance:** large scarab beetle, wing cases, six legs pushing sun disc; none
- **Body/head/limbs:** large scarab beetle, wing cases, six legs pushing sun disc
- **Clothing:** none
- **Weapons:** sun disc, dung ball as sun symbol
- **Symbols:** sun disc, dung ball as sun symbol
- **Colours:** lapis, turquoise, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Must-not-change:** Keep exactly: large scarab beetle, wing cases, six legs pushing sun disc; signature: sun disc, dung ball as sun symbol; palette: lapis, turquoise, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Anubis (Rare Unit) `egyptian-anubis`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only
- **Canonical appearance:** man body, black jackal head with tall ears, long snout; shendyt, broad collar, armlets
- **Body/head/limbs:** man body, black jackal head with tall ears, long snout
- **Clothing:** shendyt, broad collar, armlets
- **Weapons:** was-sceptre, flail
- **Symbols:** was-sceptre, flail
- **Colours:** black, gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Must-not-change:** Keep exactly: man body, black jackal head with tall ears, long snout; signature: was-sceptre, flail; palette: black, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Flood of the Nile (Rare Spell) `egyptian-flood-of-the-nile`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only
- **Canonical appearance:** rising green-blue floodwater with papyrus and lotus, no body; n/a
- **Body/head/limbs:** rising green-blue floodwater with papyrus and lotus, no body
- **Clothing:** n/a
- **Weapons:** inundation wave, ankh droplets
- **Symbols:** inundation wave, ankh droplets
- **Colours:** Nile green, lapis, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Must-not-change:** Keep exactly: rising green-blue floodwater with papyrus and lotus, no body; signature: inundation wave, ankh droplets; palette: Nile green, lapis, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Bastet (Epic Unit) `egyptian-bastet`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only
- **Canonical appearance:** woman body, cat head (or full cat variant), elegant limbs; tight dress, broad collar, earrings
- **Body/head/limbs:** woman body, cat head (or full cat variant), elegant limbs
- **Clothing:** tight dress, broad collar, earrings
- **Weapons:** sistrum, aegis shield
- **Symbols:** sistrum, aegis shield
- **Colours:** gold, black, carnelian
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Must-not-change:** Keep exactly: woman body, cat head (or full cat variant), elegant limbs; signature: sistrum, aegis shield; palette: gold, black, carnelian. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Eye of Horus (Epic Artefact) `egyptian-eye-of-horus`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only
- **Canonical appearance:** stylised falcon eye with brow and spiral cheek mark; n/a
- **Body/head/limbs:** stylised falcon eye with brow and spiral cheek mark
- **Clothing:** n/a
- **Weapons:** wedjat eye, protection
- **Symbols:** wedjat eye, protection
- **Colours:** lapis, gold, black
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Must-not-change:** Keep exactly: stylised falcon eye with brow and spiral cheek mark; signature: wedjat eye, protection; palette: lapis, gold, black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Isis (Legendary Unit) `egyptian-isis`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only
- **Canonical appearance:** goddess, long hair, throne hieroglyph crown or cow horns+sun disc variant; sheath dress, broad collar, winged arms variant
- **Body/head/limbs:** goddess, long hair, throne hieroglyph crown or cow horns+sun disc variant
- **Clothing:** sheath dress, broad collar, winged arms variant
- **Weapons:** ankh, wings, throne sign
- **Symbols:** ankh, wings, throne sign
- **Colours:** white, gold, lapis
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Must-not-change:** Keep exactly: goddess, long hair, throne hieroglyph crown or cow horns+sun disc variant; signature: ankh, wings, throne sign; palette: white, gold, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ra (Legendary Unit) `egyptian-ra`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only
- **Canonical appearance:** man body, falcon head, sun disc encircled by uraeus serpent; shendyt, broad collar
- **Body/head/limbs:** man body, falcon head, sun disc encircled by uraeus serpent
- **Clothing:** shendyt, broad collar
- **Weapons:** was-sceptre, ankh, solar barque
- **Symbols:** was-sceptre, ankh, solar barque
- **Colours:** gold, red sun, lapis
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.
- **Must-not-change:** Keep exactly: man body, falcon head, sun disc encircled by uraeus serpent; signature: was-sceptre, ankh, solar barque; palette: gold, red sun, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 4. Japanese — Kami & Yokai — Phase 1

- **Region:** Japan · **Family:** East Asia
- **Hero power:** Kami Blessing: cleanse a lane and heal units standing in shrine light
- **Arena:** Torii gate, cherry blossom, misty mountain shrine
- **Voice profile:** Soft formal Japanese-inflected delivery, koto/shakuhachi, seasonal imagery
- **Cross-myth fusion:** Amaterasu + Ra (Egyptian) = Dawn Sovereign
- **Respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Kitsune Messenger | `japanese-kitsune-messenger` |
| Common | Unit | Tanuki Trickster | `japanese-tanuki-trickster` |
| Rare | Unit | Tengu of the Mountain | `japanese-tengu-of-the-mountain` |
| Rare | Spell | Purifying Rain | `japanese-purifying-rain` |
| Epic | Unit | Raijin | `japanese-raijin` |
| Epic | Artefact | Kusanagi Sword | `japanese-kusanagi-sword` |
| Legendary | Unit | Inari | `japanese-inari` |
| Legendary | Unit | Amaterasu | `japanese-amaterasu` |

### Research sheets (per character — verify before making)

#### Kitsune Messenger (Common Unit) `japanese-kitsune-messenger`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography
- **Canonical appearance:** fox with multiple tails (up to nine for elder), sharp ears; red votive bib (yodarekake) variant
- **Body/head/limbs:** fox with multiple tails (up to nine for elder), sharp ears
- **Clothing:** red votive bib (yodarekake) variant
- **Weapons:** foxfire orbs, key/scroll variant
- **Symbols:** foxfire orbs, key/scroll variant
- **Colours:** white/red, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Must-not-change:** Keep exactly: fox with multiple tails (up to nine for elder), sharp ears; signature: foxfire orbs, key/scroll variant; palette: white/red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tanuki Trickster (Common Unit) `japanese-tanuki-trickster`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography
- **Canonical appearance:** round raccoon-dog, belly drum, leaf on head; straw hat variant
- **Body/head/limbs:** round raccoon-dog, belly drum, leaf on head
- **Clothing:** straw hat variant
- **Weapons:** sake flask, leaf transformation
- **Symbols:** sake flask, leaf transformation
- **Colours:** brown, cream, green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Must-not-change:** Keep exactly: round raccoon-dog, belly drum, leaf on head; signature: sake flask, leaf transformation; palette: brown, cream, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tengu of the Mountain (Rare Unit) `japanese-tengu-of-the-mountain`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography
- **Canonical appearance:** humanoid, long nose (daitengu) or crow beak (karasu), feather wings; yamabushi robe, tokin cap, geta
- **Body/head/limbs:** humanoid, long nose (daitengu) or crow beak (karasu), feather wings
- **Clothing:** yamabushi robe, tokin cap, geta
- **Weapons:** feather fan hauchiwa, shakujo staff
- **Symbols:** feather fan hauchiwa, shakujo staff
- **Colours:** red face, indigo, black feathers
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Must-not-change:** Keep exactly: humanoid, long nose (daitengu) or crow beak (karasu), feather wings; signature: feather fan hauchiwa, shakujo staff; palette: red face, indigo, black feathers. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Purifying Rain (Rare Spell) `japanese-purifying-rain`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography
- **Canonical appearance:** gentle rain through torii, shide paper streamers, no body; n/a
- **Body/head/limbs:** gentle rain through torii, shide paper streamers, no body
- **Clothing:** n/a
- **Weapons:** shide, sacred rope shimenawa
- **Symbols:** shide, sacred rope shimenawa
- **Colours:** white, vermilion, rain blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Must-not-change:** Keep exactly: gentle rain through torii, shide paper streamers, no body; signature: shide, sacred rope shimenawa; palette: white, vermilion, rain blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Raijin (Epic Unit) `japanese-raijin`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography
- **Canonical appearance:** muscular oni-like god, wild hair, drums in ring behind back; tiger-skin loincloth variant
- **Body/head/limbs:** muscular oni-like god, wild hair, drums in ring behind back
- **Clothing:** tiger-skin loincloth variant
- **Weapons:** drumsticks, taiko ring, lightning
- **Symbols:** drumsticks, taiko ring, lightning
- **Colours:** red skin, gold drums, storm grey
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Must-not-change:** Keep exactly: muscular oni-like god, wild hair, drums in ring behind back; signature: drumsticks, taiko ring, lightning; palette: red skin, gold drums, storm grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kusanagi Sword (Epic Artefact) `japanese-kusanagi-sword`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography
- **Canonical appearance:** straight double-edged ancient sword, plain sacred mounting; n/a — imperial regalia reference: stylised, never loot framing
- **Body/head/limbs:** straight double-edged ancient sword, plain sacred mounting
- **Clothing:** n/a — imperial regalia reference: stylised, never loot framing
- **Weapons:** sword, grass-cutting wind
- **Symbols:** sword, grass-cutting wind
- **Colours:** steel, white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Must-not-change:** Keep exactly: straight double-edged ancient sword, plain sacred mounting; signature: sword, grass-cutting wind; palette: steel, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Inari (Legendary Unit) `japanese-inari`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography
- **Canonical appearance:** androgynous kami or elder/fox variants — choose one documented form per sheet; court/shrine robes, white fox attendants
- **Body/head/limbs:** androgynous kami or elder/fox variants — choose one documented form per sheet
- **Clothing:** court/shrine robes, white fox attendants
- **Weapons:** rice sheaf, key, foxes
- **Symbols:** rice sheaf, key, foxes
- **Colours:** white, vermilion, rice gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Must-not-change:** Keep exactly: androgynous kami or elder/fox variants — choose one documented form per sheet; signature: rice sheaf, key, foxes; palette: white, vermilion, rice gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Amaterasu (Legendary Unit) `japanese-amaterasu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography
- **Canonical appearance:** radiant sun goddess, long black hair, serene face; white/red shrine maiden-inspired court robes (dignified)
- **Body/head/limbs:** radiant sun goddess, long black hair, serene face
- **Clothing:** white/red shrine maiden-inspired court robes (dignified)
- **Weapons:** mirror Yata, magatama jewels, sun rays
- **Symbols:** mirror Yata, magatama jewels, sun rays
- **Colours:** white, gold, vermilion
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.
- **Must-not-change:** Keep exactly: radiant sun goddess, long black hair, serene face; signature: mirror Yata, magatama jewels, sun rays; palette: white, gold, vermilion. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 5. Hindu — Devas & Epics — Phase 1

- **Region:** South Asia / India · **Family:** South Asia
- **Hero power:** Dharma Wheel: balance the board — weakest friendly unit gains strength of strongest
- **Arena:** Temple gopuram, lotus pond, Himalayan dawn
- **Voice profile:** Reverent, Sanskrit epithets pronounced carefully, veena/tabla/temple bell; never comic accent
- **Cross-myth fusion:** Vishnu + Odin (Norse) = Preserver of Worlds (consultation-gated fusion)
- **Respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Vanara Scout | `hindu-vanara-scout` |
| Common | Unit | Naga Guardian | `hindu-naga-guardian` |
| Rare | Unit | Hanuman | `hindu-hanuman` |
| Rare | Spell | Monsoon Blessing | `hindu-monsoon-blessing` |
| Epic | Unit | Durga | `hindu-durga` |
| Epic | Artefact | Sudarshana Chakra | `hindu-sudarshana-chakra` |
| Legendary | Unit | Arjuna | `hindu-arjuna` |
| Legendary | Unit | Vishnu | `hindu-vishnu` |

### Research sheets (per character — verify before making)

#### Vanara Scout (Common Unit) `hindu-vanara-scout`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)
- **Canonical appearance:** monkey warrior, long tail, agile limbs, expressive face; simple dhoti, sacred thread variant
- **Body/head/limbs:** monkey warrior, long tail, agile limbs, expressive face
- **Clothing:** simple dhoti, sacred thread variant
- **Weapons:** mace/gada small, banner
- **Symbols:** mace/gada small, banner
- **Colours:** brown/grey fur, saffron
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Must-not-change:** Keep exactly: monkey warrior, long tail, agile limbs, expressive face; signature: mace/gada small, banner; palette: brown/grey fur, saffron. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Naga Guardian (Common Unit) `hindu-naga-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)
- **Canonical appearance:** serpent body, cobra hood(s), human torso variant in some traditions; jewels, sacred thread variant
- **Body/head/limbs:** serpent body, cobra hood(s), human torso variant in some traditions
- **Clothing:** jewels, sacred thread variant
- **Weapons:** hood canopy, jewel
- **Symbols:** hood canopy, jewel
- **Colours:** emerald, gold, ruby
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Must-not-change:** Keep exactly: serpent body, cobra hood(s), human torso variant in some traditions; signature: hood canopy, jewel; palette: emerald, gold, ruby. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hanuman (Rare Unit) `hindu-hanuman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)
- **Canonical appearance:** powerful vanara, long tail, devoted expression; dhoti, sacred thread, tilak
- **Body/head/limbs:** powerful vanara, long tail, devoted expression
- **Clothing:** dhoti, sacred thread, tilak
- **Weapons:** gada mace, mountain herb variant
- **Symbols:** gada mace, mountain herb variant
- **Colours:** golden-brown, saffron, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Must-not-change:** Keep exactly: powerful vanara, long tail, devoted expression; signature: gada mace, mountain herb variant; palette: golden-brown, saffron, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Monsoon Blessing (Rare Spell) `hindu-monsoon-blessing`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)
- **Canonical appearance:** monsoon rain over lotus and temple lamps, no body; n/a
- **Body/head/limbs:** monsoon rain over lotus and temple lamps, no body
- **Clothing:** n/a
- **Weapons:** lotus, rain, diya lamps
- **Symbols:** lotus, rain, diya lamps
- **Colours:** deep blue, lotus pink, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Must-not-change:** Keep exactly: monsoon rain over lotus and temple lamps, no body; signature: lotus, rain, diya lamps; palette: deep blue, lotus pink, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Durga (Epic Unit) `hindu-durga`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)
- **Canonical appearance:** goddess with multiple arms (8/10), calm fierce face, lion/tiger mount; red sari, gold crown/jewellery
- **Body/head/limbs:** goddess with multiple arms (8/10), calm fierce face, lion/tiger mount
- **Clothing:** red sari, gold crown/jewellery
- **Weapons:** trishul, sword, bow, conch, chakra in hands
- **Symbols:** trishul, sword, bow, conch, chakra in hands
- **Colours:** red, gold, lion tawny
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Must-not-change:** Keep exactly: goddess with multiple arms (8/10), calm fierce face, lion/tiger mount; signature: trishul, sword, bow, conch, chakra in hands; palette: red, gold, lion tawny. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sudarshana Chakra (Epic Artefact) `hindu-sudarshana-chakra`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)
- **Canonical appearance:** spinning discus with serrated fiery rim; n/a
- **Body/head/limbs:** spinning discus with serrated fiery rim
- **Clothing:** n/a
- **Weapons:** chakra disc, flames
- **Symbols:** chakra disc, flames
- **Colours:** gold, white fire
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Must-not-change:** Keep exactly: spinning discus with serrated fiery rim; signature: chakra disc, flames; palette: gold, white fire. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Arjuna (Legendary Unit) `hindu-arjuna`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)
- **Canonical appearance:** heroic archer prince, youthful, focused gaze; royal dhoti, armour, crown/tiara
- **Body/head/limbs:** heroic archer prince, youthful, focused gaze
- **Clothing:** royal dhoti, armour, crown/tiara
- **Weapons:** Gandiva bow, quiver, chariot banner
- **Symbols:** Gandiva bow, quiver, chariot banner
- **Colours:** gold, deep blue, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Must-not-change:** Keep exactly: heroic archer prince, youthful, focused gaze; signature: Gandiva bow, quiver, chariot banner; palette: gold, deep blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Vishnu (Legendary Unit) `hindu-vishnu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)
- **Canonical appearance:** four-armed god, serene, dark blue skin in canonical iconography; yellow silk dhoti, crown, Vaijayanti garland, Kaustubha jewel
- **Body/head/limbs:** four-armed god, serene, dark blue skin in canonical iconography
- **Clothing:** yellow silk dhoti, crown, Vaijayanti garland, Kaustubha jewel
- **Weapons:** conch Panchajanya, chakra, gada, lotus
- **Symbols:** conch Panchajanya, chakra, gada, lotus
- **Colours:** deep blue, yellow gold, lotus pink
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.
- **Must-not-change:** Keep exactly: four-armed god, serene, dark blue skin in canonical iconography; signature: conch Panchajanya, chakra, gada, lotus; palette: deep blue, yellow gold, lotus pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 6. Chinese — Celestial Court & Legends — Phase 1

- **Region:** China · **Family:** East Asia
- **Hero power:** Mandate of Heaven: the leading player is taxed, the trailing player blessed
- **Arena:** Celestial palace clouds, jade terraces, pine and crane
- **Voice profile:** Formal court cadence, guzheng/erhu, four-character idiom flavour (checked)
- **Cross-myth fusion:** Sun Wukong + Hanuman (Hindu) = Monkey Kings of Two Heavens (consultation-gated)
- **Respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Terracotta Spearman | `chinese-terracotta-spearman` |
| Common | Unit | Jade Rabbit | `chinese-jade-rabbit` |
| Rare | Unit | Nezha | `chinese-nezha` |
| Rare | Spell | Talisman of Thunder | `chinese-talisman-of-thunder` |
| Epic | Unit | Sun Wukong | `chinese-sun-wukong` |
| Epic | Artefact | Ruyi Jingu Bang | `chinese-ruyi-jingu-bang` |
| Legendary | Unit | Guanyin | `chinese-guanyin` |
| Legendary | Unit | Jade Emperor | `chinese-jade-emperor` |

### Research sheets (per character — verify before making)

#### Terracotta Spearman (Common Unit) `chinese-terracotta-spearman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography
- **Canonical appearance:** clay soldier, topknot, stern face, armoured torso; lamellar armour over robe
- **Body/head/limbs:** clay soldier, topknot, stern face, armoured torso
- **Clothing:** lamellar armour over robe
- **Weapons:** spear, shield
- **Symbols:** spear, shield
- **Colours:** terracotta, dark bronze
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Must-not-change:** Keep exactly: clay soldier, topknot, stern face, armoured torso; signature: spear, shield; palette: terracotta, dark bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Jade Rabbit (Common Unit) `chinese-jade-rabbit`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography
- **Canonical appearance:** white rabbit upright, long ears; none; mortar beside
- **Body/head/limbs:** white rabbit upright, long ears
- **Clothing:** none; mortar beside
- **Weapons:** jade mortar and pestle, moon
- **Symbols:** jade mortar and pestle, moon
- **Colours:** white jade, pale green, moon silver
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Must-not-change:** Keep exactly: white rabbit upright, long ears; signature: jade mortar and pestle, moon; palette: white jade, pale green, moon silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Nezha (Rare Unit) `chinese-nezha`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography
- **Canonical appearance:** youthful deity, twin buns, fierce child-hero face; lotus-leaf skirt variant, red armillary sash
- **Body/head/limbs:** youthful deity, twin buns, fierce child-hero face
- **Clothing:** lotus-leaf skirt variant, red armillary sash
- **Weapons:** Fire-tipped Spear, Wind-Fire Wheels, Universe Ring
- **Symbols:** Fire-tipped Spear, Wind-Fire Wheels, Universe Ring
- **Colours:** red, gold, lotus green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Must-not-change:** Keep exactly: youthful deity, twin buns, fierce child-hero face; signature: Fire-tipped Spear, Wind-Fire Wheels, Universe Ring; palette: red, gold, lotus green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Talisman of Thunder (Rare Spell) `chinese-talisman-of-thunder`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography
- **Canonical appearance:** yellow talisman paper with checked seal script, lightning, no body; n/a
- **Body/head/limbs:** yellow talisman paper with checked seal script, lightning, no body
- **Clothing:** n/a
- **Weapons:** fu talisman (real characters, verified)
- **Symbols:** fu talisman (real characters, verified)
- **Colours:** talisman yellow, cinnabar red, ink black
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Must-not-change:** Keep exactly: yellow talisman paper with checked seal script, lightning, no body; signature: fu talisman (real characters, verified); palette: talisman yellow, cinnabar red, ink black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sun Wukong (Epic Unit) `chinese-sun-wukong`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography
- **Canonical appearance:** monkey king, golden eyes, tiger-skin skirt variant, tail; tiger skin, golden fillet headband
- **Body/head/limbs:** monkey king, golden eyes, tiger-skin skirt variant, tail
- **Clothing:** tiger skin, golden fillet headband
- **Weapons:** Ruyi Jingu Bang staff (size-changing)
- **Symbols:** Ruyi Jingu Bang staff (size-changing)
- **Colours:** golden brown, red, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Must-not-change:** Keep exactly: monkey king, golden eyes, tiger-skin skirt variant, tail; signature: Ruyi Jingu Bang staff (size-changing); palette: golden brown, red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ruyi Jingu Bang (Epic Artefact) `chinese-ruyi-jingu-bang`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography
- **Canonical appearance:** iron staff with gold bands at both ends; n/a
- **Body/head/limbs:** iron staff with gold bands at both ends
- **Clothing:** n/a
- **Weapons:** staff, sea-calming pillar motif
- **Symbols:** staff, sea-calming pillar motif
- **Colours:** black iron, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Must-not-change:** Keep exactly: iron staff with gold bands at both ends; signature: staff, sea-calming pillar motif; palette: black iron, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Guanyin (Legendary Unit) `chinese-guanyin`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography
- **Canonical appearance:** serene bodhisattva, gentle face, long earlobes; white flowing robes, crown with Amitabha image
- **Body/head/limbs:** serene bodhisattva, gentle face, long earlobes
- **Clothing:** white flowing robes, crown with Amitabha image
- **Weapons:** willow branch, vase of pure water, lotus
- **Symbols:** willow branch, vase of pure water, lotus
- **Colours:** white, pale gold, lotus pink
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Must-not-change:** Keep exactly: serene bodhisattva, gentle face, long earlobes; signature: willow branch, vase of pure water, lotus; palette: white, pale gold, lotus pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Jade Emperor (Legendary Unit) `chinese-jade-emperor`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography
- **Canonical appearance:** majestic bearded sovereign, solemn face; imperial robe, flat-topped mianguan crown with bead strings
- **Body/head/limbs:** majestic bearded sovereign, solemn face
- **Clothing:** imperial robe, flat-topped mianguan crown with bead strings
- **Weapons:** jade tablet hu, sceptre
- **Symbols:** jade tablet hu, sceptre
- **Colours:** jade green, imperial yellow, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.
- **Must-not-change:** Keep exactly: majestic bearded sovereign, solemn face; signature: jade tablet hu, sceptre; palette: jade green, imperial yellow, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 7. Aztec & Maya — Mexica and Maya Worlds — Phase 1

- **Region:** Mesoamerica (Mexico / Guatemala / Yucatán) · **Family:** Mesoamerica
- **Hero power:** Calendar Round: every 5th turn a festival surge empowers all units
- **Arena:** Tenochtitlan lake temple / Maya pyramid in jungle, cenote light
- **Voice profile:** Nahuatl/Yucatec Maya terms pronounced with care, conch, drum, ocarina; no 'human sacrifice' gore framing
- **Cross-myth fusion:** Quetzalcoatl + Kukulkan treated as related-but-distinct regional forms, not duplicates
- **Respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Eagle Warrior (Mexica) | `aztec-maya-eagle-warrior` |
| Common | Unit | Jaguar Warrior (Mexica) | `aztec-maya-jaguar-warrior` |
| Rare | Unit | Xolotl | `aztec-maya-xolotl` |
| Rare | Spell | Rain of Tlaloc | `aztec-maya-rain-of-tlaloc` |
| Epic | Unit | Ix Chel (Maya) | `aztec-maya-ix-chel` |
| Epic | Artefact | Calendar Stone | `aztec-maya-calendar-stone` |
| Legendary | Unit | Huitzilopochtli (Mexica) | `aztec-maya-huitzilopochtli` |
| Legendary | Unit | Kukulkan (Maya) | `aztec-maya-kukulkan` |

### Research sheets (per character — verify before making)

#### Eagle Warrior (Mexica) (Common Unit) `aztec-maya-eagle-warrior`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae
- **Canonical appearance:** warrior in eagle suit, beaked helmet head; feathered eagle costume, shield
- **Body/head/limbs:** warrior in eagle suit, beaked helmet head
- **Clothing:** feathered eagle costume, shield
- **Weapons:** macuahuitl (obsidian-edged club), shield
- **Symbols:** macuahuitl (obsidian-edged club), shield
- **Colours:** brown/gold feathers, obsidian black
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Must-not-change:** Keep exactly: warrior in eagle suit, beaked helmet head; signature: macuahuitl (obsidian-edged club), shield; palette: brown/gold feathers, obsidian black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Jaguar Warrior (Mexica) (Common Unit) `aztec-maya-jaguar-warrior`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae
- **Canonical appearance:** warrior in jaguar pelt suit, jaguar head helmet; spotted pelt, shield
- **Body/head/limbs:** warrior in jaguar pelt suit, jaguar head helmet
- **Clothing:** spotted pelt, shield
- **Weapons:** macuahuitl, shield
- **Symbols:** macuahuitl, shield
- **Colours:** jaguar gold/black spots
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Must-not-change:** Keep exactly: warrior in jaguar pelt suit, jaguar head helmet; signature: macuahuitl, shield; palette: jaguar gold/black spots. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Xolotl (Rare Unit) `aztec-maya-xolotl`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae
- **Canonical appearance:** dog-headed god, long ears, skeletal/eyeless variant in some codices; loincloth, ornaments
- **Body/head/limbs:** dog-headed god, long ears, skeletal/eyeless variant in some codices
- **Clothing:** loincloth, ornaments
- **Weapons:** lightning, ballgame motif
- **Symbols:** lightning, ballgame motif
- **Colours:** dark brown/black, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Must-not-change:** Keep exactly: dog-headed god, long ears, skeletal/eyeless variant in some codices; signature: lightning, ballgame motif; palette: dark brown/black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rain of Tlaloc (Rare Spell) `aztec-maya-rain-of-tlaloc`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae
- **Canonical appearance:** rain falling from Tlaloc mask clouds, maize sprouting, no body; n/a
- **Body/head/limbs:** rain falling from Tlaloc mask clouds, maize sprouting, no body
- **Clothing:** n/a
- **Weapons:** goggle eyes, fangs mask motif, rain drops
- **Symbols:** goggle eyes, fangs mask motif, rain drops
- **Colours:** turquoise, maize gold, rain blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Must-not-change:** Keep exactly: rain falling from Tlaloc mask clouds, maize sprouting, no body; signature: goggle eyes, fangs mask motif, rain drops; palette: turquoise, maize gold, rain blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ix Chel (Maya) (Epic Unit) `aztec-maya-ix-chel`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae
- **Canonical appearance:** elder/young goddess variants — choose documented form, weaving/rainbow associations; huipil-style garment (regional, checked)
- **Body/head/limbs:** elder/young goddess variants — choose documented form, weaving/rainbow associations
- **Clothing:** huipil-style garment (regional, checked)
- **Weapons:** loom, rainbow, water jar variant
- **Symbols:** loom, rainbow, water jar variant
- **Colours:** rainbow bands, white, jade
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Must-not-change:** Keep exactly: elder/young goddess variants — choose documented form, weaving/rainbow associations; signature: loom, rainbow, water jar variant; palette: rainbow bands, white, jade. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Calendar Stone (Epic Artefact) `aztec-maya-calendar-stone`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae
- **Canonical appearance:** carved circular Mexica calendar stone, central face, day signs ring; n/a
- **Body/head/limbs:** carved circular Mexica calendar stone, central face, day signs ring
- **Clothing:** n/a
- **Weapons:** sun stone carvings (accurate glyphs)
- **Symbols:** sun stone carvings (accurate glyphs)
- **Colours:** basalt grey, ochre, turquoise
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Must-not-change:** Keep exactly: carved circular Mexica calendar stone, central face, day signs ring; signature: sun stone carvings (accurate glyphs); palette: basalt grey, ochre, turquoise. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Huitzilopochtli (Mexica) (Legendary Unit) `aztec-maya-huitzilopochtli`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae
- **Canonical appearance:** warrior god, hummingbird feathers, blue face paint variant; feather headdress, shield
- **Body/head/limbs:** warrior god, hummingbird feathers, blue face paint variant
- **Clothing:** feather headdress, shield
- **Weapons:** Xiuhcoatl fire serpent weapon, shield
- **Symbols:** Xiuhcoatl fire serpent weapon, shield
- **Colours:** hummingbird teal, blue, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Must-not-change:** Keep exactly: warrior god, hummingbird feathers, blue face paint variant; signature: Xiuhcoatl fire serpent weapon, shield; palette: hummingbird teal, blue, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kukulkan (Maya) (Legendary Unit) `aztec-maya-kukulkan`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae
- **Canonical appearance:** feathered serpent, quetzal plumes, rattlesnake body; none
- **Body/head/limbs:** feathered serpent, quetzal plumes, rattlesnake body
- **Clothing:** none
- **Weapons:** feathered serpent, pyramid shadow motif
- **Symbols:** feathered serpent, pyramid shadow motif
- **Colours:** quetzal green, gold, jade
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.
- **Must-not-change:** Keep exactly: feathered serpent, quetzal plumes, rattlesnake body; signature: feathered serpent, pyramid shadow motif; palette: quetzal green, gold, jade. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 8. Celtic — Tuatha Dé Danann & Otherworld — Phase 1

- **Region:** Ireland / Wales / Scotland / Brittany · **Family:** Celtic Europe
- **Hero power:** Otherworld Mist: units phase — untargetable for a turn, then strike
- **Arena:** Standing stones, misty green hills, salmon river
- **Voice profile:** Irish/Welsh names pronounced carefully, harp and bodhrán, bardic epithets
- **Cross-myth fusion:** Cú Chulainn + Achilles (Greek) = Heroes of the Warp-Spasm & Heel
- **Respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Fianna Spearman | `celtic-fianna-spearman` |
| Common | Unit | Salmon of Knowledge | `celtic-salmon-of-knowledge` |
| Rare | Unit | Morrigan | `celtic-morrigan` |
| Rare | Spell | Mist of Annwn | `celtic-mist-of-annwn` |
| Epic | Unit | Cú Chulainn | `celtic-cu-chulainn` |
| Epic | Artefact | Lia Fáil | `celtic-lia-fail` |
| Legendary | Unit | Lugh | `celtic-lugh` |
| Legendary | Unit | Dagda | `celtic-dagda` |

### Research sheets (per character — verify before making)

#### Fianna Spearman (Common Unit) `celtic-fianna-spearman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art
- **Canonical appearance:** human warrior, cloak, brooch; wool tunic, cloak, torc
- **Body/head/limbs:** human warrior, cloak, brooch
- **Clothing:** wool tunic, cloak, torc
- **Weapons:** spear, round shield
- **Symbols:** spear, round shield
- **Colours:** green, bronze, undyed wool
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Must-not-change:** Keep exactly: human warrior, cloak, brooch; signature: spear, round shield; palette: green, bronze, undyed wool. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Salmon of Knowledge (Common Unit) `celtic-salmon-of-knowledge`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art
- **Canonical appearance:** large salmon, spotted, wise eye; none
- **Body/head/limbs:** large salmon, spotted, wise eye
- **Clothing:** none
- **Weapons:** hazelnuts, river light
- **Symbols:** hazelnuts, river light
- **Colours:** silver, pink, hazel brown
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Must-not-change:** Keep exactly: large salmon, spotted, wise eye; signature: hazelnuts, river light; palette: silver, pink, hazel brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Morrigan (Rare Unit) `celtic-morrigan`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art
- **Canonical appearance:** goddess/woman or crow form — choose one, dark hair, fierce calm; dark cloak, brooch
- **Body/head/limbs:** goddess/woman or crow form — choose one, dark hair, fierce calm
- **Clothing:** dark cloak, brooch
- **Weapons:** crow feathers, spear variant
- **Symbols:** crow feathers, spear variant
- **Colours:** black, blood-red, silver
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Must-not-change:** Keep exactly: goddess/woman or crow form — choose one, dark hair, fierce calm; signature: crow feathers, spear variant; palette: black, blood-red, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mist of Annwn (Rare Spell) `celtic-mist-of-annwn`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art
- **Canonical appearance:** Otherworld mist over standing stones, no body; n/a
- **Body/head/limbs:** Otherworld mist over standing stones, no body
- **Clothing:** n/a
- **Weapons:** mist, stone circle, apple branch
- **Symbols:** mist, stone circle, apple branch
- **Colours:** mist white, green, silver
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Must-not-change:** Keep exactly: Otherworld mist over standing stones, no body; signature: mist, stone circle, apple branch; palette: mist white, green, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Cú Chulainn (Epic Unit) `celtic-cu-chulainn`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art
- **Canonical appearance:** youthful hero, beardless, warp-spasm variant only as transformation; cloak, brooch, torc
- **Body/head/limbs:** youthful hero, beardless, warp-spasm variant only as transformation
- **Clothing:** cloak, brooch, torc
- **Weapons:** Gáe Bulg spear, shield
- **Symbols:** Gáe Bulg spear, shield
- **Colours:** red/gold, bronze, green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Must-not-change:** Keep exactly: youthful hero, beardless, warp-spasm variant only as transformation; signature: Gáe Bulg spear, shield; palette: red/gold, bronze, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lia Fáil (Epic Artefact) `celtic-lia-fail`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art
- **Canonical appearance:** standing stone of destiny, carved spirals; n/a
- **Body/head/limbs:** standing stone of destiny, carved spirals
- **Clothing:** n/a
- **Weapons:** stone, spiral carvings
- **Symbols:** stone, spiral carvings
- **Colours:** grey stone, moss green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Must-not-change:** Keep exactly: standing stone of destiny, carved spirals; signature: stone, spiral carvings; palette: grey stone, moss green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lugh (Legendary Unit) `celtic-lugh`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art
- **Canonical appearance:** radiant youthful god, skilled hands; cloak, torc, brooch
- **Body/head/limbs:** radiant youthful god, skilled hands
- **Clothing:** cloak, torc, brooch
- **Weapons:** spear (Spear of Lugh), sling
- **Symbols:** spear (Spear of Lugh), sling
- **Colours:** gold, white, sun yellow
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Must-not-change:** Keep exactly: radiant youthful god, skilled hands; signature: spear (Spear of Lugh), sling; palette: gold, white, sun yellow. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Dagda (Legendary Unit) `celtic-dagda`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art
- **Canonical appearance:** large bearded father god, immense strength, gentle humour; tunic, cloak
- **Body/head/limbs:** large bearded father god, immense strength, gentle humour
- **Clothing:** tunic, cloak
- **Weapons:** club (one end kills, one restores), cauldron, harp
- **Symbols:** club (one end kills, one restores), cauldron, harp
- **Colours:** earth brown, bronze, green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.
- **Must-not-change:** Keep exactly: large bearded father god, immense strength, gentle humour; signature: club (one end kills, one restores), cauldron, harp; palette: earth brown, bronze, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 9. Mesopotamian — Epic of Gilgamesh World — Phase 1

- **Region:** Iraq / Tigris-Euphrates · **Family:** Ancient Near East (family hub)
- **Hero power:** Tablet of Destinies: rewrite one card's cost for a turn
- **Arena:** Ziggurat at dusk, cedar forest, lapis gates
- **Voice profile:** Deep formal cadence, lyre and reed flute, Akkadian epithets checked
- **Cross-myth fusion:** Gilgamesh + Heracles (Greek) = Cedar-Forest Heroes
- **Respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Cedar Forest Guardian | `mesopotamian-cedar-forest-guardian` |
| Common | Unit | Scorpion-Man (Aqrabuamelu) | `mesopotamian-scorpion-man` |
| Rare | Unit | Enkidu | `mesopotamian-enkidu` |
| Rare | Spell | Flood of Utnapishtim | `mesopotamian-flood-of-utnapishtim` |
| Epic | Unit | Humbaba | `mesopotamian-humbaba` |
| Epic | Artefact | Tablet of Destinies | `mesopotamian-tablet-of-destinies` |
| Legendary | Unit | Shamhat | `mesopotamian-shamhat` |
| Legendary | Unit | Gilgamesh | `mesopotamian-gilgamesh` |

### Research sheets (per character — verify before making)

#### Cedar Forest Guardian (Common Unit) `mesopotamian-cedar-forest-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals
- **Canonical appearance:** giant humanoid guardian, wild hair/beard (Humbaba variant separate); animal skins, cedar branches
- **Body/head/limbs:** giant humanoid guardian, wild hair/beard (Humbaba variant separate)
- **Clothing:** animal skins, cedar branches
- **Weapons:** axe, roar waves
- **Symbols:** axe, roar waves
- **Colours:** cedar green, bronze
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Must-not-change:** Keep exactly: giant humanoid guardian, wild hair/beard (Humbaba variant separate); signature: axe, roar waves; palette: cedar green, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Scorpion-Man (Aqrabuamelu) (Common Unit) `mesopotamian-scorpion-man`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals
- **Canonical appearance:** human torso/head, scorpion body, pincers, stinger tail; cap, beard
- **Body/head/limbs:** human torso/head, scorpion body, pincers, stinger tail
- **Clothing:** cap, beard
- **Weapons:** pincers, stinger, bow variant
- **Symbols:** pincers, stinger, bow variant
- **Colours:** sand, obsidian, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Must-not-change:** Keep exactly: human torso/head, scorpion body, pincers, stinger tail; signature: pincers, stinger, bow variant; palette: sand, obsidian, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Enkidu (Rare Unit) `mesopotamian-enkidu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals
- **Canonical appearance:** wild man, long hair covering body, powerful limbs; animal skin variant
- **Body/head/limbs:** wild man, long hair covering body, powerful limbs
- **Clothing:** animal skin variant
- **Weapons:** axe, wrestling stance
- **Symbols:** axe, wrestling stance
- **Colours:** earth brown, black hair
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Must-not-change:** Keep exactly: wild man, long hair covering body, powerful limbs; signature: axe, wrestling stance; palette: earth brown, black hair. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Flood of Utnapishtim (Rare Spell) `mesopotamian-flood-of-utnapishtim`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals
- **Canonical appearance:** great flood waters, boat on mountain, dove/raven, no body; n/a
- **Body/head/limbs:** great flood waters, boat on mountain, dove/raven, no body
- **Clothing:** n/a
- **Weapons:** ark-boat, birds
- **Symbols:** ark-boat, birds
- **Colours:** flood blue, reed gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Must-not-change:** Keep exactly: great flood waters, boat on mountain, dove/raven, no body; signature: ark-boat, birds; palette: flood blue, reed gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Humbaba (Epic Unit) `mesopotamian-humbaba`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals
- **Canonical appearance:** monstrous guardian, coiled intestine-like facial features in some depictions — verify variant; cedar garland
- **Body/head/limbs:** monstrous guardian, coiled intestine-like facial features in some depictions — verify variant
- **Clothing:** cedar garland
- **Weapons:** roar, cedar aura
- **Symbols:** roar, cedar aura
- **Colours:** green, ochre, black
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Must-not-change:** Keep exactly: monstrous guardian, coiled intestine-like facial features in some depictions — verify variant; signature: roar, cedar aura; palette: green, ochre, black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tablet of Destinies (Epic Artefact) `mesopotamian-tablet-of-destinies`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals
- **Canonical appearance:** clay tablet with cuneiform (real signs or blank-sealed), cord seal; n/a
- **Body/head/limbs:** clay tablet with cuneiform (real signs or blank-sealed), cord seal
- **Clothing:** n/a
- **Weapons:** tablet, seal cylinder
- **Symbols:** tablet, seal cylinder
- **Colours:** clay, lapis, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Must-not-change:** Keep exactly: clay tablet with cuneiform (real signs or blank-sealed), cord seal; signature: tablet, seal cylinder; palette: clay, lapis, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Shamhat (Legendary Unit) `mesopotamian-shamhat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals
- **Canonical appearance:** priestess of Uruk in epic, dignified woman who civilises Enkidu; flounced dress, jewellery
- **Body/head/limbs:** priestess of Uruk in epic, dignified woman who civilises Enkidu
- **Clothing:** flounced dress, jewellery
- **Weapons:** offering vessel, temple motif
- **Symbols:** offering vessel, temple motif
- **Colours:** lapis, gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Must-not-change:** Keep exactly: priestess of Uruk in epic, dignified woman who civilises Enkidu; signature: offering vessel, temple motif; palette: lapis, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Gilgamesh (Legendary Unit) `mesopotamian-gilgamesh`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals
- **Canonical appearance:** king-hero, curled beard/hair, holding lion variant in art; royal robe, headband, axe
- **Body/head/limbs:** king-hero, curled beard/hair, holding lion variant in art
- **Clothing:** royal robe, headband, axe
- **Weapons:** axe, dagger, lion
- **Symbols:** axe, dagger, lion
- **Colours:** gold, lapis, cedar brown
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.
- **Must-not-change:** Keep exactly: king-hero, curled beard/hair, holding lion variant in art; signature: axe, dagger, lion; palette: gold, lapis, cedar brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 10. Slavic — Gods of Thunder & Forest — Phase 1

- **Region:** Eastern Europe · **Family:** Slavic Europe
- **Hero power:** Perun's Oak: lightning strikes the tallest enemy each storm turn
- **Arena:** Oak grove, wooden idol shrine, river bend at storm-light
- **Voice profile:** Old Slavic epithets, gusli/drum, forest hush then thunder
- **Cross-myth fusion:** Perun + Thor (Norse) = Thunder Oak Brothers
- **Respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Leshy | `slavic-leshy` |
| Common | Unit | Rusalka | `slavic-rusalka` |
| Rare | Unit | Veles | `slavic-veles` |
| Rare | Spell | Storm of Perun | `slavic-storm-of-perun` |
| Epic | Unit | Baba Yaga | `slavic-baba-yaga` |
| Epic | Artefact | Firebird Feather | `slavic-firebird-feather` |
| Legendary | Unit | Mokosh | `slavic-mokosh` |
| Legendary | Unit | Perun | `slavic-perun` |

### Research sheets (per character — verify before making)

#### Leshy (Common Unit) `slavic-leshy`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines
- **Canonical appearance:** forest spirit, tall, mossy hair/beard, variable height; bark/leaf clothing
- **Body/head/limbs:** forest spirit, tall, mossy hair/beard, variable height
- **Clothing:** bark/leaf clothing
- **Weapons:** staff, forest animals
- **Symbols:** staff, forest animals
- **Colours:** moss green, bark brown
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Must-not-change:** Keep exactly: forest spirit, tall, mossy hair/beard, variable height; signature: staff, forest animals; palette: moss green, bark brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rusalka (Common Unit) `slavic-rusalka`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines
- **Canonical appearance:** woman spirit by water, long wet hair — dignified, not sexualised; white shift variant (regional)
- **Body/head/limbs:** woman spirit by water, long wet hair — dignified, not sexualised
- **Clothing:** white shift variant (regional)
- **Weapons:** water, comb variant
- **Symbols:** water, comb variant
- **Colours:** pale white, river green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Must-not-change:** Keep exactly: woman spirit by water, long wet hair — dignified, not sexualised; signature: water, comb variant; palette: pale white, river green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Veles (Rare Unit) `slavic-veles`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines
- **Canonical appearance:** bearded god, cattle/serpent associations, underworld aspect; cloak, horned variant in later folklore — verify
- **Body/head/limbs:** bearded god, cattle/serpent associations, underworld aspect
- **Clothing:** cloak, horned variant in later folklore — verify
- **Weapons:** staff, cattle, serpent
- **Symbols:** staff, cattle, serpent
- **Colours:** dark green, black, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Must-not-change:** Keep exactly: bearded god, cattle/serpent associations, underworld aspect; signature: staff, cattle, serpent; palette: dark green, black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Storm of Perun (Rare Spell) `slavic-storm-of-perun`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines
- **Canonical appearance:** lightning splitting oak, rain, no body; n/a
- **Body/head/limbs:** lightning splitting oak, rain, no body
- **Clothing:** n/a
- **Weapons:** oak, lightning, eagle variant
- **Symbols:** oak, lightning, eagle variant
- **Colours:** storm grey, oak green, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Must-not-change:** Keep exactly: lightning splitting oak, rain, no body; signature: oak, lightning, eagle variant; palette: storm grey, oak green, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Baba Yaga (Epic Unit) `slavic-baba-yaga`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines
- **Canonical appearance:** elder woman, iron teeth variant, mortar-and-pestle flight; headscarf, layered skirts (regional dress checked)
- **Body/head/limbs:** elder woman, iron teeth variant, mortar-and-pestle flight
- **Clothing:** headscarf, layered skirts (regional dress checked)
- **Weapons:** mortar, pestle, broom, chicken-leg hut motif
- **Symbols:** mortar, pestle, broom, chicken-leg hut motif
- **Colours:** earth tones, red scarf
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Must-not-change:** Keep exactly: elder woman, iron teeth variant, mortar-and-pestle flight; signature: mortar, pestle, broom, chicken-leg hut motif; palette: earth tones, red scarf. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Firebird Feather (Epic Artefact) `slavic-firebird-feather`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines
- **Canonical appearance:** single glowing feather, flame-like barbs; n/a
- **Body/head/limbs:** single glowing feather, flame-like barbs
- **Clothing:** n/a
- **Weapons:** feather, firelight
- **Symbols:** feather, firelight
- **Colours:** gold, orange, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Must-not-change:** Keep exactly: single glowing feather, flame-like barbs; signature: feather, firelight; palette: gold, orange, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mokosh (Legendary Unit) `slavic-mokosh`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines
- **Canonical appearance:** goddess, long arms variant in folklore, spinning/flax associations; embroidered dress (regional pattern checked)
- **Body/head/limbs:** goddess, long arms variant in folklore, spinning/flax associations
- **Clothing:** embroidered dress (regional pattern checked)
- **Weapons:** spindle, flax, sheaves
- **Symbols:** spindle, flax, sheaves
- **Colours:** white, red embroidery, flax gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Must-not-change:** Keep exactly: goddess, long arms variant in folklore, spinning/flax associations; signature: spindle, flax, sheaves; palette: white, red embroidery, flax gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Perun (Legendary Unit) `slavic-perun`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines
- **Canonical appearance:** bearded thunder god, stern, muscular; cloak, armour variant
- **Body/head/limbs:** bearded thunder god, stern, muscular
- **Clothing:** cloak, armour variant
- **Weapons:** axe, lightning, oak, eagle
- **Symbols:** axe, lightning, oak, eagle
- **Colours:** iron, oak brown, storm blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.
- **Must-not-change:** Keep exactly: bearded thunder god, stern, muscular; signature: axe, lightning, oak, eagle; palette: iron, oak brown, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 11. Polynesian — Voyaging Ancestors (Central) — Phase 1

- **Region:** Central Polynesia / voyaging triangle · **Family:** Polynesian (family hub)
- **Hero power:** Star Compass: navigate — reorder your hand, gain energy if you play in sequence
- **Arena:** Double-hulled voyaging canoe, star path over open ocean
- **Voice profile:** Chant-like cadence, conch and pahu drum, navigator epithets
- **Cross-myth fusion:** Māui + Sun Wukong (Chinese) = Tricksters Who Stole Fire/Sun
- **Respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Voyager Navigator | `polynesian-voyager-navigator` |
| Common | Unit | Frigate Bird Messenger | `polynesian-frigate-bird-messenger` |
| Rare | Unit | Hina | `polynesian-hina` |
| Rare | Spell | Trade Wind Blessing | `polynesian-trade-wind-blessing` |
| Epic | Unit | Tinirau | `polynesian-tinirau` |
| Epic | Artefact | Star Compass | `polynesian-star-compass` |
| Legendary | Unit | Tangaroa (central form; local forms in family sets) | `polynesian-tangaroa` |
| Legendary | Unit | Māui | `polynesian-maui` |

### Research sheets (per character — verify before making)

#### Voyager Navigator (Common Unit) `polynesian-voyager-navigator`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records
- **Canonical appearance:** human navigator, tattoo patterns (generic, not copying sacred moko/tatau designs); woven cloak, shell ornaments
- **Body/head/limbs:** human navigator, tattoo patterns (generic, not copying sacred moko/tatau designs)
- **Clothing:** woven cloak, shell ornaments
- **Weapons:** star compass, paddle
- **Symbols:** star compass, paddle
- **Colours:** woven tan, shell white, ocean blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Must-not-change:** Keep exactly: human navigator, tattoo patterns (generic, not copying sacred moko/tatau designs); signature: star compass, paddle; palette: woven tan, shell white, ocean blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Frigate Bird Messenger (Common Unit) `polynesian-frigate-bird-messenger`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records
- **Canonical appearance:** black frigate bird, forked tail, red throat pouch male; none
- **Body/head/limbs:** black frigate bird, forked tail, red throat pouch male
- **Clothing:** none
- **Weapons:** wind lines, star path
- **Symbols:** wind lines, star path
- **Colours:** black, red, sky blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Must-not-change:** Keep exactly: black frigate bird, forked tail, red throat pouch male; signature: wind lines, star path; palette: black, red, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hina (Rare Unit) `polynesian-hina`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records
- **Canonical appearance:** goddess/ancestor woman, moon associations, tapa-making variant; tapa cloth garment (regional pattern checked)
- **Body/head/limbs:** goddess/ancestor woman, moon associations, tapa-making variant
- **Clothing:** tapa cloth garment (regional pattern checked)
- **Weapons:** moon, tapa beater variant
- **Symbols:** moon, tapa beater variant
- **Colours:** white tapa, moon silver, brown
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Must-not-change:** Keep exactly: goddess/ancestor woman, moon associations, tapa-making variant; signature: moon, tapa beater variant; palette: white tapa, moon silver, brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Trade Wind Blessing (Rare Spell) `polynesian-trade-wind-blessing`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records
- **Canonical appearance:** wind filling crab-claw sail, star path, no body; n/a
- **Body/head/limbs:** wind filling crab-claw sail, star path, no body
- **Clothing:** n/a
- **Weapons:** sail, wind, stars
- **Symbols:** sail, wind, stars
- **Colours:** ocean teal, sail tan, star white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Must-not-change:** Keep exactly: wind filling crab-claw sail, star path, no body; signature: sail, wind, stars; palette: ocean teal, sail tan, star white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tinirau (Epic Unit) `polynesian-tinirau`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records
- **Canonical appearance:** chiefly ancestor, guardian of fish/whales in traditions; chiefly cloak, ornaments
- **Body/head/limbs:** chiefly ancestor, guardian of fish/whales in traditions
- **Clothing:** chiefly cloak, ornaments
- **Weapons:** whale companion, fish school
- **Symbols:** whale companion, fish school
- **Colours:** deep blue, gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Must-not-change:** Keep exactly: chiefly ancestor, guardian of fish/whales in traditions; signature: whale companion, fish school; palette: deep blue, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Star Compass (Epic Artefact) `polynesian-star-compass`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records
- **Canonical appearance:** carved navigation compass with star houses ring; n/a
- **Body/head/limbs:** carved navigation compass with star houses ring
- **Clothing:** n/a
- **Weapons:** compass, stars, canoe motif
- **Symbols:** compass, stars, canoe motif
- **Colours:** wood brown, shell white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Must-not-change:** Keep exactly: carved navigation compass with star houses ring; signature: compass, stars, canoe motif; palette: wood brown, shell white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tangaroa (central form; local forms in family sets) (Legendary Unit) `polynesian-tangaroa`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records
- **Canonical appearance:** sea god/ancestor, powerful figure emerging from waves; woven garments, shell ornaments
- **Body/head/limbs:** sea god/ancestor, powerful figure emerging from waves
- **Clothing:** woven garments, shell ornaments
- **Weapons:** waves, fish, octopus variant
- **Symbols:** waves, fish, octopus variant
- **Colours:** sea green, foam white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Must-not-change:** Keep exactly: sea god/ancestor, powerful figure emerging from waves; signature: waves, fish, octopus variant; palette: sea green, foam white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Māui (Legendary Unit) `polynesian-maui`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records
- **Canonical appearance:** trickster hero, youthful, strong, topknot variant; woven garments, hei matau variant (checked)
- **Body/head/limbs:** trickster hero, youthful, strong, topknot variant
- **Clothing:** woven garments, hei matau variant (checked)
- **Weapons:** fishhook (ancestor jawbone in Māori telling — local sheet governs), rope for sun
- **Symbols:** fishhook (ancestor jawbone in Māori telling — local sheet governs), rope for sun
- **Colours:** tan, red, bone white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.
- **Must-not-change:** Keep exactly: trickster hero, youthful, strong, topknot variant; signature: fishhook (ancestor jawbone in Māori telling — local sheet governs), rope for sun; palette: tan, red, bone white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 12. Roman — Gods of the City & Empire — Phase 2

- **Region:** Italy / Roman world · **Family:** Classical Mediterranean
- **Hero power:** SPQR Discipline: units in formation gain Shield
- **Arena:** Forum marble, aqueduct, legion standards at dawn
- **Voice profile:** Latin epithets, formal oratory, brass and marching drum
- **Cross-myth fusion:** Mars + Ares contrast set / Jupiter + Zeus as interpretatio pair, distinct cards
- **Respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Legionary | `roman-legionary` |
| Common | Unit | Lares Guardian | `roman-lares-guardian` |
| Rare | Unit | Vesta | `roman-vesta` |
| Rare | Spell | Auspices | `roman-auspices` |
| Epic | Unit | Mars | `roman-mars` |
| Epic | Artefact | Aquila Standard | `roman-aquila-standard` |
| Legendary | Unit | Minerva | `roman-minerva` |
| Legendary | Unit | Jupiter Optimus Maximus | `roman-jupiter-optimus-maximus` |

### Research sheets (per character — verify before making)

#### Legionary (Common Unit) `roman-legionary`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography
- **Canonical appearance:** human soldier, galea helmet, disciplined stance; lorica segmentata, red tunic, cloak
- **Body/head/limbs:** human soldier, galea helmet, disciplined stance
- **Clothing:** lorica segmentata, red tunic, cloak
- **Weapons:** gladius, pilum, scutum shield
- **Symbols:** gladius, pilum, scutum shield
- **Colours:** iron, legion red, bronze
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Must-not-change:** Keep exactly: human soldier, galea helmet, disciplined stance; signature: gladius, pilum, scutum shield; palette: iron, legion red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lares Guardian (Common Unit) `roman-lares-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography
- **Canonical appearance:** youthful household spirit, dancing pose in Pompeian art; short tunic, fluttering cloak
- **Body/head/limbs:** youthful household spirit, dancing pose in Pompeian art
- **Clothing:** short tunic, fluttering cloak
- **Weapons:** rhyton, patera offering bowl
- **Symbols:** rhyton, patera offering bowl
- **Colours:** white, red, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Must-not-change:** Keep exactly: youthful household spirit, dancing pose in Pompeian art; signature: rhyton, patera offering bowl; palette: white, red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Vesta (Rare Unit) `roman-vesta`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography
- **Canonical appearance:** veiled goddess, modest, flame in hand variant; stola, veil (palla)
- **Body/head/limbs:** veiled goddess, modest, flame in hand variant
- **Clothing:** stola, veil (palla)
- **Weapons:** sacred flame, hearth
- **Symbols:** sacred flame, hearth
- **Colours:** white, flame orange, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Must-not-change:** Keep exactly: veiled goddess, modest, flame in hand variant; signature: sacred flame, hearth; palette: white, flame orange, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Auspices (Rare Spell) `roman-auspices`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography
- **Canonical appearance:** eagles circling over forum, augur staff, no body; n/a
- **Body/head/limbs:** eagles circling over forum, augur staff, no body
- **Clothing:** n/a
- **Weapons:** lituus staff, eagle flight
- **Symbols:** lituus staff, eagle flight
- **Colours:** sky blue, marble white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Must-not-change:** Keep exactly: eagles circling over forum, augur staff, no body; signature: lituus staff, eagle flight; palette: sky blue, marble white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mars (Epic Unit) `roman-mars`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography
- **Canonical appearance:** armoured war god, mature, stern — also agricultural guardian aspect; muscle cuirass, helmet, cloak
- **Body/head/limbs:** armoured war god, mature, stern — also agricultural guardian aspect
- **Clothing:** muscle cuirass, helmet, cloak
- **Weapons:** spear, shield, wolf/woodpecker symbols
- **Symbols:** spear, shield, wolf/woodpecker symbols
- **Colours:** iron, red, bronze
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Must-not-change:** Keep exactly: armoured war god, mature, stern — also agricultural guardian aspect; signature: spear, shield, wolf/woodpecker symbols; palette: iron, red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Aquila Standard (Epic Artefact) `roman-aquila-standard`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography
- **Canonical appearance:** golden eagle on pole, legion standard; n/a
- **Body/head/limbs:** golden eagle on pole, legion standard
- **Clothing:** n/a
- **Weapons:** eagle, SPQR banner (checked lettering)
- **Symbols:** eagle, SPQR banner (checked lettering)
- **Colours:** gold, legion red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Must-not-change:** Keep exactly: golden eagle on pole, legion standard; signature: eagle, SPQR banner (checked lettering); palette: gold, legion red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Minerva (Legendary Unit) `roman-minerva`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography
- **Canonical appearance:** goddess, helmet, wise calm — Roman civic craft aspect distinct from Athena sheet; stola, aegis variant
- **Body/head/limbs:** goddess, helmet, wise calm — Roman civic craft aspect distinct from Athena sheet
- **Clothing:** stola, aegis variant
- **Weapons:** spear, owl, olive
- **Symbols:** spear, owl, olive
- **Colours:** white, gold, olive
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Must-not-change:** Keep exactly: goddess, helmet, wise calm — Roman civic craft aspect distinct from Athena sheet; signature: spear, owl, olive; palette: white, gold, olive. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Jupiter Optimus Maximus (Legendary Unit) `roman-jupiter-optimus-maximus`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography
- **Canonical appearance:** bearded sovereign, commanding, eagle at feet; toga over shoulder, laurel
- **Body/head/limbs:** bearded sovereign, commanding, eagle at feet
- **Clothing:** toga over shoulder, laurel
- **Weapons:** thunderbolt, sceptre, eagle
- **Symbols:** thunderbolt, sceptre, eagle
- **Colours:** white, gold, purple accent
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.
- **Must-not-change:** Keep exactly: bearded sovereign, commanding, eagle at feet; signature: thunderbolt, sceptre, eagle; palette: white, gold, purple accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 13. Persian — Zoroastrian & Shahnameh Heroes — Phase 2

- **Region:** Iran / Persia · **Family:** Iranian
- **Hero power:** Flame of Asha: truth burns lies — reveal and weaken hidden/buffed enemies
- **Arena:** Fire temple, cypress, Mount Damavand dawn
- **Voice profile:** Persian epithets, daf and setar, epic Shahnameh cadence
- **Cross-myth fusion:** Simurgh + Phoenix (Greek) = Birds of Renewal
- **Respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Immortal Guard | `persian-immortal-guard` |
| Common | Unit | Peri | `persian-peri` |
| Rare | Unit | Rostam | `persian-rostam` |
| Rare | Spell | Fire Temple Flame | `persian-fire-temple-flame` |
| Epic | Unit | Anahita | `persian-anahita` |
| Epic | Artefact | Faravahar | `persian-faravahar` |
| Legendary | Unit | Simurgh | `persian-simurgh` |
| Legendary | Unit | Ahura Mazda | `persian-ahura-mazda` |

### Research sheets (per character — verify before making)

#### Immortal Guard (Common Unit) `persian-immortal-guard`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs
- **Canonical appearance:** elite human guard, beard, tall fluted cap variant; scaled armour, patterned robe (checked)
- **Body/head/limbs:** elite human guard, beard, tall fluted cap variant
- **Clothing:** scaled armour, patterned robe (checked)
- **Weapons:** spear with apple counterweight, bow, shield
- **Symbols:** spear with apple counterweight, bow, shield
- **Colours:** gold, deep blue, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Must-not-change:** Keep exactly: elite human guard, beard, tall fluted cap variant; signature: spear with apple counterweight, bow, shield; palette: gold, deep blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Peri (Common Unit) `persian-peri`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs
- **Canonical appearance:** beautiful winged spirit woman, feathered wings; flowing garments, jewellery
- **Body/head/limbs:** beautiful winged spirit woman, feathered wings
- **Clothing:** flowing garments, jewellery
- **Weapons:** feathers, light
- **Symbols:** feathers, light
- **Colours:** white, gold, rose
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Must-not-change:** Keep exactly: beautiful winged spirit woman, feathered wings; signature: feathers, light; palette: white, gold, rose. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rostam (Rare Unit) `persian-rostam`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs
- **Canonical appearance:** immense hero, beard, tiger-skin armour variant; babr-e bayan armour, helmet
- **Body/head/limbs:** immense hero, beard, tiger-skin armour variant
- **Clothing:** babr-e bayan armour, helmet
- **Weapons:** mace, sword, bow, Rakhsh horse optional
- **Symbols:** mace, sword, bow, Rakhsh horse optional
- **Colours:** tiger tawny, steel, red
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Must-not-change:** Keep exactly: immense hero, beard, tiger-skin armour variant; signature: mace, sword, bow, Rakhsh horse optional; palette: tiger tawny, steel, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Fire Temple Flame (Rare Spell) `persian-fire-temple-flame`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs
- **Canonical appearance:** sacred flame in temple brazier, cypress, no body — reverent framing; n/a
- **Body/head/limbs:** sacred flame in temple brazier, cypress, no body — reverent framing
- **Clothing:** n/a
- **Weapons:** Atar flame, brazier
- **Symbols:** Atar flame, brazier
- **Colours:** flame gold, white, cypress green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Must-not-change:** Keep exactly: sacred flame in temple brazier, cypress, no body — reverent framing; signature: Atar flame, brazier; palette: flame gold, white, cypress green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Anahita (Epic Unit) `persian-anahita`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs
- **Canonical appearance:** goddess of waters, tall, radiant, crown with rays variant; golden embroidered robe, crown, earrings
- **Body/head/limbs:** goddess of waters, tall, radiant, crown with rays variant
- **Clothing:** golden embroidered robe, crown, earrings
- **Weapons:** water vessel, lotus, beaver-skin cloak in hymn description
- **Symbols:** water vessel, lotus, beaver-skin cloak in hymn description
- **Colours:** gold, river blue, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Must-not-change:** Keep exactly: goddess of waters, tall, radiant, crown with rays variant; signature: water vessel, lotus, beaver-skin cloak in hymn description; palette: gold, river blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Faravahar (Epic Artefact) `persian-faravahar`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs
- **Canonical appearance:** winged disc with human figure — sacred symbol, use only with consultant approval, never as loot; n/a
- **Body/head/limbs:** winged disc with human figure — sacred symbol, use only with consultant approval, never as loot
- **Clothing:** n/a
- **Weapons:** winged disc, ring
- **Symbols:** winged disc, ring
- **Colours:** gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Must-not-change:** Keep exactly: winged disc with human figure — sacred symbol, use only with consultant approval, never as loot; signature: winged disc, ring; palette: gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Simurgh (Legendary Unit) `persian-simurgh`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs
- **Canonical appearance:** vast benevolent bird, peacock-like plumage, dog/lion features in some art — verify variant; none
- **Body/head/limbs:** vast benevolent bird, peacock-like plumage, dog/lion features in some art — verify variant
- **Clothing:** none
- **Weapons:** feathers given to heroes, mountain nest
- **Symbols:** feathers given to heroes, mountain nest
- **Colours:** iridescent green/gold/crimson
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Must-not-change:** Keep exactly: vast benevolent bird, peacock-like plumage, dog/lion features in some art — verify variant; signature: feathers given to heroes, mountain nest; palette: iridescent green/gold/crimson. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ahura Mazda (Legendary Unit) `persian-ahura-mazda`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs
- **Canonical appearance:** supreme wise lord — often represented symbolically; human form only if consultant-approved, otherwise radiant light form; white robes in art variants
- **Body/head/limbs:** supreme wise lord — often represented symbolically; human form only if consultant-approved, otherwise radiant light form
- **Clothing:** white robes in art variants
- **Weapons:** light, ring of covenant in reliefs
- **Symbols:** light, ring of covenant in reliefs
- **Colours:** white, gold, sky blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.
- **Must-not-change:** Keep exactly: supreme wise lord — often represented symbolically; human form only if consultant-approved, otherwise radiant light form; signature: light, ring of covenant in reliefs; palette: white, gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 14. Arab Pre-Islamic — Gods of the Kaaba & Desert — Phase 3

- **Region:** Arabian Peninsula (pre-7th c.) · **Family:** Arabian
- **Hero power:** Caravan of Stars: night navigation — draw and gain energy under desert stars
- **Arena:** Desert caravan, standing stones, oasis at night
- **Voice profile:** Classical Arabic epithets checked, oud and frame drum, poetic saj' cadence
- **Cross-myth fusion:** Al-Uzza + Astarte (Canaanite) = Star Goddesses of Two Deserts
- **Respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Bedouin Poet-Warrior | `arab-pre-islamic-bedouin-poet-warrior` |
| Common | Unit | Jinn of the Dunes | `arab-pre-islamic-jinn-of-the-dunes` |
| Rare | Unit | Manat | `arab-pre-islamic-manat` |
| Rare | Spell | Desert Star Path | `arab-pre-islamic-desert-star-path` |
| Epic | Unit | Hubal | `arab-pre-islamic-hubal` |
| Epic | Artefact | Black Stone Shrine Marker | `arab-pre-islamic-black-stone-shrine-marker` |
| Legendary | Unit | Al-Lat | `arab-pre-islamic-al-lat` |
| Legendary | Unit | Al-Uzza | `arab-pre-islamic-al-uzza` |

### Research sheets (per character — verify before making)

#### Bedouin Poet-Warrior (Common Unit) `arab-pre-islamic-bedouin-poet-warrior`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art
- **Canonical appearance:** human, beard, keen gaze; thobe-like robe (period checked), headcloth, cloak
- **Body/head/limbs:** human, beard, keen gaze
- **Clothing:** thobe-like robe (period checked), headcloth, cloak
- **Weapons:** sword, spear, bow
- **Symbols:** sword, spear, bow
- **Colours:** sand, indigo, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Must-not-change:** Keep exactly: human, beard, keen gaze; signature: sword, spear, bow; palette: sand, indigo, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Jinn of the Dunes (Common Unit) `arab-pre-islamic-jinn-of-the-dunes`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art
- **Canonical appearance:** smokeless-fire spirit, shifting humanoid form, ember eyes; flowing veils of smoke
- **Body/head/limbs:** smokeless-fire spirit, shifting humanoid form, ember eyes
- **Clothing:** flowing veils of smoke
- **Weapons:** fire, whirlwind
- **Symbols:** fire, whirlwind
- **Colours:** ember orange, smoke grey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Must-not-change:** Keep exactly: smokeless-fire spirit, shifting humanoid form, ember eyes; signature: fire, whirlwind; palette: ember orange, smoke grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Manat (Rare Unit) `arab-pre-islamic-manat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art
- **Canonical appearance:** goddess of fate/time, veiled dignified figure — sparse sources, mark reconstruction; dark veils, ornaments (reconstruction flagged)
- **Body/head/limbs:** goddess of fate/time, veiled dignified figure — sparse sources, mark reconstruction
- **Clothing:** dark veils, ornaments (reconstruction flagged)
- **Weapons:** fate thread, black stone association
- **Symbols:** fate thread, black stone association
- **Colours:** black, silver, sand
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Must-not-change:** Keep exactly: goddess of fate/time, veiled dignified figure — sparse sources, mark reconstruction; signature: fate thread, black stone association; palette: black, silver, sand. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Desert Star Path (Rare Spell) `arab-pre-islamic-desert-star-path`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art
- **Canonical appearance:** stars over dunes, caravan trail, no body; n/a
- **Body/head/limbs:** stars over dunes, caravan trail, no body
- **Clothing:** n/a
- **Weapons:** stars, astrolabe motif (later — avoid anachronism, use star chart)
- **Symbols:** stars, astrolabe motif (later — avoid anachronism, use star chart)
- **Colours:** night blue, star gold, sand
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Must-not-change:** Keep exactly: stars over dunes, caravan trail, no body; signature: stars, astrolabe motif (later — avoid anachronism, use star chart); palette: night blue, star gold, sand. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hubal (Epic Unit) `arab-pre-islamic-hubal`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art
- **Canonical appearance:** idol-form god as described in sources — red agate statue description, reconstruction flagged; statue form, arrows for divination in sources
- **Body/head/limbs:** idol-form god as described in sources — red agate statue description, reconstruction flagged
- **Clothing:** statue form, arrows for divination in sources
- **Weapons:** divination arrows
- **Symbols:** divination arrows
- **Colours:** red agate, gold, stone
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Must-not-change:** Keep exactly: idol-form god as described in sources — red agate statue description, reconstruction flagged; signature: divination arrows; palette: red agate, gold, stone. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Black Stone Shrine Marker (Epic Artefact) `arab-pre-islamic-black-stone-shrine-marker`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art
- **Canonical appearance:** standing stone shrine marker — NOT the Islamic Kaaba/Black Stone as loot; generic pre-Islamic baetyl; n/a
- **Body/head/limbs:** standing stone shrine marker — NOT the Islamic Kaaba/Black Stone as loot; generic pre-Islamic baetyl
- **Clothing:** n/a
- **Weapons:** baetyl stone, offerings
- **Symbols:** baetyl stone, offerings
- **Colours:** dark stone, sand, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Must-not-change:** Keep exactly: standing stone shrine marker — NOT the Islamic Kaaba/Black Stone as loot; generic pre-Islamic baetyl; signature: baetyl stone, offerings; palette: dark stone, sand, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Al-Lat (Legendary Unit) `arab-pre-islamic-al-lat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art
- **Canonical appearance:** goddess, dignified veiled figure, lion association at Palmyra variant; robes, crown variant
- **Body/head/limbs:** goddess, dignified veiled figure, lion association at Palmyra variant
- **Clothing:** robes, crown variant
- **Weapons:** lion, crescent variant
- **Symbols:** lion, crescent variant
- **Colours:** white, gold, sand
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Must-not-change:** Keep exactly: goddess, dignified veiled figure, lion association at Palmyra variant; signature: lion, crescent variant; palette: white, gold, sand. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Al-Uzza (Legendary Unit) `arab-pre-islamic-al-uzza`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art
- **Canonical appearance:** goddess of might/morning star associations, radiant figure; robes, star ornaments
- **Body/head/limbs:** goddess of might/morning star associations, radiant figure
- **Clothing:** robes, star ornaments
- **Weapons:** morning star, acacia tree association
- **Symbols:** morning star, acacia tree association
- **Colours:** dawn gold, deep blue, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.
- **Must-not-change:** Keep exactly: goddess of might/morning star associations, radiant figure; signature: morning star, acacia tree association; palette: dawn gold, deep blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 15. Canaanite / Phoenician — Gods of Tyre & Sidon — Phase 3

- **Region:** Levant coast / Phoenicia · **Family:** Ancient Near East (family)
- **Hero power:** Purple of Tyre: trade — convert energy to cards, cards to energy
- **Arena:** Phoenician harbour, purple dye vats, cedar ships
- **Voice profile:** Phoenician epithets checked, lyre and frame drum, maritime cadence
- **Cross-myth fusion:** Melqart + Heracles (Greek) = Tyrian Hero (ancient identification, distinct cards)
- **Respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Phoenician Sailor | `canaanite-phoenician-sailor` |
| Common | Unit | Hippos Ship | `canaanite-hippos-ship` |
| Rare | Unit | Astarte | `canaanite-astarte` |
| Rare | Spell | Tyrian Purple Dye | `canaanite-tyrian-purple-dye` |
| Epic | Unit | Eshmun | `canaanite-eshmun` |
| Epic | Artefact | Sign of Tanit | `canaanite-sign-of-tanit` |
| Legendary | Unit | Baal Hammon | `canaanite-baal-hammon` |
| Legendary | Unit | Melqart | `canaanite-melqart` |

### Research sheets (per character — verify before making)

#### Phoenician Sailor (Common Unit) `canaanite-phoenician-sailor`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre
- **Canonical appearance:** human mariner, beard, headband; tunic, cloak
- **Body/head/limbs:** human mariner, beard, headband
- **Clothing:** tunic, cloak
- **Weapons:** oar, curved sword variant
- **Symbols:** oar, curved sword variant
- **Colours:** sea blue, purple accent, linen
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Must-not-change:** Keep exactly: human mariner, beard, headband; signature: oar, curved sword variant; palette: sea blue, purple accent, linen. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hippos Ship (Common Unit) `canaanite-hippos-ship`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre
- **Canonical appearance:** horse-headed prow ship as living vessel-creature (game form of hippos prow); sail, rigging
- **Body/head/limbs:** horse-headed prow ship as living vessel-creature (game form of hippos prow)
- **Clothing:** sail, rigging
- **Weapons:** horse prow, ram
- **Symbols:** horse prow, ram
- **Colours:** cedar brown, purple sail
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Must-not-change:** Keep exactly: horse-headed prow ship as living vessel-creature (game form of hippos prow); signature: horse prow, ram; palette: cedar brown, purple sail. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Astarte (Rare Unit) `canaanite-astarte`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre
- **Canonical appearance:** goddess, crown with horns/disc variant, regal; long robe, jewellery
- **Body/head/limbs:** goddess, crown with horns/disc variant, regal
- **Clothing:** long robe, jewellery
- **Weapons:** sceptre, lion/throne variant
- **Symbols:** sceptre, lion/throne variant
- **Colours:** purple, gold, ivory
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Must-not-change:** Keep exactly: goddess, crown with horns/disc variant, regal; signature: sceptre, lion/throne variant; palette: purple, gold, ivory. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tyrian Purple Dye (Rare Spell) `canaanite-tyrian-purple-dye`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre
- **Canonical appearance:** purple dye swirling from murex shells, no body; n/a
- **Body/head/limbs:** purple dye swirling from murex shells, no body
- **Clothing:** n/a
- **Weapons:** murex shell, purple cloth
- **Symbols:** murex shell, purple cloth
- **Colours:** Tyrian purple, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Must-not-change:** Keep exactly: purple dye swirling from murex shells, no body; signature: murex shell, purple cloth; palette: Tyrian purple, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Eshmun (Epic Unit) `canaanite-eshmun`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre
- **Canonical appearance:** healing god, youthful, serpent staff association; robes, ornaments
- **Body/head/limbs:** healing god, youthful, serpent staff association
- **Clothing:** robes, ornaments
- **Weapons:** serpent, healing herbs
- **Symbols:** serpent, healing herbs
- **Colours:** white, green, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Must-not-change:** Keep exactly: healing god, youthful, serpent staff association; signature: serpent, healing herbs; palette: white, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sign of Tanit (Epic Artefact) `canaanite-sign-of-tanit`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre
- **Canonical appearance:** triangle-disc-arc symbol on stela — Carthaginian/Phoenician, accurate form; n/a
- **Body/head/limbs:** triangle-disc-arc symbol on stela — Carthaginian/Phoenician, accurate form
- **Clothing:** n/a
- **Weapons:** Tanit sign
- **Symbols:** Tanit sign
- **Colours:** stone, purple, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Must-not-change:** Keep exactly: triangle-disc-arc symbol on stela — Carthaginian/Phoenician, accurate form; signature: Tanit sign; palette: stone, purple, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Baal Hammon (Legendary Unit) `canaanite-baal-hammon`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre
- **Canonical appearance:** elder bearded god, ram horns variant at Carthage; long robe, crown
- **Body/head/limbs:** elder bearded god, ram horns variant at Carthage
- **Clothing:** long robe, crown
- **Weapons:** sceptre, ram, crescent-disc
- **Symbols:** sceptre, ram, crescent-disc
- **Colours:** purple, gold, ivory
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Must-not-change:** Keep exactly: elder bearded god, ram horns variant at Carthage; signature: sceptre, ram, crescent-disc; palette: purple, gold, ivory. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Melqart (Legendary Unit) `canaanite-melqart`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre
- **Canonical appearance:** city god of Tyre, bearded, lion skin variant in later art; robes/armour variant
- **Body/head/limbs:** city god of Tyre, bearded, lion skin variant in later art
- **Clothing:** robes/armour variant
- **Weapons:** club, lion, cedar
- **Symbols:** club, lion, cedar
- **Colours:** purple, gold, cedar brown
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.
- **Must-not-change:** Keep exactly: city god of Tyre, bearded, lion skin variant in later art; signature: club, lion, cedar; palette: purple, gold, cedar brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 16. Hittite — Thousand Gods of Hatti — Phase 3

- **Region:** Anatolia (Turkey) · **Family:** Ancient Near East (family)
- **Hero power:** Thousand Gods: summon a random minor god spirit each turn
- **Arena:** Hattusa lion gate, Yazilikaya rock reliefs, storm over plateau
- **Voice profile:** Hittite epithets checked, lyre and drum, treaty-oath formality
- **Cross-myth fusion:** Tarhunna + Zeus (Greek) = Storm Kings of Anatolia & Olympus
- **Respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Hittite Charioteer | `hittite-hittite-charioteer` |
| Common | Unit | Illuyanka | `hittite-illuyanka` |
| Rare | Unit | Inara | `hittite-inara` |
| Rare | Spell | Disappearing God Mist | `hittite-disappearing-god-mist` |
| Epic | Unit | Telipinu | `hittite-telipinu` |
| Epic | Artefact | Lion Gate | `hittite-lion-gate` |
| Legendary | Unit | Sun Goddess of Arinna | `hittite-sun-goddess-of-arinna` |
| Legendary | Unit | Tarhunna | `hittite-tarhunna` |

### Research sheets (per character — verify before making)

#### Hittite Charioteer (Common Unit) `hittite-hittite-charioteer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives
- **Canonical appearance:** human warrior in light chariot, pointed helmet variant; tunic, armour, cloak
- **Body/head/limbs:** human warrior in light chariot, pointed helmet variant
- **Clothing:** tunic, armour, cloak
- **Weapons:** bow, spear, chariot
- **Symbols:** bow, spear, chariot
- **Colours:** bronze, red, leather
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Must-not-change:** Keep exactly: human warrior in light chariot, pointed helmet variant; signature: bow, spear, chariot; palette: bronze, red, leather. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Illuyanka (Common Unit) `hittite-illuyanka`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives
- **Canonical appearance:** great serpent/dragon, coiled body, open jaws; none
- **Body/head/limbs:** great serpent/dragon, coiled body, open jaws
- **Clothing:** none
- **Weapons:** serpent coils, feast motif
- **Symbols:** serpent coils, feast motif
- **Colours:** green-black, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Must-not-change:** Keep exactly: great serpent/dragon, coiled body, open jaws; signature: serpent coils, feast motif; palette: green-black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Inara (Rare Unit) `hittite-inara`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives
- **Canonical appearance:** goddess, protective/hunting aspect, dignified; long robe, horned crown variant
- **Body/head/limbs:** goddess, protective/hunting aspect, dignified
- **Clothing:** long robe, horned crown variant
- **Weapons:** feast vessel, rope
- **Symbols:** feast vessel, rope
- **Colours:** red, gold, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Must-not-change:** Keep exactly: goddess, protective/hunting aspect, dignified; signature: feast vessel, rope; palette: red, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Disappearing God Mist (Rare Spell) `hittite-disappearing-god-mist`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives
- **Canonical appearance:** fertility mist withdrawing/returning over fields, bee motif, no body; n/a
- **Body/head/limbs:** fertility mist withdrawing/returning over fields, bee motif, no body
- **Clothing:** n/a
- **Weapons:** bee, mist, wheat
- **Symbols:** bee, mist, wheat
- **Colours:** mist white, wheat gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Must-not-change:** Keep exactly: fertility mist withdrawing/returning over fields, bee motif, no body; signature: bee, mist, wheat; palette: mist white, wheat gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Telipinu (Epic Unit) `hittite-telipinu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives
- **Canonical appearance:** youthful agriculture god, calm after anger; robes, cap variant
- **Body/head/limbs:** youthful agriculture god, calm after anger
- **Clothing:** robes, cap variant
- **Weapons:** wheat, vine, eagle/bee symbols
- **Symbols:** wheat, vine, eagle/bee symbols
- **Colours:** green, gold, earth
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Must-not-change:** Keep exactly: youthful agriculture god, calm after anger; signature: wheat, vine, eagle/bee symbols; palette: green, gold, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lion Gate (Epic Artefact) `hittite-lion-gate`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives
- **Canonical appearance:** stone gate with paired lion statues, Hattusa style; n/a
- **Body/head/limbs:** stone gate with paired lion statues, Hattusa style
- **Clothing:** n/a
- **Weapons:** lions, gate
- **Symbols:** lions, gate
- **Colours:** limestone, bronze
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Must-not-change:** Keep exactly: stone gate with paired lion statues, Hattusa style; signature: lions, gate; palette: limestone, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sun Goddess of Arinna (Legendary Unit) `hittite-sun-goddess-of-arinna`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives
- **Canonical appearance:** supreme goddess, regal, seated/standing with disc variant; long robe, horned crown, jewellery
- **Body/head/limbs:** supreme goddess, regal, seated/standing with disc variant
- **Clothing:** long robe, horned crown, jewellery
- **Weapons:** sun disc, sceptre
- **Symbols:** sun disc, sceptre
- **Colours:** gold, white, red
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Must-not-change:** Keep exactly: supreme goddess, regal, seated/standing with disc variant; signature: sun disc, sceptre; palette: gold, white, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tarhunna (Legendary Unit) `hittite-tarhunna`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives
- **Canonical appearance:** bearded storm god, pointed cap, standing on mountain gods variant; short tunic, cloak
- **Body/head/limbs:** bearded storm god, pointed cap, standing on mountain gods variant
- **Clothing:** short tunic, cloak
- **Weapons:** triple thunderbolt, mace, bulls
- **Symbols:** triple thunderbolt, mace, bulls
- **Colours:** storm blue, bronze, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).
- **Must-not-change:** Keep exactly: bearded storm god, pointed cap, standing on mountain gods variant; signature: triple thunderbolt, mace, bulls; palette: storm blue, bronze, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 17. Armenian — Gods of the Highlands — Phase 2

- **Region:** Armenian Highlands · **Family:** Caucasus & Anatolia
- **Hero power:** Dragon-Slayer's Birth: fire and sun empower your strongest unit
- **Arena:** Mount Ararat view, highland temple, apricot orchards
- **Voice profile:** Armenian epithets checked, duduk and dhol, hymn cadence
- **Cross-myth fusion:** Vahagn + Heracles (Greek) = Dragon-Slayers
- **Respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Highland Archer | `armenian-highland-archer` |
| Common | Unit | Vishap Dragon | `armenian-vishap-dragon` |
| Rare | Unit | Astghik | `armenian-astghik` |
| Rare | Spell | Birth Song of Vahagn | `armenian-birth-song-of-vahagn` |
| Epic | Unit | Mihr | `armenian-mihr` |
| Epic | Artefact | Khachkar Stone | `armenian-khachkar-stone` |
| Legendary | Unit | Anahit | `armenian-anahit` |
| Legendary | Unit | Vahagn | `armenian-vahagn` |

### Research sheets (per character — verify before making)

#### Highland Archer (Common Unit) `armenian-highland-archer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs
- **Canonical appearance:** human archer, beard variant; wool tunic, cloak, cap
- **Body/head/limbs:** human archer, beard variant
- **Clothing:** wool tunic, cloak, cap
- **Weapons:** bow, quiver, dagger
- **Symbols:** bow, quiver, dagger
- **Colours:** earth red, wool grey, bronze
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Must-not-change:** Keep exactly: human archer, beard variant; signature: bow, quiver, dagger; palette: earth red, wool grey, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Vishap Dragon (Common Unit) `armenian-vishap-dragon`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs
- **Canonical appearance:** serpentine dragon, stone vishap-stele form variant; none
- **Body/head/limbs:** serpentine dragon, stone vishap-stele form variant
- **Clothing:** none
- **Weapons:** water, storm clouds
- **Symbols:** water, storm clouds
- **Colours:** stone grey, river blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Must-not-change:** Keep exactly: serpentine dragon, stone vishap-stele form variant; signature: water, storm clouds; palette: stone grey, river blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Astghik (Rare Unit) `armenian-astghik`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs
- **Canonical appearance:** goddess of love/water, star association, youthful; flowing robes, jewellery
- **Body/head/limbs:** goddess of love/water, star association, youthful
- **Clothing:** flowing robes, jewellery
- **Weapons:** star, roses, water vessel
- **Symbols:** star, roses, water vessel
- **Colours:** rose, silver, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Must-not-change:** Keep exactly: goddess of love/water, star association, youthful; signature: star, roses, water vessel; palette: rose, silver, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Birth Song of Vahagn (Rare Spell) `armenian-birth-song-of-vahagn`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs
- **Canonical appearance:** reed in purple sea, flame and sun rising, no body; n/a
- **Body/head/limbs:** reed in purple sea, flame and sun rising, no body
- **Clothing:** n/a
- **Weapons:** reed, flame, sun
- **Symbols:** reed, flame, sun
- **Colours:** purple sea, flame gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Must-not-change:** Keep exactly: reed in purple sea, flame and sun rising, no body; signature: reed, flame, sun; palette: purple sea, flame gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mihr (Epic Unit) `armenian-mihr`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs
- **Canonical appearance:** god of light/covenant, radiant youthful; robes, crown variant
- **Body/head/limbs:** god of light/covenant, radiant youthful
- **Clothing:** robes, crown variant
- **Weapons:** sun rays, covenant ring
- **Symbols:** sun rays, covenant ring
- **Colours:** gold, white, sky blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Must-not-change:** Keep exactly: god of light/covenant, radiant youthful; signature: sun rays, covenant ring; palette: gold, white, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Khachkar Stone (Epic Artefact) `armenian-khachkar-stone`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs
- **Canonical appearance:** carved cross-stone — Christian heritage: use only as cultural artefact with respect, or replace with pre-Christian stele if consultant advises; n/a
- **Body/head/limbs:** carved cross-stone — Christian heritage: use only as cultural artefact with respect, or replace with pre-Christian stele if consultant advises
- **Clothing:** n/a
- **Weapons:** carved rosette, interlace (accurate)
- **Symbols:** carved rosette, interlace (accurate)
- **Colours:** tuff stone pink/grey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Must-not-change:** Keep exactly: carved cross-stone — Christian heritage: use only as cultural artefact with respect, or replace with pre-Christian stele if consultant advises; signature: carved rosette, interlace (accurate); palette: tuff stone pink/grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Anahit (Legendary Unit) `armenian-anahit`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs
- **Canonical appearance:** great mother goddess, regal, fertility/water; long robe, crown, jewellery
- **Body/head/limbs:** great mother goddess, regal, fertility/water
- **Clothing:** long robe, crown, jewellery
- **Weapons:** water vessel, wheat, lion variant
- **Symbols:** water vessel, wheat, lion variant
- **Colours:** gold, white, river blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Must-not-change:** Keep exactly: great mother goddess, regal, fertility/water; signature: water vessel, wheat, lion variant; palette: gold, white, river blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Vahagn (Legendary Unit) `armenian-vahagn`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs
- **Canonical appearance:** dragon-slayer god, fiery hair, sun-like eyes in birth hymn; armour/robes variant
- **Body/head/limbs:** dragon-slayer god, fiery hair, sun-like eyes in birth hymn
- **Clothing:** armour/robes variant
- **Weapons:** sword, dragon, flame
- **Symbols:** sword, dragon, flame
- **Colours:** flame red, gold, bronze
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.
- **Must-not-change:** Keep exactly: dragon-slayer god, fiery hair, sun-like eyes in birth hymn; signature: sword, dragon, flame; palette: flame red, gold, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 18. Caucasus — Nart Sagas — Phase 3

- **Region:** North Caucasus · **Family:** Caucasus & Anatolia
- **Hero power:** Nart Feast: heroes grow stronger together, weaker alone
- **Arena:** Elbrus/Kazbek peaks, stone towers, mountain feast hall
- **Voice profile:** Epic saga cadence, names in Circassian/Ossetian/Abkhaz variants noted, panduri/drum
- **Cross-myth fusion:** Sosruko + Prometheus (Greek) = Fire-Bringers of the Caucasus
- **Respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Nart Horseman | `caucasus-nart-horseman` |
| Common | Unit | Tlepsh the Smith | `caucasus-tlepsh-the-smith` |
| Rare | Unit | Badynoko | `caucasus-badynoko` |
| Rare | Spell | Fire Stolen from Giant | `caucasus-fire-stolen-from-giant` |
| Epic | Unit | Batraz | `caucasus-batraz` |
| Epic | Artefact | Sword of the Narts | `caucasus-sword-of-the-narts` |
| Legendary | Unit | Satanaya | `caucasus-satanaya` |
| Legendary | Unit | Sosruko | `caucasus-sosruko` |

### Research sheets (per character — verify before making)

#### Nart Horseman (Common Unit) `caucasus-nart-horseman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record
- **Canonical appearance:** human hero on mountain horse, cloak flying; cherkeska-style coat (period checked), papakha variant
- **Body/head/limbs:** human hero on mountain horse, cloak flying
- **Clothing:** cherkeska-style coat (period checked), papakha variant
- **Weapons:** sabre, bow, shield
- **Symbols:** sabre, bow, shield
- **Colours:** black, silver, mountain grey
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Must-not-change:** Keep exactly: human hero on mountain horse, cloak flying; signature: sabre, bow, shield; palette: black, silver, mountain grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tlepsh the Smith (Common Unit) `caucasus-tlepsh-the-smith`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record
- **Canonical appearance:** smith hero, muscular arms, forge glow; smith apron, rolled sleeves
- **Body/head/limbs:** smith hero, muscular arms, forge glow
- **Clothing:** smith apron, rolled sleeves
- **Weapons:** hammer, anvil, sickle invention motif
- **Symbols:** hammer, anvil, sickle invention motif
- **Colours:** iron, forge orange
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Must-not-change:** Keep exactly: smith hero, muscular arms, forge glow; signature: hammer, anvil, sickle invention motif; palette: iron, forge orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Badynoko (Rare Unit) `caucasus-badynoko`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record
- **Canonical appearance:** hero of courage, stern, feast-averse in Circassian tales; warrior dress
- **Body/head/limbs:** hero of courage, stern, feast-averse in Circassian tales
- **Clothing:** warrior dress
- **Weapons:** sword, shield
- **Symbols:** sword, shield
- **Colours:** steel, dark wool
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Must-not-change:** Keep exactly: hero of courage, stern, feast-averse in Circassian tales; signature: sword, shield; palette: steel, dark wool. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Fire Stolen from Giant (Rare Spell) `caucasus-fire-stolen-from-giant`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record
- **Canonical appearance:** flame carried down mountain in darkness, no body; n/a
- **Body/head/limbs:** flame carried down mountain in darkness, no body
- **Clothing:** n/a
- **Weapons:** firebrand, mountain path
- **Symbols:** firebrand, mountain path
- **Colours:** flame gold, night blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Must-not-change:** Keep exactly: flame carried down mountain in darkness, no body; signature: firebrand, mountain path; palette: flame gold, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Batraz (Epic Unit) `caucasus-batraz`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record
- **Canonical appearance:** greatest Nart warrior, steel-like body in Ossetian telling; armour, cloak
- **Body/head/limbs:** greatest Nart warrior, steel-like body in Ossetian telling
- **Clothing:** armour, cloak
- **Weapons:** sword, shield
- **Symbols:** sword, shield
- **Colours:** steel, white, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Must-not-change:** Keep exactly: greatest Nart warrior, steel-like body in Ossetian telling; signature: sword, shield; palette: steel, white, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sword of the Narts (Epic Artefact) `caucasus-sword-of-the-narts`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record
- **Canonical appearance:** heroic sword, mountain motif pommel; n/a
- **Body/head/limbs:** heroic sword, mountain motif pommel
- **Clothing:** n/a
- **Weapons:** sword
- **Symbols:** sword
- **Colours:** steel, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Must-not-change:** Keep exactly: heroic sword, mountain motif pommel; signature: sword; palette: steel, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Satanaya (Legendary Unit) `caucasus-satanaya`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record
- **Canonical appearance:** mother/matron of Narts, wise, beautiful, unfading youth in tales; elegant dress (regional checked), jewellery
- **Body/head/limbs:** mother/matron of Narts, wise, beautiful, unfading youth in tales
- **Clothing:** elegant dress (regional checked), jewellery
- **Weapons:** counsel, golden cup variant
- **Symbols:** counsel, golden cup variant
- **Colours:** gold, white, deep red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Must-not-change:** Keep exactly: mother/matron of Narts, wise, beautiful, unfading youth in tales; signature: counsel, golden cup variant; palette: gold, white, deep red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sosruko (Legendary Unit) `caucasus-sosruko`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record
- **Canonical appearance:** stone-born hero, invulnerable except knees (Circassian), cunning; warrior dress, cloak
- **Body/head/limbs:** stone-born hero, invulnerable except knees (Circassian), cunning
- **Clothing:** warrior dress, cloak
- **Weapons:** sword, fire motif
- **Symbols:** sword, fire motif
- **Colours:** stone grey, flame gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.
- **Must-not-change:** Keep exactly: stone-born hero, invulnerable except knees (Circassian), cunning; signature: sword, fire motif; palette: stone grey, flame gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 19. Finnish — Kalevala Singers — Phase 2

- **Region:** Finland / Karelia · **Family:** Northern Europe
- **Hero power:** Song of Creation: sing a unit into being from fragments
- **Arena:** Birch forest, lake, northern lights, Pohjola ice in distance
- **Voice profile:** Rune-singing trochaic cadence, kantele, alliteration
- **Cross-myth fusion:** Väinämöinen + Odin (Norse) = Old Singers of the North
- **Respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Kantele Player | `finnish-kantele-player` |
| Common | Unit | Hiisi Elk | `finnish-hiisi-elk` |
| Rare | Unit | Lemminkäinen | `finnish-lemminkainen` |
| Rare | Spell | Song That Binds | `finnish-song-that-binds` |
| Epic | Unit | Louhi | `finnish-louhi` |
| Epic | Artefact | Sampo | `finnish-sampo` |
| Legendary | Unit | Ilmarinen | `finnish-ilmarinen` |
| Legendary | Unit | Väinämöinen | `finnish-vainamoinen` |

### Research sheets (per character — verify before making)

#### Kantele Player (Common Unit) `finnish-kantele-player`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections
- **Canonical appearance:** human singer, elder/youth variant, seated with kantele; wool tunic, belt, cloak
- **Body/head/limbs:** human singer, elder/youth variant, seated with kantele
- **Clothing:** wool tunic, belt, cloak
- **Weapons:** kantele (pike-jaw/birch in myth)
- **Symbols:** kantele (pike-jaw/birch in myth)
- **Colours:** birch white, wool grey, lake blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Must-not-change:** Keep exactly: human singer, elder/youth variant, seated with kantele; signature: kantele (pike-jaw/birch in myth); palette: birch white, wool grey, lake blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hiisi Elk (Common Unit) `finnish-hiisi-elk`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections
- **Canonical appearance:** great elk of the forest, antlers, swift legs; none
- **Body/head/limbs:** great elk of the forest, antlers, swift legs
- **Clothing:** none
- **Weapons:** antlers, forest mist
- **Symbols:** antlers, forest mist
- **Colours:** elk brown, mist white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Must-not-change:** Keep exactly: great elk of the forest, antlers, swift legs; signature: antlers, forest mist; palette: elk brown, mist white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lemminkäinen (Rare Unit) `finnish-lemminkainen`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections
- **Canonical appearance:** reckless youthful hero, handsome, sword at side; tunic, cloak, sword belt
- **Body/head/limbs:** reckless youthful hero, handsome, sword at side
- **Clothing:** tunic, cloak, sword belt
- **Weapons:** sword, skis variant
- **Symbols:** sword, skis variant
- **Colours:** red, steel, snow white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Must-not-change:** Keep exactly: reckless youthful hero, handsome, sword at side; signature: sword, skis variant; palette: red, steel, snow white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Song That Binds (Rare Spell) `finnish-song-that-binds`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections
- **Canonical appearance:** sung words as golden threads binding foe, no body; n/a
- **Body/head/limbs:** sung words as golden threads binding foe, no body
- **Clothing:** n/a
- **Weapons:** song threads, kantele notes
- **Symbols:** song threads, kantele notes
- **Colours:** gold, lake blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Must-not-change:** Keep exactly: sung words as golden threads binding foe, no body; signature: song threads, kantele notes; palette: gold, lake blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Louhi (Epic Unit) `finnish-louhi`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections
- **Canonical appearance:** mistress of Pohjola, powerful matriarch, eagle form variant; dark northern garments, jewellery
- **Body/head/limbs:** mistress of Pohjola, powerful matriarch, eagle form variant
- **Clothing:** dark northern garments, jewellery
- **Weapons:** frost, disease winds (dignified, not hag caricature)
- **Symbols:** frost, disease winds (dignified, not hag caricature)
- **Colours:** ice blue, black, silver
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Must-not-change:** Keep exactly: mistress of Pohjola, powerful matriarch, eagle form variant; signature: frost, disease winds (dignified, not hag caricature); palette: ice blue, black, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sampo (Epic Artefact) `finnish-sampo`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections
- **Canonical appearance:** mysterious mill/device grinding flour, salt, gold — form deliberately wondrous, lid decorated; n/a
- **Body/head/limbs:** mysterious mill/device grinding flour, salt, gold — form deliberately wondrous, lid decorated
- **Clothing:** n/a
- **Weapons:** mill, prosperity streams
- **Symbols:** mill, prosperity streams
- **Colours:** gold, white flour, salt silver
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Must-not-change:** Keep exactly: mysterious mill/device grinding flour, salt, gold — form deliberately wondrous, lid decorated; signature: mill, prosperity streams; palette: gold, white flour, salt silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ilmarinen (Legendary Unit) `finnish-ilmarinen`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections
- **Canonical appearance:** eternal smith, strong arms, forge-worn; smith apron, rolled sleeves
- **Body/head/limbs:** eternal smith, strong arms, forge-worn
- **Clothing:** smith apron, rolled sleeves
- **Weapons:** hammer, anvil, forged sky motif
- **Symbols:** hammer, anvil, forged sky motif
- **Colours:** iron, forge orange, sky blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Must-not-change:** Keep exactly: eternal smith, strong arms, forge-worn; signature: hammer, anvil, forged sky motif; palette: iron, forge orange, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Väinämöinen (Legendary Unit) `finnish-vainamoinen`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections
- **Canonical appearance:** ancient sage-singer, long white beard, wise eyes; long robe/cloak, belt
- **Body/head/limbs:** ancient sage-singer, long white beard, wise eyes
- **Clothing:** long robe/cloak, belt
- **Weapons:** kantele, song, boat variant
- **Symbols:** kantele, song, boat variant
- **Colours:** white, lake blue, birch
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.
- **Must-not-change:** Keep exactly: ancient sage-singer, long white beard, wise eyes; signature: kantele, song, boat variant; palette: white, lake blue, birch. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 20. Baltic — Dievas, Perkūnas & Saulė — Phase 2

- **Region:** Lithuania / Latvia / Old Prussia · **Family:** Northern Europe
- **Hero power:** Laima's Thread: fate fixes one unit's health — it cannot fall below 1 this turn
- **Arena:** Oak grove, amber coast, sun chariot over fields
- **Voice profile:** Daina song cadence, Lithuanian/Latvian names distinguished, kokle/gusli
- **Cross-myth fusion:** Perkūnas + Thor (Norse) = Oak Thunder
- **Respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Amber Gatherer | `baltic-amber-gatherer` |
| Common | Unit | Aitvaras | `baltic-aitvaras` |
| Rare | Unit | Žemyna | `baltic-zemyna` |
| Rare | Spell | Daina of Fate | `baltic-daina-of-fate` |
| Epic | Unit | Velnias | `baltic-velnias` |
| Epic | Artefact | Amber Sun Disc | `baltic-amber-sun-disc` |
| Legendary | Unit | Saulė | `baltic-saule` |
| Legendary | Unit | Perkūnas | `baltic-perkunas` |

### Research sheets (per character — verify before making)

#### Amber Gatherer (Common Unit) `baltic-amber-gatherer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles
- **Canonical appearance:** human coastal gatherer, basket of amber; linen garments, woven sash (pattern checked)
- **Body/head/limbs:** human coastal gatherer, basket of amber
- **Clothing:** linen garments, woven sash (pattern checked)
- **Weapons:** amber, net
- **Symbols:** amber, net
- **Colours:** amber gold, linen white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Must-not-change:** Keep exactly: human coastal gatherer, basket of amber; signature: amber, net; palette: amber gold, linen white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Aitvaras (Common Unit) `baltic-aitvaras`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles
- **Canonical appearance:** household spirit, fiery flying serpent/drake form; none
- **Body/head/limbs:** household spirit, fiery flying serpent/drake form
- **Clothing:** none
- **Weapons:** grain/milk/gold gifts, fire trail
- **Symbols:** grain/milk/gold gifts, fire trail
- **Colours:** fire orange, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Must-not-change:** Keep exactly: household spirit, fiery flying serpent/drake form; signature: grain/milk/gold gifts, fire trail; palette: fire orange, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Žemyna (Rare Unit) `baltic-zemyna`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles
- **Canonical appearance:** earth goddess, mature, fertile fields; linen dress, woven sash, wreath variant
- **Body/head/limbs:** earth goddess, mature, fertile fields
- **Clothing:** linen dress, woven sash, wreath variant
- **Weapons:** sheaves, earth, offering bowl
- **Symbols:** sheaves, earth, offering bowl
- **Colours:** earth brown, wheat gold, green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Must-not-change:** Keep exactly: earth goddess, mature, fertile fields; signature: sheaves, earth, offering bowl; palette: earth brown, wheat gold, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Daina of Fate (Rare Spell) `baltic-daina-of-fate`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles
- **Canonical appearance:** sung fate thread over cradle/field, cuckoo motif, no body; n/a
- **Body/head/limbs:** sung fate thread over cradle/field, cuckoo motif, no body
- **Clothing:** n/a
- **Weapons:** thread, cuckoo, linden
- **Symbols:** thread, cuckoo, linden
- **Colours:** linden green, thread gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Must-not-change:** Keep exactly: sung fate thread over cradle/field, cuckoo motif, no body; signature: thread, cuckoo, linden; palette: linden green, thread gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Velnias (Epic Unit) `baltic-velnias`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles
- **Canonical appearance:** chthonic god, shapeshifter, cattle/dead associations — not simply 'devil' (Christian overlay noted); dark cloak, horned variant in folklore flagged
- **Body/head/limbs:** chthonic god, shapeshifter, cattle/dead associations — not simply 'devil' (Christian overlay noted)
- **Clothing:** dark cloak, horned variant in folklore flagged
- **Weapons:** staff, cattle, underworld gate
- **Symbols:** staff, cattle, underworld gate
- **Colours:** black, earth, silver
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Must-not-change:** Keep exactly: chthonic god, shapeshifter, cattle/dead associations — not simply 'devil' (Christian overlay noted); signature: staff, cattle, underworld gate; palette: black, earth, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Amber Sun Disc (Epic Artefact) `baltic-amber-sun-disc`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles
- **Canonical appearance:** amber disc with sun rays, Baltic amber; n/a
- **Body/head/limbs:** amber disc with sun rays, Baltic amber
- **Clothing:** n/a
- **Weapons:** amber, sun
- **Symbols:** amber, sun
- **Colours:** amber gold, honey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Must-not-change:** Keep exactly: amber disc with sun rays, Baltic amber; signature: amber, sun; palette: amber gold, honey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Saulė (Legendary Unit) `baltic-saule`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles
- **Canonical appearance:** sun goddess, radiant woman, chariot of copper horses; golden garments, crown/wreath
- **Body/head/limbs:** sun goddess, radiant woman, chariot of copper horses
- **Clothing:** golden garments, crown/wreath
- **Weapons:** sun chariot, loom variant
- **Symbols:** sun chariot, loom variant
- **Colours:** gold, copper, dawn pink
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Must-not-change:** Keep exactly: sun goddess, radiant woman, chariot of copper horses; signature: sun chariot, loom variant; palette: gold, copper, dawn pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Perkūnas (Legendary Unit) `baltic-perkunas`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles
- **Canonical appearance:** thunder god, red-bearded variant, goat chariot; cloak, armour variant
- **Body/head/limbs:** thunder god, red-bearded variant, goat chariot
- **Clothing:** cloak, armour variant
- **Weapons:** axe/hammer, lightning, oak
- **Symbols:** axe/hammer, lightning, oak
- **Colours:** red, iron, storm blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.
- **Must-not-change:** Keep exactly: thunder god, red-bearded variant, goat chariot; signature: axe/hammer, lightning, oak; palette: red, iron, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 21. Hungarian — Turul & World Tree — Phase 3

- **Region:** Hungary / Carpathian Basin · **Family:** Central Europe
- **Hero power:** World Tree: units on three lanes gain tiered blessings (upper/middle/lower)
- **Arena:** World Tree Világfa, steppe, Danube bend, golden apples
- **Voice profile:** Hungarian epithets checked, tárogató/cimbalom, regölés chant flavour
- **Cross-myth fusion:** Turul + Garuda (Hindu) = Sacred Birds (consultation-gated)
- **Respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Horse Archer | `hungarian-horse-archer` |
| Common | Unit | Tündér | `hungarian-tunder` |
| Rare | Unit | Hunor | `hungarian-hunor` |
| Rare | Spell | Regölés Chant | `hungarian-regoles-chant` |
| Epic | Unit | Sárkány | `hungarian-sarkany` |
| Epic | Artefact | Golden Apple of Világfa | `hungarian-golden-apple-of-vilagfa` |
| Legendary | Unit | Csodaszarvas | `hungarian-csodaszarvas` |
| Legendary | Unit | Turul | `hungarian-turul` |

### Research sheets (per character — verify before making)

#### Horse Archer (Common Unit) `hungarian-horse-archer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art
- **Canonical appearance:** human steppe archer on horse, composite bow drawn; felt cap, tunic, boots
- **Body/head/limbs:** human steppe archer on horse, composite bow drawn
- **Clothing:** felt cap, tunic, boots
- **Weapons:** composite bow, sabre, quiver
- **Symbols:** composite bow, sabre, quiver
- **Colours:** felt grey, leather, red accent
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Must-not-change:** Keep exactly: human steppe archer on horse, composite bow drawn; signature: composite bow, sabre, quiver; palette: felt grey, leather, red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tündér (Common Unit) `hungarian-tunder`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art
- **Canonical appearance:** fairy woman, beautiful, nature-associated, dancing variant; flowing white garments, flower wreath
- **Body/head/limbs:** fairy woman, beautiful, nature-associated, dancing variant
- **Clothing:** flowing white garments, flower wreath
- **Weapons:** nature magic, wishes
- **Symbols:** nature magic, wishes
- **Colours:** white, gold, meadow green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Must-not-change:** Keep exactly: fairy woman, beautiful, nature-associated, dancing variant; signature: nature magic, wishes; palette: white, gold, meadow green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hunor (Rare Unit) `hungarian-hunor`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art
- **Canonical appearance:** heroic ancestor hunter, youthful; hunter dress, cloak
- **Body/head/limbs:** heroic ancestor hunter, youthful
- **Clothing:** hunter dress, cloak
- **Weapons:** bow, spear, stag chase motif
- **Symbols:** bow, spear, stag chase motif
- **Colours:** leather, forest green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Must-not-change:** Keep exactly: heroic ancestor hunter, youthful; signature: bow, spear, stag chase motif; palette: leather, forest green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Regölés Chant (Rare Spell) `hungarian-regoles-chant`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art
- **Canonical appearance:** winter chant, miraculous stag with sun in antlers, no body; n/a
- **Body/head/limbs:** winter chant, miraculous stag with sun in antlers, no body
- **Clothing:** n/a
- **Weapons:** stag, sun, stars
- **Symbols:** stag, sun, stars
- **Colours:** winter white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Must-not-change:** Keep exactly: winter chant, miraculous stag with sun in antlers, no body; signature: stag, sun, stars; palette: winter white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sárkány (Epic Unit) `hungarian-sarkany`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art
- **Canonical appearance:** dragon, 1-7 heads in tales — choose documented count per sheet, serpentine; none
- **Body/head/limbs:** dragon, 1-7 heads in tales — choose documented count per sheet, serpentine
- **Clothing:** none
- **Weapons:** fire breath, cave hoard variant
- **Symbols:** fire breath, cave hoard variant
- **Colours:** green-black, fire orange
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Must-not-change:** Keep exactly: dragon, 1-7 heads in tales — choose documented count per sheet, serpentine; signature: fire breath, cave hoard variant; palette: green-black, fire orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Golden Apple of Világfa (Epic Artefact) `hungarian-golden-apple-of-vilagfa`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art
- **Canonical appearance:** golden apple from World Tree branches; n/a
- **Body/head/limbs:** golden apple from World Tree branches
- **Clothing:** n/a
- **Weapons:** apple, tree branches
- **Symbols:** apple, tree branches
- **Colours:** gold, leaf green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Must-not-change:** Keep exactly: golden apple from World Tree branches; signature: apple, tree branches; palette: gold, leaf green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Csodaszarvas (Legendary Unit) `hungarian-csodaszarvas`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art
- **Canonical appearance:** miraculous stag, white/golden, sun between antlers, moon on breast in regölés; none
- **Body/head/limbs:** miraculous stag, white/golden, sun between antlers, moon on breast in regölés
- **Clothing:** none
- **Weapons:** antlers, celestial marks
- **Symbols:** antlers, celestial marks
- **Colours:** white/gold, star silver
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Must-not-change:** Keep exactly: miraculous stag, white/golden, sun between antlers, moon on breast in regölés; signature: antlers, celestial marks; palette: white/gold, star silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Turul (Legendary Unit) `hungarian-turul`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art
- **Canonical appearance:** great falcon/eagle of prey, powerful wings, perched on World Tree; none
- **Body/head/limbs:** great falcon/eagle of prey, powerful wings, perched on World Tree
- **Clothing:** none
- **Weapons:** talons, guidance, sword variant in later emblems flagged
- **Symbols:** talons, guidance, sword variant in later emblems flagged
- **Colours:** brown/gold, sky blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).
- **Must-not-change:** Keep exactly: great falcon/eagle of prey, powerful wings, perched on World Tree; signature: talons, guidance, sword variant in later emblems flagged; palette: brown/gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 22. Basque — Mari of Anboto — Phase 3

- **Region:** Basque Country (Spain/France) · **Family:** Western Europe
- **Hero power:** Mari's Weather: choose rain (heal) or hail (damage) each turn
- **Arena:** Anboto cave peak, green Pyrenean valleys, cromlech stones
- **Voice profile:** Basque names checked, txistu and tambourine, mountain echo
- **Cross-myth fusion:** Mari + Gaia (Greek) = Earth Mothers of Cave & Olympus
- **Respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Shepherd of Aralar | `basque-shepherd-of-aralar` |
| Common | Unit | Lamia | `basque-lamia` |
| Rare | Unit | Basajaun | `basque-basajaun` |
| Rare | Spell | Storm of Sugaar | `basque-storm-of-sugaar` |
| Epic | Unit | Jentil | `basque-jentil` |
| Epic | Artefact | Golden Comb of Lamia | `basque-golden-comb-of-lamia` |
| Legendary | Unit | Sugaar | `basque-sugaar` |
| Legendary | Unit | Mari | `basque-mari` |

### Research sheets (per character — verify before making)

#### Shepherd of Aralar (Common Unit) `basque-shepherd-of-aralar`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore
- **Canonical appearance:** human shepherd, staff, mountain dog optional; wool garments, beret variant (period checked)
- **Body/head/limbs:** human shepherd, staff, mountain dog optional
- **Clothing:** wool garments, beret variant (period checked)
- **Weapons:** staff, sling
- **Symbols:** staff, sling
- **Colours:** wool grey, green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Must-not-change:** Keep exactly: human shepherd, staff, mountain dog optional; signature: staff, sling; palette: wool grey, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lamia (Common Unit) `basque-lamia`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore
- **Canonical appearance:** woman river spirit, bird feet (or fish tail regional), combing golden hair; flowing garments
- **Body/head/limbs:** woman river spirit, bird feet (or fish tail regional), combing golden hair
- **Clothing:** flowing garments
- **Weapons:** golden comb, river
- **Symbols:** golden comb, river
- **Colours:** gold hair, river teal
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Must-not-change:** Keep exactly: woman river spirit, bird feet (or fish tail regional), combing golden hair; signature: golden comb, river; palette: gold hair, river teal. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Basajaun (Rare Unit) `basque-basajaun`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore
- **Canonical appearance:** hairy wild man, lord of forest, one claw-shaped foot in some tales; hair-covered body, minimal garments
- **Body/head/limbs:** hairy wild man, lord of forest, one claw-shaped foot in some tales
- **Clothing:** hair-covered body, minimal garments
- **Weapons:** staff, forest crafts, flock protection
- **Symbols:** staff, forest crafts, flock protection
- **Colours:** dark brown hair, forest green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Must-not-change:** Keep exactly: hairy wild man, lord of forest, one claw-shaped foot in some tales; signature: staff, forest crafts, flock protection; palette: dark brown hair, forest green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Storm of Sugaar (Rare Spell) `basque-storm-of-sugaar`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore
- **Canonical appearance:** thunderstorm between peaks, serpent cloud, no body; n/a
- **Body/head/limbs:** thunderstorm between peaks, serpent cloud, no body
- **Clothing:** n/a
- **Weapons:** lightning, cloud serpent
- **Symbols:** lightning, cloud serpent
- **Colours:** storm grey, lightning white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Must-not-change:** Keep exactly: thunderstorm between peaks, serpent cloud, no body; signature: lightning, cloud serpent; palette: storm grey, lightning white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Jentil (Epic Unit) `basque-jentil`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore
- **Canonical appearance:** giant of old age, immense strength, megalith builder; rough garments
- **Body/head/limbs:** giant of old age, immense strength, megalith builder
- **Clothing:** rough garments
- **Weapons:** boulder, megalith stones
- **Symbols:** boulder, megalith stones
- **Colours:** stone grey, earth
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Must-not-change:** Keep exactly: giant of old age, immense strength, megalith builder; signature: boulder, megalith stones; palette: stone grey, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Golden Comb of Lamia (Epic Artefact) `basque-golden-comb-of-lamia`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore
- **Canonical appearance:** golden comb, river motif; n/a
- **Body/head/limbs:** golden comb, river motif
- **Clothing:** n/a
- **Weapons:** comb
- **Symbols:** comb
- **Colours:** gold, river teal
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Must-not-change:** Keep exactly: golden comb, river motif; signature: comb; palette: gold, river teal. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sugaar (Legendary Unit) `basque-sugaar`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore
- **Canonical appearance:** serpent/dragon or man form — choose one, storm consort of Mari; scales or dark garments variant
- **Body/head/limbs:** serpent/dragon or man form — choose one, storm consort of Mari
- **Clothing:** scales or dark garments variant
- **Weapons:** storm, lightning
- **Symbols:** storm, lightning
- **Colours:** black-green scales, storm blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Must-not-change:** Keep exactly: serpent/dragon or man form — choose one, storm consort of Mari; signature: storm, lightning; palette: black-green scales, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mari (Legendary Unit) `basque-mari`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Barandiarán collections; Basque legends (Webster); place-name lore
- **Canonical appearance:** supreme goddess, woman form with fiery hair variant, cave-dwelling, shape-shifter; elegant dark/red garments variant
- **Body/head/limbs:** supreme goddess, woman form with fiery hair variant, cave-dwelling, shape-shifter
- **Clothing:** elegant dark/red garments variant
- **Weapons:** weather, justice, cave flame
- **Symbols:** weather, justice, cave flame
- **Colours:** red, black, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.
- **Must-not-change:** Keep exactly: supreme goddess, woman form with fiery hair variant, cave-dwelling, shape-shifter; signature: weather, justice, cave flame; palette: red, black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 23. Etruscan — Gods of the Twelve Cities — Phase 3

- **Region:** Etruria (Tuscany, Italy) · **Family:** Classical Mediterranean
- **Hero power:** Haruspicy: read the liver — preview opponent's next card
- **Arena:** Tufa tombs, bronze mirrors, cypress hills
- **Voice profile:** Etruscan names (fragmentary — flagged), aulos and lyre
- **Cross-myth fusion:** Tinia + Jupiter (Roman) = Sky Kings of Etruria & Rome
- **Respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Etruscan Hoplite | `etruscan-etruscan-hoplite` |
| Common | Unit | Vanth | `etruscan-vanth` |
| Rare | Unit | Charun | `etruscan-charun` |
| Rare | Spell | Lightning Divination | `etruscan-lightning-divination` |
| Epic | Unit | Turan | `etruscan-turan` |
| Epic | Artefact | Bronze Liver | `etruscan-bronze-liver` |
| Legendary | Unit | Uni | `etruscan-uni` |
| Legendary | Unit | Tinia | `etruscan-tinia` |

### Research sheets (per character — verify before making)

#### Etruscan Hoplite (Common Unit) `etruscan-etruscan-hoplite`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans
- **Canonical appearance:** human warrior, Corinthian-style helmet variant; bronze cuirass, tunic
- **Body/head/limbs:** human warrior, Corinthian-style helmet variant
- **Clothing:** bronze cuirass, tunic
- **Weapons:** spear, round shield
- **Symbols:** spear, round shield
- **Colours:** bronze, red, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Must-not-change:** Keep exactly: human warrior, Corinthian-style helmet variant; signature: spear, round shield; palette: bronze, red, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Vanth (Common Unit) `etruscan-vanth`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans
- **Canonical appearance:** winged female death spirit, youthful, key/torch; short tunic, boots, wings
- **Body/head/limbs:** winged female death spirit, youthful, key/torch
- **Clothing:** short tunic, boots, wings
- **Weapons:** key, torch, scroll variant
- **Symbols:** key, torch, scroll variant
- **Colours:** dark wings, gold, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Must-not-change:** Keep exactly: winged female death spirit, youthful, key/torch; signature: key, torch, scroll variant; palette: dark wings, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Charun (Rare Unit) `etruscan-charun`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans
- **Canonical appearance:** death demon, blue-grey skin variant, hooked nose, pointed ears in art; short tunic
- **Body/head/limbs:** death demon, blue-grey skin variant, hooked nose, pointed ears in art
- **Clothing:** short tunic
- **Weapons:** mallet/hammer
- **Symbols:** mallet/hammer
- **Colours:** blue-grey, black, red
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Must-not-change:** Keep exactly: death demon, blue-grey skin variant, hooked nose, pointed ears in art; signature: mallet/hammer; palette: blue-grey, black, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lightning Divination (Rare Spell) `etruscan-lightning-divination`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans
- **Canonical appearance:** lightning over templum sky divisions, no body; n/a
- **Body/head/limbs:** lightning over templum sky divisions, no body
- **Clothing:** n/a
- **Weapons:** lightning, sky grid
- **Symbols:** lightning, sky grid
- **Colours:** storm blue, white, bronze
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Must-not-change:** Keep exactly: lightning over templum sky divisions, no body; signature: lightning, sky grid; palette: storm blue, white, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Turan (Epic Unit) `etruscan-turan`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans
- **Canonical appearance:** goddess of love, youthful, wings variant, dove/swan; flowing garments, jewellery
- **Body/head/limbs:** goddess of love, youthful, wings variant, dove/swan
- **Clothing:** flowing garments, jewellery
- **Weapons:** dove, mirror
- **Symbols:** dove, mirror
- **Colours:** rose, gold, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Must-not-change:** Keep exactly: goddess of love, youthful, wings variant, dove/swan; signature: dove, mirror; palette: rose, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Bronze Liver (Epic Artefact) `etruscan-bronze-liver`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans
- **Canonical appearance:** bronze liver model with inscribed regions (accurate layout or stylised-flagged); n/a
- **Body/head/limbs:** bronze liver model with inscribed regions (accurate layout or stylised-flagged)
- **Clothing:** n/a
- **Weapons:** liver, inscriptions
- **Symbols:** liver, inscriptions
- **Colours:** bronze, patina green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Must-not-change:** Keep exactly: bronze liver model with inscribed regions (accurate layout or stylised-flagged); signature: liver, inscriptions; palette: bronze, patina green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Uni (Legendary Unit) `etruscan-uni`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans
- **Canonical appearance:** supreme goddess, regal, goatskin cloak variant in art; long robe, diadem
- **Body/head/limbs:** supreme goddess, regal, goatskin cloak variant in art
- **Clothing:** long robe, diadem
- **Weapons:** sceptre, goatskin, pomegranate variant
- **Symbols:** sceptre, goatskin, pomegranate variant
- **Colours:** white, gold, purple
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Must-not-change:** Keep exactly: supreme goddess, regal, goatskin cloak variant in art; signature: sceptre, goatskin, pomegranate variant; palette: white, gold, purple. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tinia (Legendary Unit) `etruscan-tinia`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans
- **Canonical appearance:** sky god, bearded, thunderbolt in hand; cloak, laurel variant
- **Body/head/limbs:** sky god, bearded, thunderbolt in hand
- **Clothing:** cloak, laurel variant
- **Weapons:** triple thunderbolt, sceptre
- **Symbols:** triple thunderbolt, sceptre
- **Colours:** white, gold, storm blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.
- **Must-not-change:** Keep exactly: sky god, bearded, thunderbolt in hand; signature: triple thunderbolt, sceptre; palette: white, gold, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 24. Sámi — Sun, Wind & Reindeer — Phase 4

- **Region:** Sápmi (Norway/Sweden/Finland/Russia) · **Family:** Northern Europe
- **Hero power:** Beaivi's Return: after darkness, dawn heals and reveals
- **Arena:** Tundra, reindeer herd, aurora, lavvu silhouette (respectful, not costume)
- **Voice profile:** Sámi languages distinguished, joik-inspired only with Sámi musician/consultant — never imitation joik as SFX
- **Cross-myth fusion:** Beaivi + Saulė (Baltic) = Sun Mothers of the North
- **Respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Reindeer Guardian | `sami-reindeer-guardian` |
| Common | Unit | Bieggolmai | `sami-bieggolmai` |
| Rare | Unit | Sáráhkká | `sami-sarahkka` |
| Rare | Spell | Aurora Veil | `sami-aurora-veil` |
| Epic | Unit | Horagalles | `sami-horagalles` |
| Epic | Artefact | Sun Disc of Beaivi | `sami-sun-disc-of-beaivi` |
| Legendary | Unit | Máttaráhkká | `sami-mattarahkka` |
| Legendary | Unit | Beaivi | `sami-beaivi` |

### Research sheets (per character — verify before making)

#### Reindeer Guardian (Common Unit) `sami-reindeer-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship
- **Canonical appearance:** reindeer, large antlers, winter coat — animal form, no human costume; none
- **Body/head/limbs:** reindeer, large antlers, winter coat — animal form, no human costume
- **Clothing:** none
- **Weapons:** antlers, aurora light
- **Symbols:** antlers, aurora light
- **Colours:** white/grey, aurora green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Must-not-change:** Keep exactly: reindeer, large antlers, winter coat — animal form, no human costume; signature: antlers, aurora light; palette: white/grey, aurora green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Bieggolmai (Common Unit) `sami-bieggolmai`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship
- **Canonical appearance:** wind god, man of winds, flowing form; wind-blown garments (consultant-checked)
- **Body/head/limbs:** wind god, man of winds, flowing form
- **Clothing:** wind-blown garments (consultant-checked)
- **Weapons:** wind, weather
- **Symbols:** wind, weather
- **Colours:** wind grey, blue, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Must-not-change:** Keep exactly: wind god, man of winds, flowing form; signature: wind, weather; palette: wind grey, blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sáráhkká (Rare Unit) `sami-sarahkka`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship
- **Canonical appearance:** goddess of childbirth/fertility, hearth association; garments consultant-checked, no copied gákti patterns
- **Body/head/limbs:** goddess of childbirth/fertility, hearth association
- **Clothing:** garments consultant-checked, no copied gákti patterns
- **Weapons:** hearth fire, cradle motif
- **Symbols:** hearth fire, cradle motif
- **Colours:** hearth orange, earth, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Must-not-change:** Keep exactly: goddess of childbirth/fertility, hearth association; signature: hearth fire, cradle motif; palette: hearth orange, earth, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Aurora Veil (Rare Spell) `sami-aurora-veil`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship
- **Canonical appearance:** northern lights over tundra, no body; n/a
- **Body/head/limbs:** northern lights over tundra, no body
- **Clothing:** n/a
- **Weapons:** aurora curtains
- **Symbols:** aurora curtains
- **Colours:** aurora green/purple, night blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Must-not-change:** Keep exactly: northern lights over tundra, no body; signature: aurora curtains; palette: aurora green/purple, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Horagalles (Epic Unit) `sami-horagalles`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship
- **Canonical appearance:** thunder god, hammer-wielding variant; garments consultant-checked
- **Body/head/limbs:** thunder god, hammer-wielding variant
- **Clothing:** garments consultant-checked
- **Weapons:** hammer, lightning, rainbow
- **Symbols:** hammer, lightning, rainbow
- **Colours:** storm blue, iron, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Must-not-change:** Keep exactly: thunder god, hammer-wielding variant; signature: hammer, lightning, rainbow; palette: storm blue, iron, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sun Disc of Beaivi (Epic Artefact) `sami-sun-disc-of-beaivi`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship
- **Canonical appearance:** sun disc with rays — generic, not copied drum iconography; n/a
- **Body/head/limbs:** sun disc with rays — generic, not copied drum iconography
- **Clothing:** n/a
- **Weapons:** sun disc
- **Symbols:** sun disc
- **Colours:** gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Must-not-change:** Keep exactly: sun disc with rays — generic, not copied drum iconography; signature: sun disc; palette: gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Máttaráhkká (Legendary Unit) `sami-mattarahkka`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship
- **Canonical appearance:** foremother goddess, earth/birth, mature dignity; garments consultant-checked
- **Body/head/limbs:** foremother goddess, earth/birth, mature dignity
- **Clothing:** garments consultant-checked
- **Weapons:** earth, childbirth protection
- **Symbols:** earth, childbirth protection
- **Colours:** earth brown, white, red accent
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Must-not-change:** Keep exactly: foremother goddess, earth/birth, mature dignity; signature: earth, childbirth protection; palette: earth brown, white, red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Beaivi (Legendary Unit) `sami-beaivi`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship
- **Canonical appearance:** sun goddess/mother of humankind (gender varies by region — sheet specifies); radiant garments consultant-checked
- **Body/head/limbs:** sun goddess/mother of humankind (gender varies by region — sheet specifies)
- **Clothing:** radiant garments consultant-checked
- **Weapons:** sun rays, reindeer along rays in tradition
- **Symbols:** sun rays, reindeer along rays in tradition
- **Colours:** gold, white, dawn pink
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.
- **Must-not-change:** Keep exactly: sun goddess/mother of humankind (gender varies by region — sheet specifies); signature: sun rays, reindeer along rays in tradition; palette: gold, white, dawn pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 25. Inuit — Sea Mother & Arctic Spirits — Phase 4

- **Region:** Inuit Nunangat / Arctic (Canada/Greenland/Alaska) · **Family:** Arctic North America
- **Hero power:** Sedna's Gift: sea animals arrive if taboos (game rules) are kept
- **Arena:** Sea ice, iceberg, qajaq, aurora over Arctic ocean
- **Voice profile:** Inuktitut names checked with speakers, throat-singing only by Inuit artists/consultant, drum dance respect
- **Cross-myth fusion:** Sedna + Ran (Norse) = Sea Mothers (consultation-gated)
- **Respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Qajaq Hunter | `inuit-qajaq-hunter` |
| Common | Unit | Nanook | `inuit-nanook` |
| Rare | Unit | Qailertetang | `inuit-qailertetang` |
| Rare | Spell | Sila Breath | `inuit-sila-breath` |
| Epic | Unit | Pinga | `inuit-pinga` |
| Epic | Artefact | Oil Lamp (Qulliq) | `inuit-oil-lamp` |
| Legendary | Unit | Sila / Silap Inua | `inuit-sila-silap-inua` |
| Legendary | Unit | Sedna | `inuit-sedna` |

### Research sheets (per character — verify before making)

#### Qajaq Hunter (Common Unit) `inuit-qajaq-hunter`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art
- **Canonical appearance:** human hunter in qajaq, parka with fur trim (consultant-checked); sealskin parka, mittens
- **Body/head/limbs:** human hunter in qajaq, parka with fur trim (consultant-checked)
- **Clothing:** sealskin parka, mittens
- **Weapons:** harpoon, qajaq paddle
- **Symbols:** harpoon, qajaq paddle
- **Colours:** sealskin brown, white fur, sea blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Must-not-change:** Keep exactly: human hunter in qajaq, parka with fur trim (consultant-checked); signature: harpoon, qajaq paddle; palette: sealskin brown, white fur, sea blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Nanook (Common Unit) `inuit-nanook`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art
- **Canonical appearance:** polar bear, immense, master of bears aspect; none
- **Body/head/limbs:** polar bear, immense, master of bears aspect
- **Clothing:** none
- **Weapons:** claws, ice
- **Symbols:** claws, ice
- **Colours:** white, ice blue, black nose
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Must-not-change:** Keep exactly: polar bear, immense, master of bears aspect; signature: claws, ice; palette: white, ice blue, black nose. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Qailertetang (Rare Unit) `inuit-qailertetang`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art
- **Canonical appearance:** weather spirit, companion of Sedna, guardian of animals; garments consultant-checked
- **Body/head/limbs:** weather spirit, companion of Sedna, guardian of animals
- **Clothing:** garments consultant-checked
- **Weapons:** weather, fish/hunter protection
- **Symbols:** weather, fish/hunter protection
- **Colours:** sea green, white, grey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Must-not-change:** Keep exactly: weather spirit, companion of Sedna, guardian of animals; signature: weather, fish/hunter protection; palette: sea green, white, grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sila Breath (Rare Spell) `inuit-sila-breath`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art
- **Canonical appearance:** wind/breath over sea ice, spirit light, no body; n/a
- **Body/head/limbs:** wind/breath over sea ice, spirit light, no body
- **Clothing:** n/a
- **Weapons:** wind, breath, aurora
- **Symbols:** wind, breath, aurora
- **Colours:** ice blue, white, aurora green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Must-not-change:** Keep exactly: wind/breath over sea ice, spirit light, no body; signature: wind, breath, aurora; palette: ice blue, white, aurora green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Pinga (Epic Unit) `inuit-pinga`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art
- **Canonical appearance:** goddess of hunt/fertility/medicine in some traditions, celestial aspect; garments consultant-checked
- **Body/head/limbs:** goddess of hunt/fertility/medicine in some traditions, celestial aspect
- **Clothing:** garments consultant-checked
- **Weapons:** caribou, healing
- **Symbols:** caribou, healing
- **Colours:** white, gold, tundra green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Must-not-change:** Keep exactly: goddess of hunt/fertility/medicine in some traditions, celestial aspect; signature: caribou, healing; palette: white, gold, tundra green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Oil Lamp (Qulliq) (Epic Artefact) `inuit-oil-lamp`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art
- **Canonical appearance:** soapstone oil lamp with flame, Sedna's lamp motif in some tellings; n/a
- **Body/head/limbs:** soapstone oil lamp with flame, Sedna's lamp motif in some tellings
- **Clothing:** n/a
- **Weapons:** lamp flame
- **Symbols:** lamp flame
- **Colours:** soapstone grey, flame gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Must-not-change:** Keep exactly: soapstone oil lamp with flame, Sedna's lamp motif in some tellings; signature: lamp flame; palette: soapstone grey, flame gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sila / Silap Inua (Legendary Unit) `inuit-sila-silap-inua`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art
- **Canonical appearance:** air/weather power, personified form varies — sheet specifies regional form; wind garments consultant-checked
- **Body/head/limbs:** air/weather power, personified form varies — sheet specifies regional form
- **Clothing:** wind garments consultant-checked
- **Weapons:** wind, weather, breath
- **Symbols:** wind, weather, breath
- **Colours:** sky blue, white, grey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Must-not-change:** Keep exactly: air/weather power, personified form varies — sheet specifies regional form; signature: wind, weather, breath; palette: sky blue, white, grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sedna (Legendary Unit) `inuit-sedna`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art
- **Canonical appearance:** sea mother, woman form with sea-animal associations, hair flowing in water — finger-origin story told dignified, not gore; sea garments consultant-checked
- **Body/head/limbs:** sea mother, woman form with sea-animal associations, hair flowing in water — finger-origin story told dignified, not gore
- **Clothing:** sea garments consultant-checked
- **Weapons:** sea animals, oil lamp basin variant
- **Symbols:** sea animals, oil lamp basin variant
- **Colours:** deep sea blue, black hair, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.
- **Must-not-change:** Keep exactly: sea mother, woman form with sea-animal associations, hair flowing in water — finger-origin story told dignified, not gore; signature: sea animals, oil lamp basin variant; palette: deep sea blue, black hair, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 26. Native American — Named Nations (not one mythology) — Phase 4

- **Region:** North America — specific nations per card · **Family:** Indigenous North America
- **Hero power:** Council of Nations: each named tradition contributes a distinct blessing
- **Arena:** Landscape per card's nation — no generic 'plains' backdrop for all
- **Voice profile:** Each nation's language only with speaker/consultant; no generic chant SFX
- **Cross-myth fusion:** Raven (Tlingit) + Coyote (Diné/others specified) = Tricksters, nation-labelled
- **Respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Sky Woman (Haudenosaunee) | `native-american-sky-woman` |
| Common | Unit | Raven (Tlingit) | `native-american-raven` |
| Rare | Unit | Hero Twins (Diné) | `native-american-hero-twins` |
| Rare | Spell | Rain Blessing (Pueblo — nation specified at production) | `native-american-rain-blessing` |
| Epic | Unit | Changing Woman (Diné) | `native-american-changing-woman` |
| Epic | Artefact | Wampum Belt (Haudenosaunee) | `native-american-wampum-belt` |
| Legendary | Unit | White Buffalo Calf Woman (Lakota) — PROVISIONAL, sacred | `native-american-white-buffalo-calf-woman-provisional-sacred` |
| Legendary | Unit | Coyote (nation specified per sheet, e.g. Diné Ma'ii) | `native-american-coyote` |

### Research sheets (per character — verify before making)

#### Sky Woman (Haudenosaunee) (Common Unit) `native-american-sky-woman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources
- **Canonical appearance:** woman descending from Sky World, dignified; garments Haudenosaunee-consultant-checked
- **Body/head/limbs:** woman descending from Sky World, dignified
- **Clothing:** garments Haudenosaunee-consultant-checked
- **Weapons:** seeds, turtle earth motif
- **Symbols:** seeds, turtle earth motif
- **Colours:** sky blue, white, earth
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Must-not-change:** Keep exactly: woman descending from Sky World, dignified; signature: seeds, turtle earth motif; palette: sky blue, white, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Raven (Tlingit) (Common Unit) `native-american-raven`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources
- **Canonical appearance:** raven, black feathers, trickster/creator aspect in Tlingit tradition; none
- **Body/head/limbs:** raven, black feathers, trickster/creator aspect in Tlingit tradition
- **Clothing:** none
- **Weapons:** light box motif (story-specific, consultant-checked)
- **Symbols:** light box motif (story-specific, consultant-checked)
- **Colours:** black, iridescent blue, light gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Must-not-change:** Keep exactly: raven, black feathers, trickster/creator aspect in Tlingit tradition; signature: light box motif (story-specific, consultant-checked); palette: black, iridescent blue, light gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hero Twins (Diné) (Rare Unit) `native-american-hero-twins`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources
- **Canonical appearance:** twin youths, heroic, monster-slayer aspect — Diné consultant required; garments Diné-consultant-checked
- **Body/head/limbs:** twin youths, heroic, monster-slayer aspect — Diné consultant required
- **Clothing:** garments Diné-consultant-checked
- **Weapons:** bow, lightning arrows variant
- **Symbols:** bow, lightning arrows variant
- **Colours:** turquoise, white, black
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Must-not-change:** Keep exactly: twin youths, heroic, monster-slayer aspect — Diné consultant required; signature: bow, lightning arrows variant; palette: turquoise, white, black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rain Blessing (Pueblo — nation specified at production) (Rare Spell) `native-american-rain-blessing`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources
- **Canonical appearance:** rain over mesa and corn, no body — only with specific Pueblo consultation; n/a
- **Body/head/limbs:** rain over mesa and corn, no body — only with specific Pueblo consultation
- **Clothing:** n/a
- **Weapons:** rain, corn
- **Symbols:** rain, corn
- **Colours:** rain blue, corn gold, mesa red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Must-not-change:** Keep exactly: rain over mesa and corn, no body — only with specific Pueblo consultation; signature: rain, corn; palette: rain blue, corn gold, mesa red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Changing Woman (Diné) (Epic Unit) `native-american-changing-woman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources
- **Canonical appearance:** goddess/ancestor, seasonal youth-age cycle aspect; garments Diné-consultant-checked
- **Body/head/limbs:** goddess/ancestor, seasonal youth-age cycle aspect
- **Clothing:** garments Diné-consultant-checked
- **Weapons:** corn, seasons, white shell motif
- **Symbols:** corn, seasons, white shell motif
- **Colours:** white shell, turquoise, corn gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Must-not-change:** Keep exactly: goddess/ancestor, seasonal youth-age cycle aspect; signature: corn, seasons, white shell motif; palette: white shell, turquoise, corn gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Wampum Belt (Haudenosaunee) (Epic Artefact) `native-american-wampum-belt`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources
- **Canonical appearance:** woven shell belt with geometric pattern — diplomatic record, accurate/consultant-approved pattern only; n/a
- **Body/head/limbs:** woven shell belt with geometric pattern — diplomatic record, accurate/consultant-approved pattern only
- **Clothing:** n/a
- **Weapons:** wampum beads
- **Symbols:** wampum beads
- **Colours:** white/purple shell
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Must-not-change:** Keep exactly: woven shell belt with geometric pattern — diplomatic record, accurate/consultant-approved pattern only; signature: wampum beads; palette: white/purple shell. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### White Buffalo Calf Woman (Lakota) — PROVISIONAL, sacred (Legendary Unit) `native-american-white-buffalo-calf-woman-provisional-sacred`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources
- **Canonical appearance:** sacred figure — depiction only with Lakota consultation/permission, otherwise replace card; garments Lakota-consultant-checked
- **Body/head/limbs:** sacred figure — depiction only with Lakota consultation/permission, otherwise replace card
- **Clothing:** garments Lakota-consultant-checked
- **Weapons:** sacred pipe (only if permitted)
- **Symbols:** sacred pipe (only if permitted)
- **Colours:** white, red, black, yellow (direction colours if permitted)
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Must-not-change:** Keep exactly: sacred figure — depiction only with Lakota consultation/permission, otherwise replace card; signature: sacred pipe (only if permitted); palette: white, red, black, yellow (direction colours if permitted). 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Coyote (nation specified per sheet, e.g. Diné Ma'ii) (Legendary Unit) `native-american-coyote`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources
- **Canonical appearance:** coyote, trickster, lean body, alert ears; none
- **Body/head/limbs:** coyote, trickster, lean body, alert ears
- **Clothing:** none
- **Weapons:** trickster grin, desert
- **Symbols:** trickster grin, desert
- **Colours:** coyote tan, grey, desert red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.
- **Must-not-change:** Keep exactly: coyote, trickster, lean body, alert ears; signature: trickster grin, desert; palette: coyote tan, grey, desert red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 27. Inca — Children of the Sun — Phase 2

- **Region:** Andes (Peru/Bolivia/Ecuador/Chile) · **Family:** Andes
- **Hero power:** Ayni Reciprocity: giving energy to allies returns greater blessing
- **Arena:** Machu Picchu terraces, Andean peaks, golden sun disc
- **Voice profile:** Quechua names checked, quena and drum, Inti Raymi dignity
- **Cross-myth fusion:** Inti + Ra (Egyptian) = Sun Fathers
- **Respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Chasqui Runner | `inca-chasqui-runner` |
| Common | Unit | Alpaca Guardian | `inca-alpaca-guardian` |
| Rare | Unit | Mama Quilla | `inca-mama-quilla` |
| Rare | Spell | Ayni Offering | `inca-ayni-offering` |
| Epic | Unit | Illapa | `inca-illapa` |
| Epic | Artefact | Quipu | `inca-quipu` |
| Legendary | Unit | Pachamama | `inca-pachamama` |
| Legendary | Unit | Inti | `inca-inti` |

### Research sheets (per character — verify before making)

#### Chasqui Runner (Common Unit) `inca-chasqui-runner`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology
- **Canonical appearance:** human messenger runner, lean, feather headdress variant; tunic unku with tocapu pattern (checked), sandals
- **Body/head/limbs:** human messenger runner, lean, feather headdress variant
- **Clothing:** tunic unku with tocapu pattern (checked), sandals
- **Weapons:** quipu message cord, conch trumpet pututu
- **Symbols:** quipu message cord, conch trumpet pututu
- **Colours:** red, gold, tocapu colours
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Must-not-change:** Keep exactly: human messenger runner, lean, feather headdress variant; signature: quipu message cord, conch trumpet pututu; palette: red, gold, tocapu colours. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Alpaca Guardian (Common Unit) `inca-alpaca-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology
- **Canonical appearance:** alpaca, fluffy fleece, gentle face; woven ear tassels variant
- **Body/head/limbs:** alpaca, fluffy fleece, gentle face
- **Clothing:** woven ear tassels variant
- **Weapons:** fleece, terraces
- **Symbols:** fleece, terraces
- **Colours:** white/brown fleece, red tassels
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Must-not-change:** Keep exactly: alpaca, fluffy fleece, gentle face; signature: fleece, terraces; palette: white/brown fleece, red tassels. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mama Quilla (Rare Unit) `inca-mama-quilla`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology
- **Canonical appearance:** moon goddess, silver disc, dignified; long dress, silver ornaments
- **Body/head/limbs:** moon goddess, silver disc, dignified
- **Clothing:** long dress, silver ornaments
- **Weapons:** silver moon disc
- **Symbols:** silver moon disc
- **Colours:** silver, white, night blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Must-not-change:** Keep exactly: moon goddess, silver disc, dignified; signature: silver moon disc; palette: silver, white, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ayni Offering (Rare Spell) `inca-ayni-offering`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology
- **Canonical appearance:** coca leaves and chicha offering to Pachamama — respectful framing, consultant-checked; n/a
- **Body/head/limbs:** coca leaves and chicha offering to Pachamama — respectful framing, consultant-checked
- **Clothing:** n/a
- **Weapons:** coca leaves, earth
- **Symbols:** coca leaves, earth
- **Colours:** earth brown, green, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Must-not-change:** Keep exactly: coca leaves and chicha offering to Pachamama — respectful framing, consultant-checked; signature: coca leaves, earth; palette: earth brown, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Illapa (Epic Unit) `inca-illapa`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology
- **Canonical appearance:** thunder/weather god, warrior with sling in chronicles; tunic, ornaments
- **Body/head/limbs:** thunder/weather god, warrior with sling in chronicles
- **Clothing:** tunic, ornaments
- **Weapons:** sling, lightning, rain jar variant
- **Symbols:** sling, lightning, rain jar variant
- **Colours:** storm blue, gold, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Must-not-change:** Keep exactly: thunder/weather god, warrior with sling in chronicles; signature: sling, lightning, rain jar variant; palette: storm blue, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Quipu (Epic Artefact) `inca-quipu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology
- **Canonical appearance:** knotted cords record, coloured strings; n/a
- **Body/head/limbs:** knotted cords record, coloured strings
- **Clothing:** n/a
- **Weapons:** knots, cords
- **Symbols:** knots, cords
- **Colours:** cotton colours, red, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Must-not-change:** Keep exactly: knotted cords record, coloured strings; signature: knots, cords; palette: cotton colours, red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Pachamama (Legendary Unit) `inca-pachamama`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology
- **Canonical appearance:** earth mother, mature goddess, mountain/field aspect; Andean dress consultant-checked
- **Body/head/limbs:** earth mother, mature goddess, mountain/field aspect
- **Clothing:** Andean dress consultant-checked
- **Weapons:** earth, potatoes/corn, mountains
- **Symbols:** earth, potatoes/corn, mountains
- **Colours:** earth brown, green, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Must-not-change:** Keep exactly: earth mother, mature goddess, mountain/field aspect; signature: earth, potatoes/corn, mountains; palette: earth brown, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Inti (Legendary Unit) `inca-inti`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology
- **Canonical appearance:** sun god, radiant face in golden disc, ray crown; golden garments, ear spools
- **Body/head/limbs:** sun god, radiant face in golden disc, ray crown
- **Clothing:** golden garments, ear spools
- **Weapons:** sun disc, gold
- **Symbols:** sun disc, gold
- **Colours:** gold, sun yellow, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.
- **Must-not-change:** Keep exactly: sun god, radiant face in golden disc, ray crown; signature: sun disc, gold; palette: gold, sun yellow, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 28. Mapuche — Pillan & Two Serpents — Phase 3

- **Region:** Wallmapu (Chile/Argentina) · **Family:** Southern Cone
- **Hero power:** Balance of Serpents: flood and mountain alternate each turn
- **Arena:** Araucaria forest, volcano, Pacific coast, rewe (sacred — consultant-checked depiction)
- **Voice profile:** Mapudungun names checked, kultrun only with Mapuche consultant/musician
- **Cross-myth fusion:** Tren Tren + Jörmungandr (Norse) = World Serpents of Land & Sea
- **Respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Mapuche Horseman | `mapuche-mapuche-horseman` |
| Common | Unit | Ngen Guardian | `mapuche-ngen-guardian` |
| Rare | Unit | Antü | `mapuche-antu` |
| Rare | Spell | Kai Kai Flood | `mapuche-kai-kai-flood` |
| Epic | Unit | Küyen | `mapuche-kuyen` |
| Epic | Artefact | Kultrun — PROVISIONAL sacred drum | `mapuche-kultrun-provisional-sacred-drum` |
| Legendary | Unit | Tren Tren Vilu | `mapuche-tren-tren-vilu` |
| Legendary | Unit | Ngenechen | `mapuche-ngenechen` |

### Research sheets (per character — verify before making)

#### Mapuche Horseman (Common Unit) `mapuche-mapuche-horseman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship
- **Canonical appearance:** human rider, poncho, headband; poncho makuñ (pattern checked), chiripa
- **Body/head/limbs:** human rider, poncho, headband
- **Clothing:** poncho makuñ (pattern checked), chiripa
- **Weapons:** spear lanza, horse
- **Symbols:** spear lanza, horse
- **Colours:** poncho colours checked, leather
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Must-not-change:** Keep exactly: human rider, poncho, headband; signature: spear lanza, horse; palette: poncho colours checked, leather. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ngen Guardian (Common Unit) `mapuche-ngen-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship
- **Canonical appearance:** nature spirit guardian of forest/river — form varies, sheet specifies; natural garments consultant-checked
- **Body/head/limbs:** nature spirit guardian of forest/river — form varies, sheet specifies
- **Clothing:** natural garments consultant-checked
- **Weapons:** forest/river protection
- **Symbols:** forest/river protection
- **Colours:** forest green, river blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Must-not-change:** Keep exactly: nature spirit guardian of forest/river — form varies, sheet specifies; signature: forest/river protection; palette: forest green, river blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Antü (Rare Unit) `mapuche-antu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship
- **Canonical appearance:** sun spirit, masculine celestial aspect; radiant garments consultant-checked
- **Body/head/limbs:** sun spirit, masculine celestial aspect
- **Clothing:** radiant garments consultant-checked
- **Weapons:** sun disc
- **Symbols:** sun disc
- **Colours:** gold, white, sky blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Must-not-change:** Keep exactly: sun spirit, masculine celestial aspect; signature: sun disc; palette: gold, white, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kai Kai Flood (Rare Spell) `mapuche-kai-kai-flood`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship
- **Canonical appearance:** sea rising, great serpent wave, no full body; n/a
- **Body/head/limbs:** sea rising, great serpent wave, no full body
- **Clothing:** n/a
- **Weapons:** wave, serpent silhouette
- **Symbols:** wave, serpent silhouette
- **Colours:** sea blue, foam white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Must-not-change:** Keep exactly: sea rising, great serpent wave, no full body; signature: wave, serpent silhouette; palette: sea blue, foam white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Küyen (Epic Unit) `mapuche-kuyen`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship
- **Canonical appearance:** moon spirit, feminine celestial aspect, Antü's partner in tradition; silver garments consultant-checked
- **Body/head/limbs:** moon spirit, feminine celestial aspect, Antü's partner in tradition
- **Clothing:** silver garments consultant-checked
- **Weapons:** moon disc
- **Symbols:** moon disc
- **Colours:** silver, night blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Must-not-change:** Keep exactly: moon spirit, feminine celestial aspect, Antü's partner in tradition; signature: moon disc; palette: silver, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kultrun — PROVISIONAL sacred drum (Epic Artefact) `mapuche-kultrun-provisional-sacred-drum`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship
- **Canonical appearance:** ceremonial drum with cosmogram — depiction only with Mapuche permission, otherwise replace; n/a
- **Body/head/limbs:** ceremonial drum with cosmogram — depiction only with Mapuche permission, otherwise replace
- **Clothing:** n/a
- **Weapons:** drum cosmogram if permitted
- **Symbols:** drum cosmogram if permitted
- **Colours:** wood, hide, painted symbols if permitted
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Must-not-change:** Keep exactly: ceremonial drum with cosmogram — depiction only with Mapuche permission, otherwise replace; signature: drum cosmogram if permitted; palette: wood, hide, painted symbols if permitted. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tren Tren Vilu (Legendary Unit) `mapuche-tren-tren-vilu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship
- **Canonical appearance:** earth serpent, mountain-raising, protective; none
- **Body/head/limbs:** earth serpent, mountain-raising, protective
- **Clothing:** none
- **Weapons:** mountains, earth
- **Symbols:** mountains, earth
- **Colours:** earth brown, green, stone
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Must-not-change:** Keep exactly: earth serpent, mountain-raising, protective; signature: mountains, earth; palette: earth brown, green, stone. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ngenechen (Legendary Unit) `mapuche-ngenechen`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship
- **Canonical appearance:** supreme fourfold being (old/young, man/woman) — depiction consultant-gated, possibly light/four-figure form; garments consultant-checked
- **Body/head/limbs:** supreme fourfold being (old/young, man/woman) — depiction consultant-gated, possibly light/four-figure form
- **Clothing:** garments consultant-checked
- **Weapons:** creation, balance
- **Symbols:** creation, balance
- **Colours:** white, gold, fourfold colours consultant-set
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.
- **Must-not-change:** Keep exactly: supreme fourfold being (old/young, man/woman) — depiction consultant-gated, possibly light/four-figure form; signature: creation, balance; palette: white, gold, fourfold colours consultant-set. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 29. Guarani — Tupã & Seven Monsters — Phase 3

- **Region:** Paraguay / Brazil / Argentina / Bolivia · **Family:** South America
- **Hero power:** Land Without Evil: heal and purify a lane each festival turn
- **Arena:** Atlantic forest, yerba mate grove, Iguazu mist
- **Voice profile:** Guarani names checked, harp and guitar, oral-story cadence
- **Cross-myth fusion:** Jasy Jatere + Kitsune (Japanese) = Child-Spirits of Forest (dignified)
- **Respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Yerba Mate Guardian | `guarani-yerba-mate-guardian` |
| Common | Unit | Pombero | `guarani-pombero` |
| Rare | Unit | Jasy Jatere | `guarani-jasy-jatere` |
| Rare | Spell | Siesta Sleep | `guarani-siesta-sleep` |
| Epic | Unit | Teju Jagua | `guarani-teju-jagua` |
| Epic | Artefact | Yerba Mate Gourd | `guarani-yerba-mate-gourd` |
| Legendary | Unit | Arasy | `guarani-arasy` |
| Legendary | Unit | Tupã | `guarani-tupa` |

### Research sheets (per character — verify before making)

#### Yerba Mate Guardian (Common Unit) `guarani-yerba-mate-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged
- **Canonical appearance:** human gatherer, basket of mate leaves; simple garments consultant-checked
- **Body/head/limbs:** human gatherer, basket of mate leaves
- **Clothing:** simple garments consultant-checked
- **Weapons:** mate gourd, leaves
- **Symbols:** mate gourd, leaves
- **Colours:** mate green, earth
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Must-not-change:** Keep exactly: human gatherer, basket of mate leaves; signature: mate gourd, leaves; palette: mate green, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Pombero (Common Unit) `guarani-pombero`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged
- **Canonical appearance:** mischievous forest spirit, small hairy man variant, nocturnal; ragged garments, hat variant
- **Body/head/limbs:** mischievous forest spirit, small hairy man variant, nocturnal
- **Clothing:** ragged garments, hat variant
- **Weapons:** forest mischief, whistle
- **Symbols:** forest mischief, whistle
- **Colours:** dark brown, night green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Must-not-change:** Keep exactly: mischievous forest spirit, small hairy man variant, nocturnal; signature: forest mischief, whistle; palette: dark brown, night green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Jasy Jatere (Rare Unit) `guarani-jasy-jatere`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged
- **Canonical appearance:** fair child spirit, golden hair in tales, staff; white garments
- **Body/head/limbs:** fair child spirit, golden hair in tales, staff
- **Clothing:** white garments
- **Weapons:** magic staff, siesta sleep, mate protection
- **Symbols:** magic staff, siesta sleep, mate protection
- **Colours:** gold hair, white, mate green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Must-not-change:** Keep exactly: fair child spirit, golden hair in tales, staff; signature: magic staff, siesta sleep, mate protection; palette: gold hair, white, mate green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Siesta Sleep (Rare Spell) `guarani-siesta-sleep`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged
- **Canonical appearance:** midday heat haze, forest stillness, no body; n/a
- **Body/head/limbs:** midday heat haze, forest stillness, no body
- **Clothing:** n/a
- **Weapons:** sun, hammock motif
- **Symbols:** sun, hammock motif
- **Colours:** heat gold, forest green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Must-not-change:** Keep exactly: midday heat haze, forest stillness, no body; signature: sun, hammock motif; palette: heat gold, forest green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Teju Jagua (Epic Unit) `guarani-teju-jagua`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged
- **Canonical appearance:** lizard with dog head(s), fiery eyes, cave/fruit guardian; none
- **Body/head/limbs:** lizard with dog head(s), fiery eyes, cave/fruit guardian
- **Clothing:** none
- **Weapons:** flame eyes, cavern
- **Symbols:** flame eyes, cavern
- **Colours:** lizard green, flame orange
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Must-not-change:** Keep exactly: lizard with dog head(s), fiery eyes, cave/fruit guardian; signature: flame eyes, cavern; palette: lizard green, flame orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Yerba Mate Gourd (Epic Artefact) `guarani-yerba-mate-gourd`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged
- **Canonical appearance:** mate gourd with bombilla straw; n/a
- **Body/head/limbs:** mate gourd with bombilla straw
- **Clothing:** n/a
- **Weapons:** gourd, mate leaves
- **Symbols:** gourd, mate leaves
- **Colours:** gourd brown, mate green, silver
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Must-not-change:** Keep exactly: mate gourd with bombilla straw; signature: gourd, mate leaves; palette: gourd brown, mate green, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Arasy (Legendary Unit) `guarani-arasy`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged
- **Canonical appearance:** moon goddess/co-creator in Paraguayan telling, radiant; flowing garments consultant-checked
- **Body/head/limbs:** moon goddess/co-creator in Paraguayan telling, radiant
- **Clothing:** flowing garments consultant-checked
- **Weapons:** moon, creation light
- **Symbols:** moon, creation light
- **Colours:** moon silver, white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Must-not-change:** Keep exactly: moon goddess/co-creator in Paraguayan telling, radiant; signature: moon, creation light; palette: moon silver, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tupã (Legendary Unit) `guarani-tupa`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged
- **Canonical appearance:** supreme creator, thunder/sun associations — depiction consultant-gated; radiant garments consultant-checked
- **Body/head/limbs:** supreme creator, thunder/sun associations — depiction consultant-gated
- **Clothing:** radiant garments consultant-checked
- **Weapons:** thunder, creation
- **Symbols:** thunder, creation
- **Colours:** gold, white, storm blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.
- **Must-not-change:** Keep exactly: supreme creator, thunder/sun associations — depiction consultant-gated; signature: thunder, creation; palette: gold, white, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 30. Yoruba — Orisha of Ife — Phase 2

- **Region:** Yorubaland (Nigeria/Benin/Togo) + diaspora · **Family:** West Africa
- **Hero power:** Àṣẹ Flow: energy spent returns as blessing to another unit
- **Arena:** Ife bronze court, Osun river grove, thunder hills
- **Voice profile:** Yoruba names/tones checked, dùndún talking drum by Yoruba musicians/consultant
- **Cross-myth fusion:** Shango + Thor (Norse) = Thunder Kings
- **Respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Osun River Maiden | `yoruba-osun-river-maiden` |
| Common | Unit | Eshu Messenger | `yoruba-eshu-messenger` |
| Rare | Unit | Ogun | `yoruba-ogun` |
| Rare | Spell | Thunderstone of Shango | `yoruba-thunderstone-of-shango` |
| Epic | Unit | Yemoja | `yoruba-yemoja` |
| Epic | Artefact | Opon Ifa Divination Tray | `yoruba-opon-ifa-divination-tray` |
| Legendary | Unit | Oshun | `yoruba-oshun` |
| Legendary | Unit | Shango | `yoruba-shango` |

### Research sheets (per character — verify before making)

#### Osun River Maiden (Common Unit) `yoruba-osun-river-maiden`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes
- **Canonical appearance:** woman devotee by river, dignified — not orisha herself; yellow/white garments, brass ornaments
- **Body/head/limbs:** woman devotee by river, dignified — not orisha herself
- **Clothing:** yellow/white garments, brass ornaments
- **Weapons:** river calabash, fan abebe variant
- **Symbols:** river calabash, fan abebe variant
- **Colours:** Osun yellow/gold, white, brass
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Must-not-change:** Keep exactly: woman devotee by river, dignified — not orisha herself; signature: river calabash, fan abebe variant; palette: Osun yellow/gold, white, brass. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Eshu Messenger (Common Unit) `yoruba-eshu-messenger`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes
- **Canonical appearance:** trickster messenger orisha, youthful/elder variants, curved hair tuft in art; red/black garments variant (checked)
- **Body/head/limbs:** trickster messenger orisha, youthful/elder variants, curved hair tuft in art
- **Clothing:** red/black garments variant (checked)
- **Weapons:** cudgel, cowries, crossroads
- **Symbols:** cudgel, cowries, crossroads
- **Colours:** red, black, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Must-not-change:** Keep exactly: trickster messenger orisha, youthful/elder variants, curved hair tuft in art; signature: cudgel, cowries, crossroads; palette: red, black, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ogun (Rare Unit) `yoruba-ogun`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes
- **Canonical appearance:** orisha of iron/war/technology, muscular, smith aspect; iron/leather garments, palm fronds mariwo
- **Body/head/limbs:** orisha of iron/war/technology, muscular, smith aspect
- **Clothing:** iron/leather garments, palm fronds mariwo
- **Weapons:** machete, iron tools, dog companion variant
- **Symbols:** machete, iron tools, dog companion variant
- **Colours:** iron, green palm, red accent
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Must-not-change:** Keep exactly: orisha of iron/war/technology, muscular, smith aspect; signature: machete, iron tools, dog companion variant; palette: iron, green palm, red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Thunderstone of Shango (Rare Spell) `yoruba-thunderstone-of-shango`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes
- **Canonical appearance:** lightning bolt splitting tree, thunderstones, no body; n/a
- **Body/head/limbs:** lightning bolt splitting tree, thunderstones, no body
- **Clothing:** n/a
- **Weapons:** lightning, double axe motif
- **Symbols:** lightning, double axe motif
- **Colours:** storm red/white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Must-not-change:** Keep exactly: lightning bolt splitting tree, thunderstones, no body; signature: lightning, double axe motif; palette: storm red/white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Yemoja (Epic Unit) `yoruba-yemoja`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes
- **Canonical appearance:** mother orisha of waters, regal, flowing; blue/white garments, coral beads
- **Body/head/limbs:** mother orisha of waters, regal, flowing
- **Clothing:** blue/white garments, coral beads
- **Weapons:** water, fan, fish variant
- **Symbols:** water, fan, fish variant
- **Colours:** ocean blue, white, coral
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Must-not-change:** Keep exactly: mother orisha of waters, regal, flowing; signature: water, fan, fish variant; palette: ocean blue, white, coral. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Opon Ifa Divination Tray (Epic Artefact) `yoruba-opon-ifa-divination-tray`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes
- **Canonical appearance:** carved wooden divination tray — sacred: depiction consultant-gated; n/a
- **Body/head/limbs:** carved wooden divination tray — sacred: depiction consultant-gated
- **Clothing:** n/a
- **Weapons:** tray carvings if permitted
- **Symbols:** tray carvings if permitted
- **Colours:** wood brown, palm nut
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Must-not-change:** Keep exactly: carved wooden divination tray — sacred: depiction consultant-gated; signature: tray carvings if permitted; palette: wood brown, palm nut. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Oshun (Legendary Unit) `yoruba-oshun`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes
- **Canonical appearance:** orisha of sweet waters/love, radiant, brass jewellery; yellow/gold garments, coral, brass
- **Body/head/limbs:** orisha of sweet waters/love, radiant, brass jewellery
- **Clothing:** yellow/gold garments, coral, brass
- **Weapons:** abebe fan, mirror, river
- **Symbols:** abebe fan, mirror, river
- **Colours:** gold, yellow, coral
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Must-not-change:** Keep exactly: orisha of sweet waters/love, radiant, brass jewellery; signature: abebe fan, mirror, river; palette: gold, yellow, coral. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Shango (Legendary Unit) `yoruba-shango`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes
- **Canonical appearance:** orisha of thunder/kingship, royal, double-axe emblem; red/white royal garments, crown variant
- **Body/head/limbs:** orisha of thunder/kingship, royal, double-axe emblem
- **Clothing:** red/white royal garments, crown variant
- **Weapons:** ose double axe, lightning, bata drum motif
- **Symbols:** ose double axe, lightning, bata drum motif
- **Colours:** red, white, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.
- **Must-not-change:** Keep exactly: orisha of thunder/kingship, royal, double-axe emblem; signature: ose double axe, lightning, bata drum motif; palette: red, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 31. Akan — Nyame, Asase Yaa & Anansi — Phase 3

- **Region:** Ghana / Côte d'Ivoire · **Family:** West Africa
- **Hero power:** Anansi's Stories: steal a story — copy opponent's last spell
- **Arena:** Kente courtyard, rainforest, golden stool court (sacred — careful)
- **Voice profile:** Twi names checked, fontomfrom drums consultant, Anansesem storytelling frame
- **Cross-myth fusion:** Anansi + Loki (Norse) = Trickster Storytellers
- **Respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Kente Weaver | `akan-kente-weaver` |
| Common | Unit | Mmoatia | `akan-mmoatia` |
| Rare | Unit | Bia | `akan-bia` |
| Rare | Spell | Sky God's Stories | `akan-sky-god-s-stories` |
| Epic | Unit | Tano | `akan-tano` |
| Epic | Artefact | Sika Dwa — PROVISIONAL sacred | `akan-sika-dwa-provisional-sacred` |
| Legendary | Unit | Asase Yaa | `akan-asase-yaa` |
| Legendary | Unit | Anansi | `akan-anansi` |

### Research sheets (per character — verify before making)

#### Kente Weaver (Common Unit) `akan-kente-weaver`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship
- **Canonical appearance:** human weaver at loom, dignified; kente cloth (pattern meaning checked)
- **Body/head/limbs:** human weaver at loom, dignified
- **Clothing:** kente cloth (pattern meaning checked)
- **Weapons:** loom, shuttle
- **Symbols:** loom, shuttle
- **Colours:** kente gold/green/red checked
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Must-not-change:** Keep exactly: human weaver at loom, dignified; signature: loom, shuttle; palette: kente gold/green/red checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mmoatia (Common Unit) `akan-mmoatia`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship
- **Canonical appearance:** forest dwarf spirit, protective, feet turned variant in tales; forest garments
- **Body/head/limbs:** forest dwarf spirit, protective, feet turned variant in tales
- **Clothing:** forest garments
- **Weapons:** forest protection, herbs
- **Symbols:** forest protection, herbs
- **Colours:** forest green, earth
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Must-not-change:** Keep exactly: forest dwarf spirit, protective, feet turned variant in tales; signature: forest protection, herbs; palette: forest green, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Bia (Rare Unit) `akan-bia`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship
- **Canonical appearance:** river/wilderness god, son of Nyame/Asase in tradition; garments consultant-checked
- **Body/head/limbs:** river/wilderness god, son of Nyame/Asase in tradition
- **Clothing:** garments consultant-checked
- **Weapons:** Bia river, wilderness
- **Symbols:** Bia river, wilderness
- **Colours:** river blue, forest green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Must-not-change:** Keep exactly: river/wilderness god, son of Nyame/Asase in tradition; signature: Bia river, wilderness; palette: river blue, forest green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sky God's Stories (Rare Spell) `akan-sky-god-s-stories`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship
- **Canonical appearance:** stories descending on spider thread from sky, no body; n/a
- **Body/head/limbs:** stories descending on spider thread from sky, no body
- **Clothing:** n/a
- **Weapons:** spider thread, story calabash variant
- **Symbols:** spider thread, story calabash variant
- **Colours:** sky blue, gold thread
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Must-not-change:** Keep exactly: stories descending on spider thread from sky, no body; signature: spider thread, story calabash variant; palette: sky blue, gold thread. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tano (Epic Unit) `akan-tano`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship
- **Canonical appearance:** river god of war/lightning, royal aspect; garments consultant-checked, gold ornaments
- **Body/head/limbs:** river god of war/lightning, royal aspect
- **Clothing:** garments consultant-checked, gold ornaments
- **Weapons:** Tano river, lightning, sword variant
- **Symbols:** Tano river, lightning, sword variant
- **Colours:** gold, river blue, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Must-not-change:** Keep exactly: river god of war/lightning, royal aspect; signature: Tano river, lightning, sword variant; palette: gold, river blue, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sika Dwa — PROVISIONAL sacred (Epic Artefact) `akan-sika-dwa-provisional-sacred`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship
- **Canonical appearance:** Golden Stool — sacred soul of Asante nation: depiction only with Asante consultation, otherwise replace with brass goldweight; n/a
- **Body/head/limbs:** Golden Stool — sacred soul of Asante nation: depiction only with Asante consultation, otherwise replace with brass goldweight
- **Clothing:** n/a
- **Weapons:** stool if permitted / goldweight
- **Symbols:** stool if permitted / goldweight
- **Colours:** gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Must-not-change:** Keep exactly: Golden Stool — sacred soul of Asante nation: depiction only with Asante consultation, otherwise replace with brass goldweight; signature: stool if permitted / goldweight; palette: gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Asase Yaa (Legendary Unit) `akan-asase-yaa`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship
- **Canonical appearance:** earth mother goddess, elder/youthful aspects (Yaa/Afua); garments consultant-checked
- **Body/head/limbs:** earth mother goddess, elder/youthful aspects (Yaa/Afua)
- **Clothing:** garments consultant-checked
- **Weapons:** earth, fertility, truth
- **Symbols:** earth, fertility, truth
- **Colours:** earth brown, green, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Must-not-change:** Keep exactly: earth mother goddess, elder/youthful aspects (Yaa/Afua); signature: earth, fertility, truth; palette: earth brown, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Anansi (Legendary Unit) `akan-anansi`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship
- **Canonical appearance:** spider trickster, spider or spider-man form — sheet specifies, wise storyteller; none / garments variant
- **Body/head/limbs:** spider trickster, spider or spider-man form — sheet specifies, wise storyteller
- **Clothing:** none / garments variant
- **Weapons:** web, story calabash
- **Symbols:** web, story calabash
- **Colours:** black/brown spider, gold web
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.
- **Must-not-change:** Keep exactly: spider trickster, spider or spider-man form — sheet specifies, wise storyteller; signature: web, story calabash; palette: black/brown spider, gold web. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 32. Zulu — Creator & Rain Princess — Phase 3

- **Region:** KwaZulu-Natal, South Africa · **Family:** Southern Africa
- **Hero power:** Rain Princess Blessing: rain heals fields and units
- **Arena:** Drakensberg foothills, waterfall pool, reed bed dawn
- **Voice profile:** isiZulu names/clicks checked with speakers, maskandi/ingoma only consultant-led
- **Cross-myth fusion:** Nomkhubulwane + Demeter (Greek) = Rain & Harvest Mothers
- **Respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Reed Bed Emergence | `zulu-reed-bed-emergence` |
| Common | Unit | Inkanyamba | `zulu-inkanyamba` |
| Rare | Unit | Nomhoyi | `zulu-nomhoyi` |
| Rare | Spell | Chameleon Message | `zulu-chameleon-message` |
| Epic | Unit | Impundulu | `zulu-impundulu` |
| Epic | Artefact | Isihlangu Shield | `zulu-isihlangu-shield` |
| Legendary | Unit | Nomkhubulwane | `zulu-nomkhubulwane` |
| Legendary | Unit | Unkulunkulu | `zulu-unkulunkulu` |

### Research sheets (per character — verify before making)

#### Reed Bed Emergence (Common Unit) `zulu-reed-bed-emergence`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship
- **Canonical appearance:** first people emerging from reeds (uThlanga) — dignified origin form; minimal garments consultant-checked
- **Body/head/limbs:** first people emerging from reeds (uThlanga) — dignified origin form
- **Clothing:** minimal garments consultant-checked
- **Weapons:** reeds, dawn light
- **Symbols:** reeds, dawn light
- **Colours:** reed green, dawn gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Must-not-change:** Keep exactly: first people emerging from reeds (uThlanga) — dignified origin form; signature: reeds, dawn light; palette: reed green, dawn gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Inkanyamba (Common Unit) `zulu-inkanyamba`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship
- **Canonical appearance:** giant eel/serpent of waterfall pools, horse-like head variant, storm bringer; none
- **Body/head/limbs:** giant eel/serpent of waterfall pools, horse-like head variant, storm bringer
- **Clothing:** none
- **Weapons:** waterfall, tornado storm
- **Symbols:** waterfall, tornado storm
- **Colours:** dark eel, storm grey, foam
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Must-not-change:** Keep exactly: giant eel/serpent of waterfall pools, horse-like head variant, storm bringer; signature: waterfall, tornado storm; palette: dark eel, storm grey, foam. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Nomhoyi (Rare Unit) `zulu-nomhoyi`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship
- **Canonical appearance:** river goddess aspect in sources — verify variant; garments consultant-checked
- **Body/head/limbs:** river goddess aspect in sources — verify variant
- **Clothing:** garments consultant-checked
- **Weapons:** river, water vessel
- **Symbols:** river, water vessel
- **Colours:** river blue, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Must-not-change:** Keep exactly: river goddess aspect in sources — verify variant; signature: river, water vessel; palette: river blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Chameleon Message (Rare Spell) `zulu-chameleon-message`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship
- **Canonical appearance:** chameleon carrying message slowly, lizard overtaking — death-origin tale, dignified; n/a
- **Body/head/limbs:** chameleon carrying message slowly, lizard overtaking — death-origin tale, dignified
- **Clothing:** n/a
- **Weapons:** chameleon, lizard, path
- **Symbols:** chameleon, lizard, path
- **Colours:** green, earth, sun gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Must-not-change:** Keep exactly: chameleon carrying message slowly, lizard overtaking — death-origin tale, dignified; signature: chameleon, lizard, path; palette: green, earth, sun gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Impundulu (Epic Unit) `zulu-impundulu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship
- **Canonical appearance:** lightning bird, black/white plumage, storm aspect — witchcraft associations handled carefully, consultant; none
- **Body/head/limbs:** lightning bird, black/white plumage, storm aspect — witchcraft associations handled carefully, consultant
- **Clothing:** none
- **Weapons:** lightning, storm
- **Symbols:** lightning, storm
- **Colours:** black, white, lightning
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Must-not-change:** Keep exactly: lightning bird, black/white plumage, storm aspect — witchcraft associations handled carefully, consultant; signature: lightning, storm; palette: black, white, lightning. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Isihlangu Shield (Epic Artefact) `zulu-isihlangu-shield`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship
- **Canonical appearance:** cowhide war shield, Nguni cattle pattern (checked); n/a
- **Body/head/limbs:** cowhide war shield, Nguni cattle pattern (checked)
- **Clothing:** n/a
- **Weapons:** shield, spear motif
- **Symbols:** shield, spear motif
- **Colours:** cowhide brown/white/black
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Must-not-change:** Keep exactly: cowhide war shield, Nguni cattle pattern (checked); signature: shield, spear motif; palette: cowhide brown/white/black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Nomkhubulwane (Legendary Unit) `zulu-nomkhubulwane`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship
- **Canonical appearance:** rain/rainbow/agriculture goddess, Princess of the Sky; garments consultant-checked, calabash
- **Body/head/limbs:** rain/rainbow/agriculture goddess, Princess of the Sky
- **Clothing:** garments consultant-checked, calabash
- **Weapons:** rainbow, rain, calabash, beer invention motif
- **Symbols:** rainbow, rain, calabash, beer invention motif
- **Colours:** rainbow, green, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Must-not-change:** Keep exactly: rain/rainbow/agriculture goddess, Princess of the Sky; signature: rainbow, rain, calabash, beer invention motif; palette: rainbow, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Unkulunkulu (Legendary Unit) `zulu-unkulunkulu`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship
- **Canonical appearance:** creator/first ancestor, elder dignity — depiction consultant-gated, possibly reed/light form; garments consultant-checked
- **Body/head/limbs:** creator/first ancestor, elder dignity — depiction consultant-gated, possibly reed/light form
- **Clothing:** garments consultant-checked
- **Weapons:** reeds, creation
- **Symbols:** reeds, creation
- **Colours:** white, gold, reed green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.
- **Must-not-change:** Keep exactly: creator/first ancestor, elder dignity — depiction consultant-gated, possibly reed/light form; signature: reeds, creation; palette: white, gold, reed green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 33. Ethiopian — Aksum, Sheba & Highland Spirits — Phase 3

- **Region:** Ethiopia / Horn of Africa · **Family:** East Africa
- **Hero power:** Ark Procession: protected advance — units gain Shield while moving
- **Arena:** Aksum stelae, Lalibela rock churches (respectful), Simien peaks
- **Voice profile:** Amharic/Ge'ez terms checked, masenqo/kebero consultant, Orthodox heritage respected
- **Cross-myth fusion:** Queen of Sheba + Solomon cross-tradition set (distinct, respectful)
- **Respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Aksumite Spearman | `ethiopian-aksumite-spearman` |
| Common | Unit | Gelada Guardian | `ethiopian-gelada-guardian` |
| Rare | Unit | Makeda, Queen of Sheba | `ethiopian-makeda-queen-of-sheba` |
| Rare | Spell | Processional Cross Blessing | `ethiopian-processional-cross-blessing` |
| Epic | Unit | Zar Spirit — PROVISIONAL | `ethiopian-zar-spirit-provisional` |
| Epic | Artefact | Aksum Stela | `ethiopian-aksum-stela` |
| Legendary | Unit | Ezana | `ethiopian-ezana` |
| Legendary | Unit | Abba / Highland Saint Figure — PROVISIONAL | `ethiopian-abba-highland-saint-figure-provisional` |

### Research sheets (per character — verify before making)

#### Aksumite Spearman (Common Unit) `ethiopian-aksumite-spearman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections
- **Canonical appearance:** human warrior, curly hair variant; tunic, cloak, shield
- **Body/head/limbs:** human warrior, curly hair variant
- **Clothing:** tunic, cloak, shield
- **Weapons:** spear, round shield
- **Symbols:** spear, round shield
- **Colours:** white, red, bronze
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Must-not-change:** Keep exactly: human warrior, curly hair variant; signature: spear, round shield; palette: white, red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Gelada Guardian (Common Unit) `ethiopian-gelada-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections
- **Canonical appearance:** gelada monkey, mane, chest patch; none
- **Body/head/limbs:** gelada monkey, mane, chest patch
- **Clothing:** none
- **Weapons:** mountain grass, chest display
- **Symbols:** mountain grass, chest display
- **Colours:** brown mane, red chest
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Must-not-change:** Keep exactly: gelada monkey, mane, chest patch; signature: mountain grass, chest display; palette: brown mane, red chest. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Makeda, Queen of Sheba (Rare Unit) `ethiopian-makeda-queen-of-sheba`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections
- **Canonical appearance:** regal queen, dignified, Ethiopian tradition form; royal garments, crown, jewellery (checked)
- **Body/head/limbs:** regal queen, dignified, Ethiopian tradition form
- **Clothing:** royal garments, crown, jewellery (checked)
- **Weapons:** sceptre, gifts, caravan motif
- **Symbols:** sceptre, gifts, caravan motif
- **Colours:** gold, white, deep red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Must-not-change:** Keep exactly: regal queen, dignified, Ethiopian tradition form; signature: sceptre, gifts, caravan motif; palette: gold, white, deep red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Processional Cross Blessing (Rare Spell) `ethiopian-processional-cross-blessing`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections
- **Canonical appearance:** processional cross light, incense — Orthodox sacred: consultant-gated, reverent; n/a
- **Body/head/limbs:** processional cross light, incense — Orthodox sacred: consultant-gated, reverent
- **Clothing:** n/a
- **Weapons:** cross, incense
- **Symbols:** cross, incense
- **Colours:** gold, white, incense smoke
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Must-not-change:** Keep exactly: processional cross light, incense — Orthodox sacred: consultant-gated, reverent; signature: cross, incense; palette: gold, white, incense smoke. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Zar Spirit — PROVISIONAL (Epic Unit) `ethiopian-zar-spirit-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections
- **Canonical appearance:** spirit affliction tradition — depiction only with Ethiopian consultant, avoid exoticising; garments consultant-checked
- **Body/head/limbs:** spirit affliction tradition — depiction only with Ethiopian consultant, avoid exoticising
- **Clothing:** garments consultant-checked
- **Weapons:** drum, incense variant
- **Symbols:** drum, incense variant
- **Colours:** red, white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Must-not-change:** Keep exactly: spirit affliction tradition — depiction only with Ethiopian consultant, avoid exoticising; signature: drum, incense variant; palette: red, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Aksum Stela (Epic Artefact) `ethiopian-aksum-stela`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections
- **Canonical appearance:** carved granite stela with false windows/door; n/a
- **Body/head/limbs:** carved granite stela with false windows/door
- **Clothing:** n/a
- **Weapons:** stela carvings
- **Symbols:** stela carvings
- **Colours:** granite grey, gold light
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Must-not-change:** Keep exactly: carved granite stela with false windows/door; signature: stela carvings; palette: granite grey, gold light. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ezana (Legendary Unit) `ethiopian-ezana`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections
- **Canonical appearance:** Aksumite king, historical, coinage portrait variant; royal garments, crown variant
- **Body/head/limbs:** Aksumite king, historical, coinage portrait variant
- **Clothing:** royal garments, crown variant
- **Weapons:** sceptre, coin, cross/ disc transition motif flagged
- **Symbols:** sceptre, coin, cross/ disc transition motif flagged
- **Colours:** gold, white, purple
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Must-not-change:** Keep exactly: Aksumite king, historical, coinage portrait variant; signature: sceptre, coin, cross/ disc transition motif flagged; palette: gold, white, purple. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Abba / Highland Saint Figure — PROVISIONAL (Legendary Unit) `ethiopian-abba-highland-saint-figure-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections
- **Canonical appearance:** saintly elder — only with Orthodox consultant, otherwise replace with King Lalibela historical form; white robes, prayer staff variant
- **Body/head/limbs:** saintly elder — only with Orthodox consultant, otherwise replace with King Lalibela historical form
- **Clothing:** white robes, prayer staff variant
- **Weapons:** prayer staff, cross if permitted
- **Symbols:** prayer staff, cross if permitted
- **Colours:** white, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.
- **Must-not-change:** Keep exactly: saintly elder — only with Orthodox consultant, otherwise replace with King Lalibela historical form; signature: prayer staff, cross if permitted; palette: white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 34. Berber / Amazigh — Anzar & Tanit — Phase 4

- **Region:** North Africa (Morocco/Algeria/Tunisia/Libya) · **Family:** North Africa
- **Hero power:** Anzar's Rain: drought breaks — heal all, flood enemies
- **Arena:** Atlas mountains, oasis, Carthage stelae, desert edge
- **Voice profile:** Tamazight names checked, Amazigh identity terms correct (not 'Berber' as slur context), bendir consultant
- **Cross-myth fusion:** Anzar + Tlaloc (Mexica) = Rain Bringers of Desert & Lake
- **Respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Atlas Shepherd | `berber-atlas-shepherd` |
| Common | Unit | Izem Lion Guardian | `berber-izem-lion-guardian` |
| Rare | Unit | Ifri Cave Spirit | `berber-ifri-cave-spirit` |
| Rare | Spell | Rain of Anzar | `berber-rain-of-anzar` |
| Epic | Unit | Mastiman | `berber-mastiman` |
| Epic | Artefact | Sign of Tanit Stela | `berber-sign-of-tanit-stela` |
| Legendary | Unit | Tanit | `berber-tanit` |
| Legendary | Unit | Anzar | `berber-anzar` |

### Research sheets (per character — verify before making)

#### Atlas Shepherd (Common Unit) `berber-atlas-shepherd`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records
- **Canonical appearance:** human shepherd, mountain cloak; wool cloak, headcloth consultant-checked
- **Body/head/limbs:** human shepherd, mountain cloak
- **Clothing:** wool cloak, headcloth consultant-checked
- **Weapons:** staff, sling
- **Symbols:** staff, sling
- **Colours:** wool grey, Atlas green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Must-not-change:** Keep exactly: human shepherd, mountain cloak; signature: staff, sling; palette: wool grey, Atlas green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Izem Lion Guardian (Common Unit) `berber-izem-lion-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records
- **Canonical appearance:** Barbary lion, dark mane, spring guardian aspect; none
- **Body/head/limbs:** Barbary lion, dark mane, spring guardian aspect
- **Clothing:** none
- **Weapons:** spring, mountain pass
- **Symbols:** spring, mountain pass
- **Colours:** lion tawny, dark mane
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Must-not-change:** Keep exactly: Barbary lion, dark mane, spring guardian aspect; signature: spring, mountain pass; palette: lion tawny, dark mane. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ifri Cave Spirit (Rare Unit) `berber-ifri-cave-spirit`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records
- **Canonical appearance:** cave/spring spirit form — reconstruction flagged; stone/earth garments
- **Body/head/limbs:** cave/spring spirit form — reconstruction flagged
- **Clothing:** stone/earth garments
- **Weapons:** cave, spring basin
- **Symbols:** cave, spring basin
- **Colours:** stone grey, spring blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Must-not-change:** Keep exactly: cave/spring spirit form — reconstruction flagged; signature: cave, spring basin; palette: stone grey, spring blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rain of Anzar (Rare Spell) `berber-rain-of-anzar`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records
- **Canonical appearance:** rain returning to dry riverbed, bride-of-rain rite motif dignified, no body; n/a
- **Body/head/limbs:** rain returning to dry riverbed, bride-of-rain rite motif dignified, no body
- **Clothing:** n/a
- **Weapons:** rain, river
- **Symbols:** rain, river
- **Colours:** rain blue, earth green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Must-not-change:** Keep exactly: rain returning to dry riverbed, bride-of-rain rite motif dignified, no body; signature: rain, river; palette: rain blue, earth green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mastiman (Epic Unit) `berber-mastiman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records
- **Canonical appearance:** god of dead in Corippus — sparse source, reconstruction flagged; dark garments
- **Body/head/limbs:** god of dead in Corippus — sparse source, reconstruction flagged
- **Clothing:** dark garments
- **Weapons:** war cry, night motif (no human sacrifice spectacle)
- **Symbols:** war cry, night motif (no human sacrifice spectacle)
- **Colours:** black, silver, sand
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Must-not-change:** Keep exactly: god of dead in Corippus — sparse source, reconstruction flagged; signature: war cry, night motif (no human sacrifice spectacle); palette: black, silver, sand. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sign of Tanit Stela (Epic Artefact) `berber-sign-of-tanit-stela`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records
- **Canonical appearance:** votive stela with Tanit sign, accurate form; n/a
- **Body/head/limbs:** votive stela with Tanit sign, accurate form
- **Clothing:** n/a
- **Weapons:** Tanit sign, crescent-disc
- **Symbols:** Tanit sign, crescent-disc
- **Colours:** limestone, purple, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Must-not-change:** Keep exactly: votive stela with Tanit sign, accurate form; signature: Tanit sign, crescent-disc; palette: limestone, purple, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tanit (Legendary Unit) `berber-tanit`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records
- **Canonical appearance:** goddess, crescent/disc crown variant, outstretched arms in stelae; long robe, jewellery
- **Body/head/limbs:** goddess, crescent/disc crown variant, outstretched arms in stelae
- **Clothing:** long robe, jewellery
- **Weapons:** crescent, disc, palm variant
- **Symbols:** crescent, disc, palm variant
- **Colours:** purple, gold, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Must-not-change:** Keep exactly: goddess, crescent/disc crown variant, outstretched arms in stelae; signature: crescent, disc, palm variant; palette: purple, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Anzar (Legendary Unit) `berber-anzar`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records
- **Canonical appearance:** rain god, youthful, cloud/sky aspect; flowing garments consultant-checked
- **Body/head/limbs:** rain god, youthful, cloud/sky aspect
- **Clothing:** flowing garments consultant-checked
- **Weapons:** rain, ring motif in tale, river
- **Symbols:** rain, ring motif in tale, river
- **Colours:** rain blue, white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.
- **Must-not-change:** Keep exactly: rain god, youthful, cloud/sky aspect; signature: rain, ring motif in tale, river; palette: rain blue, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 35. Korean — Dangun, Sansin & Dokkaebi — Phase 2

- **Region:** Korea · **Family:** East Asia
- **Hero power:** Mountain Spirit Blessing: high ground units gain strength
- **Arena:** Baekdu mountain, pine, tiger, hanok shrine
- **Voice profile:** Korean names checked, gayageum/janggu, shamanic (musok) rites consultant-gated
- **Cross-myth fusion:** Dokkaebi + Tengu (Japanese) = Mountain Tricksters (distinct traditions)
- **Respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Hwarang Youth | `korean-hwarang-youth` |
| Common | Unit | Dokkaebi | `korean-dokkaebi` |
| Rare | Unit | Sansin | `korean-sansin` |
| Rare | Spell | Rain Prayer | `korean-rain-prayer` |
| Epic | Unit | Haetae | `korean-haetae` |
| Epic | Artefact | Celadon Vase | `korean-celadon-vase` |
| Legendary | Unit | Ungnyeo | `korean-ungnyeo` |
| Legendary | Unit | Dangun | `korean-dangun` |

### Research sheets (per character — verify before making)

#### Hwarang Youth (Common Unit) `korean-hwarang-youth`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship
- **Canonical appearance:** youthful warrior-poet, topknot variant; hanbok-inspired uniform checked, headband
- **Body/head/limbs:** youthful warrior-poet, topknot variant
- **Clothing:** hanbok-inspired uniform checked, headband
- **Weapons:** bow, sword
- **Symbols:** bow, sword
- **Colours:** white, blue, red accent
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Must-not-change:** Keep exactly: youthful warrior-poet, topknot variant; signature: bow, sword; palette: white, blue, red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Dokkaebi (Common Unit) `korean-dokkaebi`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship
- **Canonical appearance:** goblin spirit, horn(s) variant, playful not evil-only; traditional garments variant
- **Body/head/limbs:** goblin spirit, horn(s) variant, playful not evil-only
- **Clothing:** traditional garments variant
- **Weapons:** dokkaebi bangmangi club, magic hat gamtu variant
- **Symbols:** dokkaebi bangmangi club, magic hat gamtu variant
- **Colours:** red/blue skin variants flagged, earth tones
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Must-not-change:** Keep exactly: goblin spirit, horn(s) variant, playful not evil-only; signature: dokkaebi bangmangi club, magic hat gamtu variant; palette: red/blue skin variants flagged, earth tones. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sansin (Rare Unit) `korean-sansin`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship
- **Canonical appearance:** mountain spirit elder, white beard, tiger companion; white robes, staff
- **Body/head/limbs:** mountain spirit elder, white beard, tiger companion
- **Clothing:** white robes, staff
- **Weapons:** staff, tiger, pine, gourd
- **Symbols:** staff, tiger, pine, gourd
- **Colours:** white, pine green, tiger orange
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Must-not-change:** Keep exactly: mountain spirit elder, white beard, tiger companion; signature: staff, tiger, pine, gourd; palette: white, pine green, tiger orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rain Prayer (Rare Spell) `korean-rain-prayer`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship
- **Canonical appearance:** rain over rice fields, shamanic rite motif consultant-gated, no body; n/a
- **Body/head/limbs:** rain over rice fields, shamanic rite motif consultant-gated, no body
- **Clothing:** n/a
- **Weapons:** rain, rice
- **Symbols:** rain, rice
- **Colours:** rain blue, rice gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Must-not-change:** Keep exactly: rain over rice fields, shamanic rite motif consultant-gated, no body; signature: rain, rice; palette: rain blue, rice gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Haetae (Epic Unit) `korean-haetae`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship
- **Canonical appearance:** lion-like beast, horn, scales, fire-eating guardian; none
- **Body/head/limbs:** lion-like beast, horn, scales, fire-eating guardian
- **Clothing:** none
- **Weapons:** horn, scales, bells
- **Symbols:** horn, scales, bells
- **Colours:** gold, green scales, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Must-not-change:** Keep exactly: lion-like beast, horn, scales, fire-eating guardian; signature: horn, scales, bells; palette: gold, green scales, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Celadon Vase (Epic Artefact) `korean-celadon-vase`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship
- **Canonical appearance:** Goryeo celadon vase, crane inlay motif; n/a
- **Body/head/limbs:** Goryeo celadon vase, crane inlay motif
- **Clothing:** n/a
- **Weapons:** celadon glaze, cranes
- **Symbols:** celadon glaze, cranes
- **Colours:** celadon green, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Must-not-change:** Keep exactly: Goryeo celadon vase, crane inlay motif; signature: celadon glaze, cranes; palette: celadon green, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ungnyeo (Legendary Unit) `korean-ungnyeo`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship
- **Canonical appearance:** bear-woman ancestor, dignified woman form with bear association; garments consultant-checked
- **Body/head/limbs:** bear-woman ancestor, dignified woman form with bear association
- **Clothing:** garments consultant-checked
- **Weapons:** mugwort, garlic motif in Dangun tale, cave
- **Symbols:** mugwort, garlic motif in Dangun tale, cave
- **Colours:** earth brown, white, green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Must-not-change:** Keep exactly: bear-woman ancestor, dignified woman form with bear association; signature: mugwort, garlic motif in Dangun tale, cave; palette: earth brown, white, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Dangun (Legendary Unit) `korean-dangun`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship
- **Canonical appearance:** founder king, son of Hwanung in tradition, regal; royal garments checked, crown variant
- **Body/head/limbs:** founder king, son of Hwanung in tradition, regal
- **Clothing:** royal garments checked, crown variant
- **Weapons:** sceptre, altar motif
- **Symbols:** sceptre, altar motif
- **Colours:** white, gold, sky blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.
- **Must-not-change:** Keep exactly: founder king, son of Hwanung in tradition, regal; signature: sceptre, altar motif; palette: white, gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 36. Mongolian — Eternal Blue Sky — Phase 3

- **Region:** Mongolia / steppe · **Family:** Central Asia
- **Hero power:** Eternal Blue Sky: fate (zaya) favours the bold — first attacker each turn blessed
- **Arena:** Steppe ger, sacred mountain ovoo (respectful), horse herd
- **Voice profile:** Mongolian names checked, morin khuur and throat singing by Mongolian artists/consultant
- **Cross-myth fusion:** Tengri + Dievas (Baltic) = Sky Fathers of Steppe & Oak
- **Respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Steppe Horse Archer | `mongolian-steppe-horse-archer` |
| Common | Unit | Blue Wolf (Börte Chino) | `mongolian-blue-wolf` |
| Rare | Unit | Etugen Eke | `mongolian-etugen-eke` |
| Rare | Spell | Wind Horse (Khiimori) | `mongolian-wind-horse` |
| Epic | Unit | Erlik Khan | `mongolian-erlik-khan` |
| Epic | Artefact | Morin Khuur | `mongolian-morin-khuur` |
| Legendary | Unit | Geser Khan | `mongolian-geser-khan` |
| Legendary | Unit | Tengri | `mongolian-tengri` |

### Research sheets (per character — verify before making)

#### Steppe Horse Archer (Common Unit) `mongolian-steppe-horse-archer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated
- **Canonical appearance:** human archer on horse, deel robe; deel (pattern checked), hat, boots
- **Body/head/limbs:** human archer on horse, deel robe
- **Clothing:** deel (pattern checked), hat, boots
- **Weapons:** composite bow, sabre
- **Symbols:** composite bow, sabre
- **Colours:** deel blue/red checked, leather
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Must-not-change:** Keep exactly: human archer on horse, deel robe; signature: composite bow, sabre; palette: deel blue/red checked, leather. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Blue Wolf (Börte Chino) (Common Unit) `mongolian-blue-wolf`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated
- **Canonical appearance:** blue-grey wolf, ancestor in Secret History; none
- **Body/head/limbs:** blue-grey wolf, ancestor in Secret History
- **Clothing:** none
- **Weapons:** steppe, doe companion motif
- **Symbols:** steppe, doe companion motif
- **Colours:** blue-grey, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Must-not-change:** Keep exactly: blue-grey wolf, ancestor in Secret History; signature: steppe, doe companion motif; palette: blue-grey, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Etugen Eke (Rare Unit) `mongolian-etugen-eke`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated
- **Canonical appearance:** earth mother, mature goddess aspect; garments consultant-checked
- **Body/head/limbs:** earth mother, mature goddess aspect
- **Clothing:** garments consultant-checked
- **Weapons:** earth, pasture, mountains
- **Symbols:** earth, pasture, mountains
- **Colours:** earth brown, green, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Must-not-change:** Keep exactly: earth mother, mature goddess aspect; signature: earth, pasture, mountains; palette: earth brown, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Wind Horse (Khiimori) (Rare Spell) `mongolian-wind-horse`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated
- **Canonical appearance:** wind horse flag spirit, prayer flags — Buddhist/Tengrist: consultant-gated; n/a
- **Body/head/limbs:** wind horse flag spirit, prayer flags — Buddhist/Tengrist: consultant-gated
- **Clothing:** n/a
- **Weapons:** wind horse, flags if permitted
- **Symbols:** wind horse, flags if permitted
- **Colours:** blue, white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Must-not-change:** Keep exactly: wind horse flag spirit, prayer flags — Buddhist/Tengrist: consultant-gated; signature: wind horse, flags if permitted; palette: blue, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Erlik Khan (Epic Unit) `mongolian-erlik-khan`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated
- **Canonical appearance:** underworld ruler, stern, Altai/Mongolian variants distinguished; dark royal garments
- **Body/head/limbs:** underworld ruler, stern, Altai/Mongolian variants distinguished
- **Clothing:** dark royal garments
- **Weapons:** sceptre, underworld gate
- **Symbols:** sceptre, underworld gate
- **Colours:** black, iron, red
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Must-not-change:** Keep exactly: underworld ruler, stern, Altai/Mongolian variants distinguished; signature: sceptre, underworld gate; palette: black, iron, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Morin Khuur (Epic Artefact) `mongolian-morin-khuur`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated
- **Canonical appearance:** horsehead fiddle, carved horse head; n/a
- **Body/head/limbs:** horsehead fiddle, carved horse head
- **Clothing:** n/a
- **Weapons:** fiddle, bow
- **Symbols:** fiddle, bow
- **Colours:** wood brown, horsehair white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Must-not-change:** Keep exactly: horsehead fiddle, carved horse head; signature: fiddle, bow; palette: wood brown, horsehair white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Geser Khan (Legendary Unit) `mongolian-geser-khan`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated
- **Canonical appearance:** epic hero sent from heaven, youthful warrior; armour/robes variant
- **Body/head/limbs:** epic hero sent from heaven, youthful warrior
- **Clothing:** armour/robes variant
- **Weapons:** sword, bow, horse
- **Symbols:** sword, bow, horse
- **Colours:** gold, blue, steel
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Must-not-change:** Keep exactly: epic hero sent from heaven, youthful warrior; signature: sword, bow, horse; palette: gold, blue, steel. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tengri (Legendary Unit) `mongolian-tengri`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated
- **Canonical appearance:** Eternal Blue Sky — abstract supreme, depiction as sky/light form preferred over human body; n/a sky form
- **Body/head/limbs:** Eternal Blue Sky — abstract supreme, depiction as sky/light form preferred over human body
- **Clothing:** n/a sky form
- **Weapons:** blue sky, fate light
- **Symbols:** blue sky, fate light
- **Colours:** eternal blue, white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.
- **Must-not-change:** Keep exactly: Eternal Blue Sky — abstract supreme, depiction as sky/light form preferred over human body; signature: blue sky, fate light; palette: eternal blue, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 37. Tibetan — Protectors & Epic of Gesar — Phase 3

- **Region:** Tibet / Himalayas · **Family:** Himalayas
- **Hero power:** Wind Horse Blessing: fortune rises — buff weakest units
- **Arena:** Himalayan monastery (respectful exterior), prayer flags, snow peaks
- **Voice profile:** Tibetan names (Wylie checked), chant only by Tibetan practitioners/consultant, no imitation mantra
- **Cross-myth fusion:** Gesar + Geser (Mongolian) = Epic Kings, regional forms distinct
- **Respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Khampa Horseman | `tibetan-khampa-horseman` |
| Common | Unit | Snow Lion | `tibetan-snow-lion` |
| Rare | Unit | Palden Lhamo — PROVISIONAL | `tibetan-palden-lhamo-provisional` |
| Rare | Spell | Prayer Flag Wind | `tibetan-prayer-flag-wind` |
| Epic | Unit | Mahakala — PROVISIONAL | `tibetan-mahakala-provisional` |
| Epic | Artefact | Prayer Wheel — PROVISIONAL | `tibetan-prayer-wheel-provisional` |
| Legendary | Unit | Green Tara — PROVISIONAL | `tibetan-green-tara-provisional` |
| Legendary | Unit | Gesar of Ling | `tibetan-gesar-of-ling` |

### Research sheets (per character — verify before making)

#### Khampa Horseman (Common Unit) `tibetan-khampa-horseman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished
- **Canonical appearance:** human horseman, braided hair variant; chuba robe, boots, coral/turquoise ornaments checked
- **Body/head/limbs:** human horseman, braided hair variant
- **Clothing:** chuba robe, boots, coral/turquoise ornaments checked
- **Weapons:** sword, horse
- **Symbols:** sword, horse
- **Colours:** chuba colours checked, turquoise, coral
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Must-not-change:** Keep exactly: human horseman, braided hair variant; signature: sword, horse; palette: chuba colours checked, turquoise, coral. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Snow Lion (Common Unit) `tibetan-snow-lion`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished
- **Canonical appearance:** white lion, turquoise mane, joyful strength; none
- **Body/head/limbs:** white lion, turquoise mane, joyful strength
- **Clothing:** none
- **Weapons:** snow mountains, jewel variant
- **Symbols:** snow mountains, jewel variant
- **Colours:** white, turquoise mane
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Must-not-change:** Keep exactly: white lion, turquoise mane, joyful strength; signature: snow mountains, jewel variant; palette: white, turquoise mane. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Palden Lhamo — PROVISIONAL (Rare Unit) `tibetan-palden-lhamo-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished
- **Canonical appearance:** wrathful female protector, dark blue, mule mount — Buddhist consultant required; garments/iconography consultant-checked
- **Body/head/limbs:** wrathful female protector, dark blue, mule mount — Buddhist consultant required
- **Clothing:** garments/iconography consultant-checked
- **Weapons:** skull cup, sword, mule
- **Symbols:** skull cup, sword, mule
- **Colours:** dark blue, gold, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Must-not-change:** Keep exactly: wrathful female protector, dark blue, mule mount — Buddhist consultant required; signature: skull cup, sword, mule; palette: dark blue, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Prayer Flag Wind (Rare Spell) `tibetan-prayer-flag-wind`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished
- **Canonical appearance:** prayer flags in Himalayan wind — sacred: consultant-gated, mantras not gibberish; n/a
- **Body/head/limbs:** prayer flags in Himalayan wind — sacred: consultant-gated, mantras not gibberish
- **Clothing:** n/a
- **Weapons:** flags five colours if permitted
- **Symbols:** flags five colours if permitted
- **Colours:** blue white red green yellow
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Must-not-change:** Keep exactly: prayer flags in Himalayan wind — sacred: consultant-gated, mantras not gibberish; signature: flags five colours if permitted; palette: blue white red green yellow. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mahakala — PROVISIONAL (Epic Unit) `tibetan-mahakala-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished
- **Canonical appearance:** wrathful protector, dark form, crown of skulls in iconography — consultant required, not demon; iconography consultant-checked
- **Body/head/limbs:** wrathful protector, dark form, crown of skulls in iconography — consultant required, not demon
- **Clothing:** iconography consultant-checked
- **Weapons:** chopper, skull cup
- **Symbols:** chopper, skull cup
- **Colours:** black-blue, gold, flame
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Must-not-change:** Keep exactly: wrathful protector, dark form, crown of skulls in iconography — consultant required, not demon; signature: chopper, skull cup; palette: black-blue, gold, flame. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Prayer Wheel — PROVISIONAL (Epic Artefact) `tibetan-prayer-wheel-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished
- **Canonical appearance:** mani wheel with mantra — sacred object, consultant-gated; n/a
- **Body/head/limbs:** mani wheel with mantra — sacred object, consultant-gated
- **Clothing:** n/a
- **Weapons:** wheel, mantra if permitted
- **Symbols:** wheel, mantra if permitted
- **Colours:** copper, gold, turquoise
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Must-not-change:** Keep exactly: mani wheel with mantra — sacred object, consultant-gated; signature: wheel, mantra if permitted; palette: copper, gold, turquoise. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Green Tara — PROVISIONAL (Legendary Unit) `tibetan-green-tara-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished
- **Canonical appearance:** bodhisattva of compassion, green, leg extended in readiness; silk garments, crown, jewellery iconography-checked
- **Body/head/limbs:** bodhisattva of compassion, green, leg extended in readiness
- **Clothing:** silk garments, crown, jewellery iconography-checked
- **Weapons:** lotus, mudra
- **Symbols:** lotus, mudra
- **Colours:** green, gold, lotus pink
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Must-not-change:** Keep exactly: bodhisattva of compassion, green, leg extended in readiness; signature: lotus, mudra; palette: green, gold, lotus pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Gesar of Ling (Legendary Unit) `tibetan-gesar-of-ling`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished
- **Canonical appearance:** epic king hero, youthful warrior; armour/robes variant
- **Body/head/limbs:** epic king hero, youthful warrior
- **Clothing:** armour/robes variant
- **Weapons:** sword, bow, horse
- **Symbols:** sword, bow, horse
- **Colours:** gold, white, turquoise
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.
- **Must-not-change:** Keep exactly: epic king hero, youthful warrior; signature: sword, bow, horse; palette: gold, white, turquoise. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 38. Thai — Ramakien, Naga & Phi — Phase 2

- **Region:** Thailand · **Family:** Southeast Asia
- **Hero power:** Merit Making: good deeds shield your crystal
- **Arena:** Wat temple spires, Chao Phraya river, lotus, naga stairs
- **Voice profile:** Thai names checked, ranat/piphat consultant, Ramakien vs folk phi distinguished
- **Cross-myth fusion:** Hanuman (Thai Ramakien form) + Hanuman (Hindu) as regional forms, distinct sheets
- **Respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Sources:** Ramakien; Thai folklore; temple mural iconography

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Muay Thai Guardian | `thai-muay-thai-guardian` |
| Common | Unit | Naga | `thai-naga` |
| Rare | Unit | Hanuman (Ramakien) | `thai-hanuman` |
| Rare | Spell | Songkran Blessing | `thai-songkran-blessing` |
| Epic | Unit | Garuda (Thai) | `thai-garuda` |
| Epic | Artefact | Khon Mask | `thai-khon-mask` |
| Legendary | Unit | Phra Mae Thorani | `thai-phra-mae-thorani` |
| Legendary | Unit | Indra (Phra In) | `thai-indra` |

### Research sheets (per character — verify before making)

#### Muay Thai Guardian (Common Unit) `thai-muay-thai-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ramakien; Thai folklore; temple mural iconography
- **Canonical appearance:** human fighter, mongkol headband, prajioud armbands; shorts, hand wraps
- **Body/head/limbs:** human fighter, mongkol headband, prajioud armbands
- **Clothing:** shorts, hand wraps
- **Weapons:** stance, knee/elbow
- **Symbols:** stance, knee/elbow
- **Colours:** red/blue, gold mongkol
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Must-not-change:** Keep exactly: human fighter, mongkol headband, prajioud armbands; signature: stance, knee/elbow; palette: red/blue, gold mongkol. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Naga (Common Unit) `thai-naga`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ramakien; Thai folklore; temple mural iconography
- **Canonical appearance:** serpent with crest, multiple heads variant, river guardian; none
- **Body/head/limbs:** serpent with crest, multiple heads variant, river guardian
- **Clothing:** none
- **Weapons:** crest, water, temple stairs
- **Symbols:** crest, water, temple stairs
- **Colours:** emerald, gold, ruby
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Must-not-change:** Keep exactly: serpent with crest, multiple heads variant, river guardian; signature: crest, water, temple stairs; palette: emerald, gold, ruby. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hanuman (Ramakien) (Rare Unit) `thai-hanuman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ramakien; Thai folklore; temple mural iconography
- **Canonical appearance:** white vanara, devoted, size-changing in epic; royal ornaments variant
- **Body/head/limbs:** white vanara, devoted, size-changing in epic
- **Clothing:** royal ornaments variant
- **Weapons:** trident/dagger variant in Thai art checked
- **Symbols:** trident/dagger variant in Thai art checked
- **Colours:** white, gold, red
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Must-not-change:** Keep exactly: white vanara, devoted, size-changing in epic; signature: trident/dagger variant in Thai art checked; palette: white, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Songkran Blessing (Rare Spell) `thai-songkran-blessing`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ramakien; Thai folklore; temple mural iconography
- **Canonical appearance:** water blessing, lotus, temple fair — respectful festival framing; n/a
- **Body/head/limbs:** water blessing, lotus, temple fair — respectful festival framing
- **Clothing:** n/a
- **Weapons:** water bowl, lotus
- **Symbols:** water bowl, lotus
- **Colours:** water blue, lotus pink, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Must-not-change:** Keep exactly: water blessing, lotus, temple fair — respectful festival framing; signature: water bowl, lotus; palette: water blue, lotus pink, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Garuda (Thai) (Epic Unit) `thai-garuda`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ramakien; Thai folklore; temple mural iconography
- **Canonical appearance:** bird-man, wings, muscular, royal emblem association — use with care; royal ornaments
- **Body/head/limbs:** bird-man, wings, muscular, royal emblem association — use with care
- **Clothing:** royal ornaments
- **Weapons:** wings, talons
- **Symbols:** wings, talons
- **Colours:** red, gold, green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Must-not-change:** Keep exactly: bird-man, wings, muscular, royal emblem association — use with care; signature: wings, talons; palette: red, gold, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Khon Mask (Epic Artefact) `thai-khon-mask`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ramakien; Thai folklore; temple mural iconography
- **Canonical appearance:** Ramakien khon dance mask, Hanuman/Rama variant — accurate craft; n/a
- **Body/head/limbs:** Ramakien khon dance mask, Hanuman/Rama variant — accurate craft
- **Clothing:** n/a
- **Weapons:** mask, gold leaf
- **Symbols:** mask, gold leaf
- **Colours:** gold, white/red variant
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Must-not-change:** Keep exactly: Ramakien khon dance mask, Hanuman/Rama variant — accurate craft; signature: mask, gold leaf; palette: gold, white/red variant. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Phra Mae Thorani (Legendary Unit) `thai-phra-mae-thorani`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Ramakien; Thai folklore; temple mural iconography
- **Canonical appearance:** earth goddess wringing water from hair, witness to Buddha — Buddhist consultant-gated; traditional garments checked
- **Body/head/limbs:** earth goddess wringing water from hair, witness to Buddha — Buddhist consultant-gated
- **Clothing:** traditional garments checked
- **Weapons:** hair water stream, lotus
- **Symbols:** hair water stream, lotus
- **Colours:** gold, earth, water blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Must-not-change:** Keep exactly: earth goddess wringing water from hair, witness to Buddha — Buddhist consultant-gated; signature: hair water stream, lotus; palette: gold, earth, water blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Indra (Phra In) (Legendary Unit) `thai-indra`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Ramakien; Thai folklore; temple mural iconography
- **Canonical appearance:** king of gods in Thai tradition, green skin in Thai art variant; royal garments, crown
- **Body/head/limbs:** king of gods in Thai tradition, green skin in Thai art variant
- **Clothing:** royal garments, crown
- **Weapons:** vajra, Erawan elephant mount variant
- **Symbols:** vajra, Erawan elephant mount variant
- **Colours:** green, gold, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.
- **Must-not-change:** Keep exactly: king of gods in Thai tradition, green skin in Thai art variant; signature: vajra, Erawan elephant mount variant; palette: green, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 39. Vietnamese — Dragon & Fairy Ancestors — Phase 2

- **Region:** Vietnam · **Family:** Southeast Asia
- **Hero power:** Children of Dragon & Fairy: mountain and sea units empower each other
- **Arena:** Ha Long Bay karsts, Red River delta, mountain temple
- **Voice profile:** Vietnamese diacritics exact, dan bau/trong consultant, folk religion respectful
- **Cross-myth fusion:** Lạc Long Quân + Ryujin (Japanese) = Dragon Lords
- **Respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Red River Fisher | `vietnamese-red-river-fisher` |
| Common | Unit | Kim Quy | `vietnamese-kim-quy` |
| Rare | Unit | Sơn Tinh | `vietnamese-son-tinh` |
| Rare | Spell | Monsoon Flood | `vietnamese-monsoon-flood` |
| Epic | Unit | Thủy Tinh | `vietnamese-thuy-tinh` |
| Epic | Artefact | Lê Lợi Sword | `vietnamese-le-loi-sword` |
| Legendary | Unit | Âu Cơ | `vietnamese-au-co` |
| Legendary | Unit | Lạc Long Quân | `vietnamese-lac-long-quan` |

### Research sheets (per character — verify before making)

#### Red River Fisher (Common Unit) `vietnamese-red-river-fisher`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography
- **Canonical appearance:** human fisher, conical hat nón lá; simple garments checked
- **Body/head/limbs:** human fisher, conical hat nón lá
- **Clothing:** simple garments checked
- **Weapons:** net, boat
- **Symbols:** net, boat
- **Colours:** earth, river blue, straw
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Must-not-change:** Keep exactly: human fisher, conical hat nón lá; signature: net, boat; palette: earth, river blue, straw. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kim Quy (Common Unit) `vietnamese-kim-quy`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography
- **Canonical appearance:** golden turtle, divine messenger, sword-return legend; none
- **Body/head/limbs:** golden turtle, divine messenger, sword-return legend
- **Clothing:** none
- **Weapons:** golden shell, sword motif
- **Symbols:** golden shell, sword motif
- **Colours:** gold, emerald
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Must-not-change:** Keep exactly: golden turtle, divine messenger, sword-return legend; signature: golden shell, sword motif; palette: gold, emerald. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Sơn Tinh (Rare Unit) `vietnamese-son-tinh`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography
- **Canonical appearance:** mountain spirit, youthful, Tản Viên aspect; garments consultant-checked
- **Body/head/limbs:** mountain spirit, youthful, Tản Viên aspect
- **Clothing:** garments consultant-checked
- **Weapons:** mountain, betrothal gifts motif
- **Symbols:** mountain, betrothal gifts motif
- **Colours:** mountain green, gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Must-not-change:** Keep exactly: mountain spirit, youthful, Tản Viên aspect; signature: mountain, betrothal gifts motif; palette: mountain green, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Monsoon Flood (Rare Spell) `vietnamese-monsoon-flood`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography
- **Canonical appearance:** flood rising against mountain, no body; n/a
- **Body/head/limbs:** flood rising against mountain, no body
- **Clothing:** n/a
- **Weapons:** flood wave, mountain
- **Symbols:** flood wave, mountain
- **Colours:** flood blue, mountain green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Must-not-change:** Keep exactly: flood rising against mountain, no body; signature: flood wave, mountain; palette: flood blue, mountain green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Thủy Tinh (Epic Unit) `vietnamese-thuy-tinh`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography
- **Canonical appearance:** water spirit, fierce, flood-bringer; garments consultant-checked
- **Body/head/limbs:** water spirit, fierce, flood-bringer
- **Clothing:** garments consultant-checked
- **Weapons:** waves, storm
- **Symbols:** waves, storm
- **Colours:** deep blue, foam white, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Must-not-change:** Keep exactly: water spirit, fierce, flood-bringer; signature: waves, storm; palette: deep blue, foam white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lê Lợi Sword (Epic Artefact) `vietnamese-le-loi-sword`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography
- **Canonical appearance:** legendary returned sword, lake motif — historical legend, respectful; n/a
- **Body/head/limbs:** legendary returned sword, lake motif — historical legend, respectful
- **Clothing:** n/a
- **Weapons:** sword, turtle
- **Symbols:** sword, turtle
- **Colours:** steel, gold, lake green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Must-not-change:** Keep exactly: legendary returned sword, lake motif — historical legend, respectful; signature: sword, turtle; palette: steel, gold, lake green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Âu Cơ (Legendary Unit) `vietnamese-au-co`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography
- **Canonical appearance:** mountain fairy ancestress, dignified, hundred-egg origin told respectfully; áo dài-inspired ancestral garments consultant-checked
- **Body/head/limbs:** mountain fairy ancestress, dignified, hundred-egg origin told respectfully
- **Clothing:** áo dài-inspired ancestral garments consultant-checked
- **Weapons:** mountain, eggs/children motif dignified
- **Symbols:** mountain, eggs/children motif dignified
- **Colours:** white, gold, mountain green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Must-not-change:** Keep exactly: mountain fairy ancestress, dignified, hundred-egg origin told respectfully; signature: mountain, eggs/children motif dignified; palette: white, gold, mountain green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lạc Long Quân (Legendary Unit) `vietnamese-lac-long-quan`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography
- **Canonical appearance:** dragon lord ancestress/father, dragon-human form variant; royal garments consultant-checked, dragon motifs
- **Body/head/limbs:** dragon lord ancestress/father, dragon-human form variant
- **Clothing:** royal garments consultant-checked, dragon motifs
- **Weapons:** dragon, sea, sword variant
- **Symbols:** dragon, sea, sword variant
- **Colours:** sea blue, gold, red
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.
- **Must-not-change:** Keep exactly: dragon lord ancestress/father, dragon-human form variant; signature: dragon, sea, sword variant; palette: sea blue, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 40. Filipino — Bathala, Diwata & Anito — Phase 3

- **Region:** Philippines (Tagalog focus, labelled) · **Family:** Southeast Asia
- **Hero power:** Anito Blessing: ancestors shield descendants
- **Arena:** Rice terraces, balete tree, island sea dawn
- **Voice profile:** Filipino/Tagalog names checked, kulintang consultant; ethnolinguistic group labelled per card
- **Cross-myth fusion:** Mayari + Artemis (Greek) = Moon Goddesses
- **Respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Rice Terrace Farmer | `filipino-rice-terrace-farmer` |
| Common | Unit | Tikbalang | `filipino-tikbalang` |
| Rare | Unit | Maria Makiling | `filipino-maria-makiling` |
| Rare | Spell | Amihan Wind | `filipino-amihan-wind` |
| Epic | Unit | Apolaki | `filipino-apolaki` |
| Epic | Artefact | Bulul Figure — PROVISIONAL | `filipino-bulul-figure-provisional` |
| Legendary | Unit | Mayari | `filipino-mayari` |
| Legendary | Unit | Bathala | `filipino-bathala` |

### Research sheets (per character — verify before making)

#### Rice Terrace Farmer (Common Unit) `filipino-rice-terrace-farmer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions
- **Canonical appearance:** human farmer, salakot hat variant; simple garments checked
- **Body/head/limbs:** human farmer, salakot hat variant
- **Clothing:** simple garments checked
- **Weapons:** bolo, rice sheaf
- **Symbols:** bolo, rice sheaf
- **Colours:** earth, rice gold, green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Must-not-change:** Keep exactly: human farmer, salakot hat variant; signature: bolo, rice sheaf; palette: earth, rice gold, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tikbalang (Common Unit) `filipino-tikbalang`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions
- **Canonical appearance:** horse-headed humanoid, long limbs, forest trickster; minimal garments
- **Body/head/limbs:** horse-headed humanoid, long limbs, forest trickster
- **Clothing:** minimal garments
- **Weapons:** forest, misleading paths
- **Symbols:** forest, misleading paths
- **Colours:** brown horse head, dark skin
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Must-not-change:** Keep exactly: horse-headed humanoid, long limbs, forest trickster; signature: forest, misleading paths; palette: brown horse head, dark skin. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Maria Makiling (Rare Unit) `filipino-maria-makiling`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions
- **Canonical appearance:** diwata of Mount Makiling, youthful woman, forest guardian; white garments variant
- **Body/head/limbs:** diwata of Mount Makiling, youthful woman, forest guardian
- **Clothing:** white garments variant
- **Weapons:** forest, healing herbs
- **Symbols:** forest, healing herbs
- **Colours:** white, forest green, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Must-not-change:** Keep exactly: diwata of Mount Makiling, youthful woman, forest guardian; signature: forest, healing herbs; palette: white, forest green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Amihan Wind (Rare Spell) `filipino-amihan-wind`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions
- **Canonical appearance:** northeast wind, bird form variant, peace-bringer in creation tale; n/a
- **Body/head/limbs:** northeast wind, bird form variant, peace-bringer in creation tale
- **Clothing:** n/a
- **Weapons:** wind, bird
- **Symbols:** wind, bird
- **Colours:** wind blue, white, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Must-not-change:** Keep exactly: northeast wind, bird form variant, peace-bringer in creation tale; signature: wind, bird; palette: wind blue, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Apolaki (Epic Unit) `filipino-apolaki`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions
- **Canonical appearance:** sun/warrior god in Pangasinan/Kapampangan traditions — labelled, not purely Tagalog; warrior garments consultant-checked
- **Body/head/limbs:** sun/warrior god in Pangasinan/Kapampangan traditions — labelled, not purely Tagalog
- **Clothing:** warrior garments consultant-checked
- **Weapons:** sun, spear/shield variant
- **Symbols:** sun, spear/shield variant
- **Colours:** sun gold, red, bronze
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Must-not-change:** Keep exactly: sun/warrior god in Pangasinan/Kapampangan traditions — labelled, not purely Tagalog; signature: sun, spear/shield variant; palette: sun gold, red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Bulul Figure — PROVISIONAL (Epic Artefact) `filipino-bulul-figure-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions
- **Canonical appearance:** Ifugao rice guardian carving — Indigenous sacred: depiction only with Ifugao consultation, otherwise replace; n/a
- **Body/head/limbs:** Ifugao rice guardian carving — Indigenous sacred: depiction only with Ifugao consultation, otherwise replace
- **Clothing:** n/a
- **Weapons:** carved figure if permitted
- **Symbols:** carved figure if permitted
- **Colours:** wood brown
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Must-not-change:** Keep exactly: Ifugao rice guardian carving — Indigenous sacred: depiction only with Ifugao consultation, otherwise replace; signature: carved figure if permitted; palette: wood brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mayari (Legendary Unit) `filipino-mayari`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions
- **Canonical appearance:** moon goddess in Tagalog/Zambal traditions — variants labelled, one-eyed variant in some tales flagged; garments consultant-checked
- **Body/head/limbs:** moon goddess in Tagalog/Zambal traditions — variants labelled, one-eyed variant in some tales flagged
- **Clothing:** garments consultant-checked
- **Weapons:** moon, light
- **Symbols:** moon, light
- **Colours:** moon silver, white, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Must-not-change:** Keep exactly: moon goddess in Tagalog/Zambal traditions — variants labelled, one-eyed variant in some tales flagged; signature: moon, light; palette: moon silver, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Bathala (Legendary Unit) `filipino-bathala`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions
- **Canonical appearance:** supreme creator in Tagalog tradition — depiction consultant-gated, possibly light form; radiant garments consultant-checked
- **Body/head/limbs:** supreme creator in Tagalog tradition — depiction consultant-gated, possibly light form
- **Clothing:** radiant garments consultant-checked
- **Weapons:** creation light, sky
- **Symbols:** creation light, sky
- **Colours:** white, gold, sky blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.
- **Must-not-change:** Keep exactly: supreme creator in Tagalog tradition — depiction consultant-gated, possibly light form; signature: creation light, sky; palette: white, gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 41. Nusantara — Dewata, Wayang & Archipelago Spirits — Phase 2

- **Region:** Indonesia / Malay Archipelago · **Family:** Southeast Asia
- **Hero power:** Gotong Royong: units sharing a lane share strength
- **Arena:** Borobudur/Prambanan silhouette (respectful), volcano, rice terraces, sea
- **Voice profile:** Bahasa/regional names checked, gamelan consultant; Javanese/Balinese/Sundanese etc labelled per card
- **Cross-myth fusion:** Garuda (Nusantara) + Garuda (Thai/Hindu) regional forms distinct; Barong + Lion Dance cross-set festival
- **Respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Wayang Puppet Scout | `nusantara-wayang-puppet-scout` |
| Common | Unit | Barong (Bali) | `nusantara-barong` |
| Rare | Unit | Rangda (Bali) | `nusantara-rangda` |
| Rare | Spell | Gamelan Resonance | `nusantara-gamelan-resonance` |
| Epic | Unit | Nyai Roro Kidul (Java) | `nusantara-nyai-roro-kidul` |
| Epic | Artefact | Keris | `nusantara-keris` |
| Legendary | Unit | Semar (Java) | `nusantara-semar` |
| Legendary | Unit | Garuda (Nusantara) | `nusantara-garuda` |

### Research sheets (per character — verify before making)

#### Wayang Puppet Scout (Common Unit) `nusantara-wayang-puppet-scout`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore
- **Canonical appearance:** wayang kulit shadow puppet form, articulated arms, profile face; puppet costume painted checked
- **Body/head/limbs:** wayang kulit shadow puppet form, articulated arms, profile face
- **Clothing:** puppet costume painted checked
- **Weapons:** kayon motif, shadow screen
- **Symbols:** kayon motif, shadow screen
- **Colours:** shadow brown/black, gold paint
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Must-not-change:** Keep exactly: wayang kulit shadow puppet form, articulated arms, profile face; signature: kayon motif, shadow screen; palette: shadow brown/black, gold paint. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Barong (Bali) (Common Unit) `nusantara-barong`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore
- **Canonical appearance:** lion-like guardian, shaggy mane, ornate mask, benevolent; ornate costume, mirrors/gold checked
- **Body/head/limbs:** lion-like guardian, shaggy mane, ornate mask, benevolent
- **Clothing:** ornate costume, mirrors/gold checked
- **Weapons:** dance, protection
- **Symbols:** dance, protection
- **Colours:** white shag, gold, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Must-not-change:** Keep exactly: lion-like guardian, shaggy mane, ornate mask, benevolent; signature: dance, protection; palette: white shag, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rangda (Bali) (Rare Unit) `nusantara-rangda`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore
- **Canonical appearance:** witch queen, long nails, wild hair, mask form — sacred performance, consultant-gated; checkered cloth poleng, mask
- **Body/head/limbs:** witch queen, long nails, wild hair, mask form — sacred performance, consultant-gated
- **Clothing:** checkered cloth poleng, mask
- **Weapons:** magic cloth, nails
- **Symbols:** magic cloth, nails
- **Colours:** white/black poleng, red, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Must-not-change:** Keep exactly: witch queen, long nails, wild hair, mask form — sacred performance, consultant-gated; signature: magic cloth, nails; palette: white/black poleng, red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Gamelan Resonance (Rare Spell) `nusantara-gamelan-resonance`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore
- **Canonical appearance:** gong resonance waves over temple courtyard, no body; n/a
- **Body/head/limbs:** gong resonance waves over temple courtyard, no body
- **Clothing:** n/a
- **Weapons:** gong, metallophone
- **Symbols:** gong, metallophone
- **Colours:** bronze, gold, night blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Must-not-change:** Keep exactly: gong resonance waves over temple courtyard, no body; signature: gong, metallophone; palette: bronze, gold, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Nyai Roro Kidul (Java) (Epic Unit) `nusantara-nyai-roro-kidul`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore
- **Canonical appearance:** queen of southern sea, dignified woman, green garments in tradition; green kebaya-inspired garments consultant-checked
- **Body/head/limbs:** queen of southern sea, dignified woman, green garments in tradition
- **Clothing:** green kebaya-inspired garments consultant-checked
- **Weapons:** sea waves, crown variant
- **Symbols:** sea waves, crown variant
- **Colours:** sea green, gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Must-not-change:** Keep exactly: queen of southern sea, dignified woman, green garments in tradition; signature: sea waves, crown variant; palette: sea green, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Keris (Epic Artefact) `nusantara-keris`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore
- **Canonical appearance:** wavy-bladed dagger, pamor pattern, carved hilt — pusaka respect, not loot; n/a
- **Body/head/limbs:** wavy-bladed dagger, pamor pattern, carved hilt — pusaka respect, not loot
- **Clothing:** n/a
- **Weapons:** keris blade, sheath
- **Symbols:** keris blade, sheath
- **Colours:** steel pamor, wood, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Must-not-change:** Keep exactly: wavy-bladed dagger, pamor pattern, carved hilt — pusaka respect, not loot; signature: keris blade, sheath; palette: steel pamor, wood, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Semar (Java) (Legendary Unit) `nusantara-semar`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore
- **Canonical appearance:** punakawan guardian, round belly, wise clown-servant, dignified humour; checkered cloth, topknot variant
- **Body/head/limbs:** punakawan guardian, round belly, wise clown-servant, dignified humour
- **Clothing:** checkered cloth, topknot variant
- **Weapons:** wisdom, wayang kayon motif
- **Symbols:** wisdom, wayang kayon motif
- **Colours:** earth, black/white, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Must-not-change:** Keep exactly: punakawan guardian, round belly, wise clown-servant, dignified humour; signature: wisdom, wayang kayon motif; palette: earth, black/white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Garuda (Nusantara) (Legendary Unit) `nusantara-garuda`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore
- **Canonical appearance:** eagle-man, vast wings, muscular, national emblem association — use dignified; royal ornaments checked
- **Body/head/limbs:** eagle-man, vast wings, muscular, national emblem association — use dignified
- **Clothing:** royal ornaments checked
- **Weapons:** wings, talons, Vishnu mount aspect
- **Symbols:** wings, talons, Vishnu mount aspect
- **Colours:** gold, red, green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.
- **Must-not-change:** Keep exactly: eagle-man, vast wings, muscular, national emblem association — use dignified; signature: wings, talons, Vishnu mount aspect; palette: gold, red, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 42. Aboriginal Australian — Dreaming (Consultation-Gated) — Phase 4

- **Region:** Australia — specific nations per card · **Family:** Oceania
- **Hero power:** Country Cares: units on home ground heal — only with nation consultation
- **Arena:** Landscape of specific nation only, no generic outback for all
- **Voice profile:** Aboriginal languages only with speakers; Dreaming stories restricted — public stories only with permission
- **Cross-myth fusion:** Rainbow Serpent + Jörmungandr (Norse) only if Aboriginal consultants approve fusion
- **Respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Bunjil (Kulin nations) — PROVISIONAL | `aboriginal-australian-bunjil-provisional` |
| Common | Unit | Waa Crow (Kulin) — PROVISIONAL | `aboriginal-australian-waa-crow-provisional` |
| Rare | Unit | Baiame (Wiradjuri/Gamilaraay) — PROVISIONAL | `aboriginal-australian-baiame-provisional` |
| Rare | Spell | Rainbow Serpent — PROVISIONAL | `aboriginal-australian-rainbow-serpent-provisional` |
| Epic | Unit | Yowie — folklore, low priority | `aboriginal-australian-yowie-folklore-low-priority` |
| Epic | Artefact | Message Stick — PROVISIONAL | `aboriginal-australian-message-stick-provisional` |
| Legendary | Unit | Mimi Spirits (Arnhem Land) — PROVISIONAL | `aboriginal-australian-mimi-spirits-provisional` |
| Legendary | Unit | Wandjina — EXCLUDED pending Worrorra permission | `aboriginal-australian-wandjina-excluded-pending-worrorra-permission` |

### Research sheets (per character — verify before making)

#### Bunjil (Kulin nations) — PROVISIONAL (Common Unit) `aboriginal-australian-bunjil-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission
- **Canonical appearance:** wedge-tailed eagle creator in Kulin tradition — depiction with Kulin consultation only; none
- **Body/head/limbs:** wedge-tailed eagle creator in Kulin tradition — depiction with Kulin consultation only
- **Clothing:** none
- **Weapons:** eagle wings, creation
- **Symbols:** eagle wings, creation
- **Colours:** dark brown/black eagle, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Must-not-change:** Keep exactly: wedge-tailed eagle creator in Kulin tradition — depiction with Kulin consultation only; signature: eagle wings, creation; palette: dark brown/black eagle, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Waa Crow (Kulin) — PROVISIONAL (Common Unit) `aboriginal-australian-waa-crow-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission
- **Canonical appearance:** crow trickster/companion in Kulin tradition — consultation only; none
- **Body/head/limbs:** crow trickster/companion in Kulin tradition — consultation only
- **Clothing:** none
- **Weapons:** crow feathers
- **Symbols:** crow feathers
- **Colours:** black, iridescent
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Must-not-change:** Keep exactly: crow trickster/companion in Kulin tradition — consultation only; signature: crow feathers; palette: black, iridescent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Baiame (Wiradjuri/Gamilaraay) — PROVISIONAL (Rare Unit) `aboriginal-australian-baiame-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission
- **Canonical appearance:** creator sky father in Wiradjuri/Gamilaraay traditions — consultation only, possibly light form; garments consultant-set
- **Body/head/limbs:** creator sky father in Wiradjuri/Gamilaraay traditions — consultation only, possibly light form
- **Clothing:** garments consultant-set
- **Weapons:** creation light, sky
- **Symbols:** creation light, sky
- **Colours:** white, gold, sky blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Must-not-change:** Keep exactly: creator sky father in Wiradjuri/Gamilaraay traditions — consultation only, possibly light form; signature: creation light, sky; palette: white, gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rainbow Serpent — PROVISIONAL (Rare Spell) `aboriginal-australian-rainbow-serpent-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission
- **Canonical appearance:** rainbow serpent over waterholes — many nations, specific version only with permission; n/a
- **Body/head/limbs:** rainbow serpent over waterholes — many nations, specific version only with permission
- **Clothing:** n/a
- **Weapons:** rainbow, water
- **Symbols:** rainbow, water
- **Colours:** rainbow, water blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Must-not-change:** Keep exactly: rainbow serpent over waterholes — many nations, specific version only with permission; signature: rainbow, water; palette: rainbow, water blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Yowie — folklore, low priority (Epic Unit) `aboriginal-australian-yowie-folklore-low-priority`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission
- **Canonical appearance:** hairy wild man in settler/Aboriginal folklore mix — flagged, may replace; hair-covered body
- **Body/head/limbs:** hairy wild man in settler/Aboriginal folklore mix — flagged, may replace
- **Clothing:** hair-covered body
- **Weapons:** forest
- **Symbols:** forest
- **Colours:** dark brown
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Must-not-change:** Keep exactly: hairy wild man in settler/Aboriginal folklore mix — flagged, may replace; signature: forest; palette: dark brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Message Stick — PROVISIONAL (Epic Artefact) `aboriginal-australian-message-stick-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission
- **Canonical appearance:** carved message stick — diplomatic object, nation-specific markings only with permission; n/a
- **Body/head/limbs:** carved message stick — diplomatic object, nation-specific markings only with permission
- **Clothing:** n/a
- **Weapons:** carved stick if permitted
- **Symbols:** carved stick if permitted
- **Colours:** wood brown
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Must-not-change:** Keep exactly: carved message stick — diplomatic object, nation-specific markings only with permission; signature: carved stick if permitted; palette: wood brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mimi Spirits (Arnhem Land) — PROVISIONAL (Legendary Unit) `aboriginal-australian-mimi-spirits-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission
- **Canonical appearance:** thin rock spirits in Kunwinjku tradition — consultation only, rock art not copied; thin elongated body
- **Body/head/limbs:** thin rock spirits in Kunwinjku tradition — consultation only, rock art not copied
- **Clothing:** thin elongated body
- **Weapons:** rock shelter, wind
- **Symbols:** rock shelter, wind
- **Colours:** ochre red/yellow, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Must-not-change:** Keep exactly: thin rock spirits in Kunwinjku tradition — consultation only, rock art not copied; signature: rock shelter, wind; palette: ochre red/yellow, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Wandjina — EXCLUDED pending Worrorra permission (Legendary Unit) `aboriginal-australian-wandjina-excluded-pending-worrorra-permission`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Aboriginal nation sources first; AIATSIS; published public stories with permission
- **Canonical appearance:** rain/cloud spirits, halo headdress in Worrorra rock art — sacred images, do NOT depict without Worrorra permission; placeholder to be replaced if not granted; halo form only if permitted
- **Body/head/limbs:** rain/cloud spirits, halo headdress in Worrorra rock art — sacred images, do NOT depict without Worrorra permission; placeholder to be replaced if not granted
- **Clothing:** halo form only if permitted
- **Weapons:** rain, clouds
- **Symbols:** rain, clouds
- **Colours:** white, ochre, rain blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.
- **Must-not-change:** Keep exactly: rain/cloud spirits, halo headdress in Worrorra rock art — sacred images, do NOT depict without Worrorra permission; placeholder to be replaced if not granted; signature: rain, clouds; palette: white, ochre, rain blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 43. Māori — Atua & Tāne — Phase 2

- **Region:** Aotearoa New Zealand · **Family:** Polynesian (family)
- **Hero power:** Whakapapa: units gain strength from ancestors played before them
- **Arena:** Wharenui carvings (consultant-checked, not copied), kauri forest, waka
- **Voice profile:** Te reo Māori macrons exact, haka/waiata only Māori-led/consultant, no imitation
- **Cross-myth fusion:** Tāne Mahuta + Gaia (Greek) = Forest & Earth (consultation-gated)
- **Respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Waka Navigator | `maori-waka-navigator` |
| Common | Unit | Kererū Messenger | `maori-kereru-messenger` |
| Rare | Unit | Tūmatauenga | `maori-tumatauenga` |
| Rare | Spell | Separation of Rangi & Papa | `maori-separation-of-rangi-papa` |
| Epic | Unit | Maui's Fishhook — local form | `maori-maui-s-fishhook-local-form` |
| Epic | Artefact | Pounamu Mere | `maori-pounamu-mere` |
| Legendary | Unit | Papatūānuku | `maori-papatuanuku` |
| Legendary | Unit | Tāne Mahuta | `maori-tane-mahuta` |

### Research sheets (per character — verify before making)

#### Waka Navigator (Common Unit) `maori-waka-navigator`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance
- **Canonical appearance:** human navigator, dignified, no copied tā moko; korowai cloak variant consultant-checked
- **Body/head/limbs:** human navigator, dignified, no copied tā moko
- **Clothing:** korowai cloak variant consultant-checked
- **Weapons:** waka paddle, star compass
- **Symbols:** waka paddle, star compass
- **Colours:** flax tan, red/black/white checked
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Must-not-change:** Keep exactly: human navigator, dignified, no copied tā moko; signature: waka paddle, star compass; palette: flax tan, red/black/white checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kererū Messenger (Common Unit) `maori-kereru-messenger`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance
- **Canonical appearance:** NZ pigeon, iridescent green/purple, white belly; none
- **Body/head/limbs:** NZ pigeon, iridescent green/purple, white belly
- **Clothing:** none
- **Weapons:** forest fruit, flight
- **Symbols:** forest fruit, flight
- **Colours:** iridescent green, purple, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Must-not-change:** Keep exactly: NZ pigeon, iridescent green/purple, white belly; signature: forest fruit, flight; palette: iridescent green, purple, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tūmatauenga (Rare Unit) `maori-tumatauenga`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance
- **Canonical appearance:** atua of war/human activities, fierce dignity; garments consultant-checked
- **Body/head/limbs:** atua of war/human activities, fierce dignity
- **Clothing:** garments consultant-checked
- **Weapons:** taiaha, mere variant
- **Symbols:** taiaha, mere variant
- **Colours:** red, black, white checked
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Must-not-change:** Keep exactly: atua of war/human activities, fierce dignity; signature: taiaha, mere variant; palette: red, black, white checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Separation of Rangi & Papa (Rare Spell) `maori-separation-of-rangi-papa`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance
- **Canonical appearance:** sky father and earth mother separated, light entering, no bodies or consultant-approved forms; n/a
- **Body/head/limbs:** sky father and earth mother separated, light entering, no bodies or consultant-approved forms
- **Clothing:** n/a
- **Weapons:** light, forest growth
- **Symbols:** light, forest growth
- **Colours:** sky blue, earth green, light gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Must-not-change:** Keep exactly: sky father and earth mother separated, light entering, no bodies or consultant-approved forms; signature: light, forest growth; palette: sky blue, earth green, light gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Maui's Fishhook — local form (Epic Unit) `maori-maui-s-fishhook-local-form`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance
- **Canonical appearance:** ancestor hero with jawbone fishhook — Māui local telling, distinct from Polynesian hub card by epithet/art; garments consultant-checked
- **Body/head/limbs:** ancestor hero with jawbone fishhook — Māui local telling, distinct from Polynesian hub card by epithet/art
- **Clothing:** garments consultant-checked
- **Weapons:** hei matau fishhook
- **Symbols:** hei matau fishhook
- **Colours:** bone white, flax, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Must-not-change:** Keep exactly: ancestor hero with jawbone fishhook — Māui local telling, distinct from Polynesian hub card by epithet/art; signature: hei matau fishhook; palette: bone white, flax, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Pounamu Mere (Epic Artefact) `maori-pounamu-mere`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance
- **Canonical appearance:** greenstone mere club, polished pounamu — taonga respect; n/a
- **Body/head/limbs:** greenstone mere club, polished pounamu — taonga respect
- **Clothing:** n/a
- **Weapons:** mere
- **Symbols:** mere
- **Colours:** pounamu green, flax cord
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Must-not-change:** Keep exactly: greenstone mere club, polished pounamu — taonga respect; signature: mere; palette: pounamu green, flax cord. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Papatūānuku (Legendary Unit) `maori-papatuanuku`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance
- **Canonical appearance:** earth mother, dignified, possibly landscape form consultant-set; garments consultant-checked
- **Body/head/limbs:** earth mother, dignified, possibly landscape form consultant-set
- **Clothing:** garments consultant-checked
- **Weapons:** earth, forest, children atua motif
- **Symbols:** earth, forest, children atua motif
- **Colours:** earth green/brown, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Must-not-change:** Keep exactly: earth mother, dignified, possibly landscape form consultant-set; signature: earth, forest, children atua motif; palette: earth green/brown, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tāne Mahuta (Legendary Unit) `maori-tane-mahuta`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance
- **Canonical appearance:** atua of forest/birds, immense tree-man form variant consultant-set; forest garments consultant-checked
- **Body/head/limbs:** atua of forest/birds, immense tree-man form variant consultant-set
- **Clothing:** forest garments consultant-checked
- **Weapons:** kauri, birds, light baskets motif
- **Symbols:** kauri, birds, light baskets motif
- **Colours:** forest green, gold, brown
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.
- **Must-not-change:** Keep exactly: atua of forest/birds, immense tree-man form variant consultant-set; signature: kauri, birds, light baskets motif; palette: forest green, gold, brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 44. Hawaiian — Akua of Fire, Sea & Hula — Phase 2

- **Region:** Hawaiʻi · **Family:** Polynesian (family)
- **Hero power:** Pele's Lava: ground burns enemies, heals fire units
- **Arena:** Kīlauea caldera, ʻōhiʻa lehua forest, ocean cliffs
- **Voice profile:** ʻŌlelo Hawaiʻi ʻokina/kahakō exact, hula/oli only Native Hawaiian consultant-led
- **Cross-myth fusion:** Pele + Surtr (Norse) = Fire of Island & Ragnarök (consultation-gated)
- **Respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Hula Dancer Guardian | `hawaiian-hula-dancer-guardian` |
| Common | Unit | Nēnē Guardian | `hawaiian-nene-guardian` |
| Rare | Unit | Hiʻiaka | `hawaiian-hiiaka` |
| Rare | Spell | Lava Flow | `hawaiian-lava-flow` |
| Epic | Unit | Kāne | `hawaiian-kane` |
| Epic | Artefact | Lei Niho Palaoa | `hawaiian-lei-niho-palaoa` |
| Legendary | Unit | Lono | `hawaiian-lono` |
| Legendary | Unit | Pele | `hawaiian-pele` |

### Research sheets (per character — verify before making)

#### Hula Dancer Guardian (Common Unit) `hawaiian-hula-dancer-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship
- **Canonical appearance:** human dancer, dignified hula posture — consultant choreography reference; pāʻū skirt, lei consultant-checked
- **Body/head/limbs:** human dancer, dignified hula posture — consultant choreography reference
- **Clothing:** pāʻū skirt, lei consultant-checked
- **Weapons:** ipu gourd, lei
- **Symbols:** ipu gourd, lei
- **Colours:** lehua red, green, natural fibres
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Must-not-change:** Keep exactly: human dancer, dignified hula posture — consultant choreography reference; signature: ipu gourd, lei; palette: lehua red, green, natural fibres. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Nēnē Guardian (Common Unit) `hawaiian-nene-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship
- **Canonical appearance:** Hawaiian goose, striped neck, lava fields; none
- **Body/head/limbs:** Hawaiian goose, striped neck, lava fields
- **Clothing:** none
- **Weapons:** lava, ʻōhiʻa
- **Symbols:** lava, ʻōhiʻa
- **Colours:** grey-brown, black face, red lehua
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Must-not-change:** Keep exactly: Hawaiian goose, striped neck, lava fields; signature: lava, ʻōhiʻa; palette: grey-brown, black face, red lehua. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hiʻiaka (Rare Unit) `hawaiian-hiiaka`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship
- **Canonical appearance:** goddess, Pele's sister, hula/forest/healing aspect, youthful; garments consultant-checked, lei lehua
- **Body/head/limbs:** goddess, Pele's sister, hula/forest/healing aspect, youthful
- **Clothing:** garments consultant-checked, lei lehua
- **Weapons:** hula, healing herbs, forest
- **Symbols:** hula, healing herbs, forest
- **Colours:** lehua red, green, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Must-not-change:** Keep exactly: goddess, Pele's sister, hula/forest/healing aspect, youthful; signature: hula, healing herbs, forest; palette: lehua red, green, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lava Flow (Rare Spell) `hawaiian-lava-flow`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship
- **Canonical appearance:** lava river to sea, steam, new land, no body; n/a
- **Body/head/limbs:** lava river to sea, steam, new land, no body
- **Clothing:** n/a
- **Weapons:** lava, steam
- **Symbols:** lava, steam
- **Colours:** lava orange/black, steam white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Must-not-change:** Keep exactly: lava river to sea, steam, new land, no body; signature: lava, steam; palette: lava orange/black, steam white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kāne (Epic Unit) `hawaiian-kane`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship
- **Canonical appearance:** akua of creation/fresh water, dignified; garments consultant-checked
- **Body/head/limbs:** akua of creation/fresh water, dignified
- **Clothing:** garments consultant-checked
- **Weapons:** fresh water, sunlight, taro
- **Symbols:** fresh water, sunlight, taro
- **Colours:** gold, green, water blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Must-not-change:** Keep exactly: akua of creation/fresh water, dignified; signature: fresh water, sunlight, taro; palette: gold, green, water blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lei Niho Palaoa (Epic Artefact) `hawaiian-lei-niho-palaoa`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship
- **Canonical appearance:** whale-tooth pendant necklace, chiefly — taonga respect; n/a
- **Body/head/limbs:** whale-tooth pendant necklace, chiefly — taonga respect
- **Clothing:** n/a
- **Weapons:** pendant, braided cord
- **Symbols:** pendant, braided cord
- **Colours:** ivory, dark cord
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Must-not-change:** Keep exactly: whale-tooth pendant necklace, chiefly — taonga respect; signature: pendant, braided cord; palette: ivory, dark cord. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lono (Legendary Unit) `hawaiian-lono`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship
- **Canonical appearance:** akua of agriculture/rain/peace, Makahiki aspect; garments consultant-checked, white kapa variant
- **Body/head/limbs:** akua of agriculture/rain/peace, Makahiki aspect
- **Clothing:** garments consultant-checked, white kapa variant
- **Weapons:** rain, taro, Makahiki standard motif consultant-checked
- **Symbols:** rain, taro, Makahiki standard motif consultant-checked
- **Colours:** white, green, rain blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Must-not-change:** Keep exactly: akua of agriculture/rain/peace, Makahiki aspect; signature: rain, taro, Makahiki standard motif consultant-checked; palette: white, green, rain blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Pele (Legendary Unit) `hawaiian-pele`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship
- **Canonical appearance:** goddess of volcano/fire, woman form with lava hair variant, dignified fury; red garments consultant-checked, lei
- **Body/head/limbs:** goddess of volcano/fire, woman form with lava hair variant, dignified fury
- **Clothing:** red garments consultant-checked, lei
- **Weapons:** lava, fire, ʻōhiʻa lehua
- **Symbols:** lava, fire, ʻōhiʻa lehua
- **Colours:** lava red/black, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.
- **Must-not-change:** Keep exactly: goddess of volcano/fire, woman form with lava hair variant, dignified fury; signature: lava, fire, ʻōhiʻa lehua; palette: lava red/black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 45. Samoan & Tongan — Tagaloa & Nafanua — Phase 3

- **Region:** Samoa / Tonga · **Family:** Polynesian (family)
- **Hero power:** Va Relationships: units protect adjacent allies
- **Arena:** Fale, reef, volcanic island, tapa cloth
- **Voice profile:** Samoan/Tongan languages distinguished, siva/lakalaka consultant-led, tattoo peʻa/malu sacred — never copy
- **Cross-myth fusion:** Nafanua + Athena (Greek) = War Goddesses of Strategy
- **Respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Samoan Navigator | `samoan-tongan-samoan-navigator` |
| Common | Unit | Tongan Turtle Guardian | `samoan-tongan-tongan-turtle-guardian` |
| Rare | Unit | Mafuiʻe | `samoan-tongan-mafuie` |
| Rare | Spell | Tapa Blessing | `samoan-tongan-tapa-blessing` |
| Epic | Unit | Hikuleʻo | `samoan-tongan-hikuleo` |
| Epic | Artefact | ʻIe Toga Fine Mat | `samoan-tongan-ie-toga-fine-mat` |
| Legendary | Unit | Nafanua | `samoan-tongan-nafanua` |
| Legendary | Unit | Tagaloa | `samoan-tongan-tagaloa` |

### Research sheets (per character — verify before making)

#### Samoan Navigator (Common Unit) `samoan-tongan-samoan-navigator`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship
- **Canonical appearance:** human navigator, dignified, no copied peʻa; lavalava, woven mat variant consultant-checked
- **Body/head/limbs:** human navigator, dignified, no copied peʻa
- **Clothing:** lavalava, woven mat variant consultant-checked
- **Weapons:** paddle, star path
- **Symbols:** paddle, star path
- **Colours:** woven tan, red/black checked
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Must-not-change:** Keep exactly: human navigator, dignified, no copied peʻa; signature: paddle, star path; palette: woven tan, red/black checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tongan Turtle Guardian (Common Unit) `samoan-tongan-tongan-turtle-guardian`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship
- **Canonical appearance:** sea turtle, reef guardian; none
- **Body/head/limbs:** sea turtle, reef guardian
- **Clothing:** none
- **Weapons:** reef, ocean
- **Symbols:** reef, ocean
- **Colours:** turtle green/brown, reef blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Must-not-change:** Keep exactly: sea turtle, reef guardian; signature: reef, ocean; palette: turtle green/brown, reef blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mafuiʻe (Rare Unit) `samoan-tongan-mafuie`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship
- **Canonical appearance:** earthquake/fire god in Samoan/Tongan traditions, underworld aspect; garments consultant-checked
- **Body/head/limbs:** earthquake/fire god in Samoan/Tongan traditions, underworld aspect
- **Clothing:** garments consultant-checked
- **Weapons:** earthquake, fire
- **Symbols:** earthquake, fire
- **Colours:** earth brown, fire orange
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Must-not-change:** Keep exactly: earthquake/fire god in Samoan/Tongan traditions, underworld aspect; signature: earthquake, fire; palette: earth brown, fire orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tapa Blessing (Rare Spell) `samoan-tongan-tapa-blessing`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship
- **Canonical appearance:** siapo/tapa cloth patterns unfolding — patterns consultant-checked, no copied sacred designs; n/a
- **Body/head/limbs:** siapo/tapa cloth patterns unfolding — patterns consultant-checked, no copied sacred designs
- **Clothing:** n/a
- **Weapons:** tapa cloth
- **Symbols:** tapa cloth
- **Colours:** tapa tan, brown/black patterns checked
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Must-not-change:** Keep exactly: siapo/tapa cloth patterns unfolding — patterns consultant-checked, no copied sacred designs; signature: tapa cloth; palette: tapa tan, brown/black patterns checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hikuleʻo (Epic Unit) `samoan-tongan-hikuleo`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship
- **Canonical appearance:** Tongan underworld/sea god aspect in traditions — verify variant; garments consultant-checked
- **Body/head/limbs:** Tongan underworld/sea god aspect in traditions — verify variant
- **Clothing:** garments consultant-checked
- **Weapons:** sea, underworld gate
- **Symbols:** sea, underworld gate
- **Colours:** deep blue, black, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Must-not-change:** Keep exactly: Tongan underworld/sea god aspect in traditions — verify variant; signature: sea, underworld gate; palette: deep blue, black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### ʻIe Toga Fine Mat (Epic Artefact) `samoan-tongan-ie-toga-fine-mat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship
- **Canonical appearance:** Samoan fine mat, chiefly treasure — taonga respect; n/a
- **Body/head/limbs:** Samoan fine mat, chiefly treasure — taonga respect
- **Clothing:** n/a
- **Weapons:** woven mat
- **Symbols:** woven mat
- **Colours:** natural fibre, red feathers variant
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Must-not-change:** Keep exactly: Samoan fine mat, chiefly treasure — taonga respect; signature: woven mat; palette: natural fibre, red feathers variant. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Nafanua (Legendary Unit) `samoan-tongan-nafanua`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship
- **Canonical appearance:** Samoan war goddess, female warrior, village protector; garments consultant-checked
- **Body/head/limbs:** Samoan war goddess, female warrior, village protector
- **Clothing:** garments consultant-checked
- **Weapons:** war club, shield variant
- **Symbols:** war club, shield variant
- **Colours:** red, black, natural fibre
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Must-not-change:** Keep exactly: Samoan war goddess, female warrior, village protector; signature: war club, shield variant; palette: red, black, natural fibre. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tagaloa (Legendary Unit) `samoan-tongan-tagaloa`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship
- **Canonical appearance:** supreme creator in Samoan/Tongan traditions, sky aspect; garments consultant-checked
- **Body/head/limbs:** supreme creator in Samoan/Tongan traditions, sky aspect
- **Clothing:** garments consultant-checked
- **Weapons:** creation, sky, islands
- **Symbols:** creation, sky, islands
- **Colours:** sky blue, gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.
- **Must-not-change:** Keep exactly: supreme creator in Samoan/Tongan traditions, sky aspect; signature: creation, sky, islands; palette: sky blue, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 46. Papuan & Melanesian — Culture Heroes of Many Peoples — Phase 4

- **Region:** New Guinea / Solomon Islands / Vanuatu / Fiji · **Family:** Melanesia
- **Hero power:** Culture Hero Twins: wise twin buffs, foolish twin randomises
- **Arena:** Sepik river, highlands, reef islands — specific people per card
- **Voice profile:** Languages per people labelled; Tok Pisin/Bislama not as caricature; sacred masks/flutes restricted
- **Cross-myth fusion:** Qat + Maui (Polynesian) = Culture Heroes of Banks Islands & Voyaging
- **Respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Sepik River Guardian — people specified at production | `papuan-melanesian-sepik-river-guardian-people-specified-at-production` |
| Common | Unit | To-Kabinana (Tolai, New Britain) | `papuan-melanesian-to-kabinana` |
| Rare | Unit | To-Karvuvu (Tolai, New Britain) | `papuan-melanesian-to-karvuvu` |
| Rare | Spell | Release of the Sea | `papuan-melanesian-release-of-the-sea` |
| Epic | Unit | Qat (Banks Islands, Vanuatu) | `papuan-melanesian-qat` |
| Epic | Artefact | Kundu Drum — people specified | `papuan-melanesian-kundu-drum-people-specified` |
| Legendary | Unit | Kahausibware (Mono-Alu, Solomon Islands) | `papuan-melanesian-kahausibware` |
| Legendary | Unit | Fumiripits (Asmat) — PROVISIONAL | `papuan-melanesian-fumiripits-provisional` |

### Research sheets (per character — verify before making)

#### Sepik River Guardian — people specified at production (Common Unit) `papuan-melanesian-sepik-river-guardian-people-specified-at-production`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship
- **Canonical appearance:** river spirit form specific to named Sepik people, consultant-set; garments consultant-set
- **Body/head/limbs:** river spirit form specific to named Sepik people, consultant-set
- **Clothing:** garments consultant-set
- **Weapons:** river, crocodile motif if permitted
- **Symbols:** river, crocodile motif if permitted
- **Colours:** river brown/green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Must-not-change:** Keep exactly: river spirit form specific to named Sepik people, consultant-set; signature: river, crocodile motif if permitted; palette: river brown/green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### To-Kabinana (Tolai, New Britain) (Common Unit) `papuan-melanesian-to-kabinana`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship
- **Canonical appearance:** wise culture hero brother in Tolai tradition; garments Tolai-consultant-checked
- **Body/head/limbs:** wise culture hero brother in Tolai tradition
- **Clothing:** garments Tolai-consultant-checked
- **Weapons:** creation, land fishing motif
- **Symbols:** creation, land fishing motif
- **Colours:** earth, sea blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Must-not-change:** Keep exactly: wise culture hero brother in Tolai tradition; signature: creation, land fishing motif; palette: earth, sea blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### To-Karvuvu (Tolai, New Britain) (Rare Unit) `papuan-melanesian-to-karvuvu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship
- **Canonical appearance:** foolish brother counterpart, comic but dignified; garments Tolai-consultant-checked
- **Body/head/limbs:** foolish brother counterpart, comic but dignified
- **Clothing:** garments Tolai-consultant-checked
- **Weapons:** mistakes, volcano motif
- **Symbols:** mistakes, volcano motif
- **Colours:** earth, ash grey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Must-not-change:** Keep exactly: foolish brother counterpart, comic but dignified; signature: mistakes, volcano motif; palette: earth, ash grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Release of the Sea (Rare Spell) `papuan-melanesian-release-of-the-sea`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship
- **Canonical appearance:** sea bursting from waterhole, Baining tradition variant labelled, no body; n/a
- **Body/head/limbs:** sea bursting from waterhole, Baining tradition variant labelled, no body
- **Clothing:** n/a
- **Weapons:** sea, tapa cloth motif
- **Symbols:** sea, tapa cloth motif
- **Colours:** sea blue, tapa tan
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Must-not-change:** Keep exactly: sea bursting from waterhole, Baining tradition variant labelled, no body; signature: sea, tapa cloth motif; palette: sea blue, tapa tan. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Qat (Banks Islands, Vanuatu) (Epic Unit) `papuan-melanesian-qat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship
- **Canonical appearance:** culture hero, creator of people from dracaena wood in tradition, bringer of night; garments Banks-consultant-checked
- **Body/head/limbs:** culture hero, creator of people from dracaena wood in tradition, bringer of night
- **Clothing:** garments Banks-consultant-checked
- **Weapons:** dracaena wood, night
- **Symbols:** dracaena wood, night
- **Colours:** wood brown, night blue, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Must-not-change:** Keep exactly: culture hero, creator of people from dracaena wood in tradition, bringer of night; signature: dracaena wood, night; palette: wood brown, night blue, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kundu Drum — people specified (Epic Artefact) `papuan-melanesian-kundu-drum-people-specified`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship
- **Canonical appearance:** hourglass drum, specific people's design only with permission; n/a
- **Body/head/limbs:** hourglass drum, specific people's design only with permission
- **Clothing:** n/a
- **Weapons:** drum
- **Symbols:** drum
- **Colours:** wood, lizard skin variant
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Must-not-change:** Keep exactly: hourglass drum, specific people's design only with permission; signature: drum; palette: wood, lizard skin variant. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kahausibware (Mono-Alu, Solomon Islands) (Legendary Unit) `papuan-melanesian-kahausibware`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship
- **Canonical appearance:** creator goddess in Mono-Alu tradition — verify with consultants; garments consultant-checked
- **Body/head/limbs:** creator goddess in Mono-Alu tradition — verify with consultants
- **Clothing:** garments consultant-checked
- **Weapons:** creation, sea
- **Symbols:** creation, sea
- **Colours:** sea blue, gold, white
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Must-not-change:** Keep exactly: creator goddess in Mono-Alu tradition — verify with consultants; signature: creation, sea; palette: sea blue, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Fumiripits (Asmat) — PROVISIONAL (Legendary Unit) `papuan-melanesian-fumiripits-provisional`
- **Status:** consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded
- **Sources:** Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship
- **Canonical appearance:** culture hero carver in Asmat tradition — Asmat consultation required, mbis carvings sacred; garments Asmat-consultant-checked
- **Body/head/limbs:** culture hero carver in Asmat tradition — Asmat consultation required, mbis carvings sacred
- **Clothing:** garments Asmat-consultant-checked
- **Weapons:** carving, sago motif
- **Symbols:** carving, sago motif
- **Colours:** wood brown, sago green
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.
- **Must-not-change:** Keep exactly: culture hero carver in Asmat tradition — Asmat consultation required, mbis carvings sacred; signature: carving, sago motif; palette: wood brown, sago green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 47. Sumerian — First Cities & Inanna — Phase 2

- **Region:** Sumer (southern Iraq) · **Family:** Ancient Near East (family)
- **Hero power:** Me Decrees: steal a divine power — copy a keyword
- **Arena:** Eridu/Uruk ziggurat, marsh reeds, lapis and gold
- **Voice profile:** Sumerian epithets checked, lyre (Ur lyre form), hymn cadence
- **Cross-myth fusion:** Inanna + Ishtar as historical forms — one card only here, Akkadian set uses different aspect/name to avoid duplicate
- **Respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Uruk Spearman | `sumerian-uruk-spearman` |
| Common | Unit | Anzu Bird | `sumerian-anzu-bird` |
| Rare | Unit | Enki | `sumerian-enki` |
| Rare | Spell | Descent to Kur | `sumerian-descent-to-kur` |
| Epic | Unit | Ereshkigal | `sumerian-ereshkigal` |
| Epic | Artefact | Lyre of Ur | `sumerian-lyre-of-ur` |
| Legendary | Unit | Ninhursag | `sumerian-ninhursag` |
| Legendary | Unit | Inanna | `sumerian-inanna` |

### Research sheets (per character — verify before making)

#### Uruk Spearman (Common Unit) `sumerian-uruk-spearman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals
- **Canonical appearance:** human warrior, beard, helmet variant; kilt, cloak, armour variant
- **Body/head/limbs:** human warrior, beard, helmet variant
- **Clothing:** kilt, cloak, armour variant
- **Weapons:** spear, shield
- **Symbols:** spear, shield
- **Colours:** bronze, white, lapis
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Must-not-change:** Keep exactly: human warrior, beard, helmet variant; signature: spear, shield; palette: bronze, white, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Anzu Bird (Common Unit) `sumerian-anzu-bird`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals
- **Canonical appearance:** lion-headed eagle, vast wings, storm aspect; none
- **Body/head/limbs:** lion-headed eagle, vast wings, storm aspect
- **Clothing:** none
- **Weapons:** wings, Tablet of Destinies motif
- **Symbols:** wings, Tablet of Destinies motif
- **Colours:** gold, lion tawny, storm grey
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Must-not-change:** Keep exactly: lion-headed eagle, vast wings, storm aspect; signature: wings, Tablet of Destinies motif; palette: gold, lion tawny, storm grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Enki (Rare Unit) `sumerian-enki`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals
- **Canonical appearance:** god of fresh water/wisdom, bearded, streams with fish from shoulders in art; flounced robe, horned crown
- **Body/head/limbs:** god of fresh water/wisdom, bearded, streams with fish from shoulders in art
- **Clothing:** flounced robe, horned crown
- **Weapons:** water streams, goat-fish symbol
- **Symbols:** water streams, goat-fish symbol
- **Colours:** water blue, gold, lapis
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Must-not-change:** Keep exactly: god of fresh water/wisdom, bearded, streams with fish from shoulders in art; signature: water streams, goat-fish symbol; palette: water blue, gold, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Descent to Kur (Rare Spell) `sumerian-descent-to-kur`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals
- **Canonical appearance:** gates of underworld opening, lapis light, no body; n/a
- **Body/head/limbs:** gates of underworld opening, lapis light, no body
- **Clothing:** n/a
- **Weapons:** seven gates motif
- **Symbols:** seven gates motif
- **Colours:** dark earth, lapis
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Must-not-change:** Keep exactly: gates of underworld opening, lapis light, no body; signature: seven gates motif; palette: dark earth, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ereshkigal (Epic Unit) `sumerian-ereshkigal`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals
- **Canonical appearance:** queen of dead, regal, stern dignity; long robe, horned crown variant
- **Body/head/limbs:** queen of dead, regal, stern dignity
- **Clothing:** long robe, horned crown variant
- **Weapons:** underworld throne, sceptre
- **Symbols:** underworld throne, sceptre
- **Colours:** black, lapis, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Must-not-change:** Keep exactly: queen of dead, regal, stern dignity; signature: underworld throne, sceptre; palette: black, lapis, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lyre of Ur (Epic Artefact) `sumerian-lyre-of-ur`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals
- **Canonical appearance:** golden lyre with bull head, lapis beard inlay; n/a
- **Body/head/limbs:** golden lyre with bull head, lapis beard inlay
- **Clothing:** n/a
- **Weapons:** lyre, bull head
- **Symbols:** lyre, bull head
- **Colours:** gold, lapis, shell
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Must-not-change:** Keep exactly: golden lyre with bull head, lapis beard inlay; signature: lyre, bull head; palette: gold, lapis, shell. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ninhursag (Legendary Unit) `sumerian-ninhursag`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals
- **Canonical appearance:** mother goddess, mountain/earth aspect, omega symbol variant; flounced robe, horned crown
- **Body/head/limbs:** mother goddess, mountain/earth aspect, omega symbol variant
- **Clothing:** flounced robe, horned crown
- **Weapons:** mountain, birth motif dignified
- **Symbols:** mountain, birth motif dignified
- **Colours:** earth, gold, green
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Must-not-change:** Keep exactly: mother goddess, mountain/earth aspect, omega symbol variant; signature: mountain, birth motif dignified; palette: earth, gold, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Inanna (Legendary Unit) `sumerian-inanna`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals
- **Canonical appearance:** goddess of love/war, winged variant, weapons on back, lion companion; flounced dress, horned crown, jewellery
- **Body/head/limbs:** goddess of love/war, winged variant, weapons on back, lion companion
- **Clothing:** flounced dress, horned crown, jewellery
- **Weapons:** bow, quiver, eight-pointed star, lion
- **Symbols:** bow, quiver, eight-pointed star, lion
- **Colours:** lapis, gold, red
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.
- **Must-not-change:** Keep exactly: goddess of love/war, winged variant, weapons on back, lion companion; signature: bow, quiver, eight-pointed star, lion; palette: lapis, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 48. Akkadian / Babylonian — Marduk & Ishtar — Phase 2

- **Region:** Babylon / Akkad (Iraq) · **Family:** Ancient Near East (family)
- **Hero power:** Enuma Elish Order: chaos units weaken, ordered units strengthen
- **Arena:** Ishtar Gate blue bricks, Babylon processional way, Euphrates
- **Voice profile:** Akkadian epithets checked, lyre and drum, creation epic cadence
- **Cross-myth fusion:** Marduk + Zeus (Greek) = Chaos-Slayer Kings
- **Respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Babylonian Guard | `akkadian-babylonian-babylonian-guard` |
| Common | Unit | Mušḫuššu | `akkadian-babylonian-mushussu` |
| Rare | Unit | Shamash | `akkadian-babylonian-shamash` |
| Rare | Spell | Creation from Tiamat | `akkadian-babylonian-creation-from-tiamat` |
| Epic | Unit | Tiamat | `akkadian-babylonian-tiamat` |
| Epic | Artefact | Code Stele | `akkadian-babylonian-code-stele` |
| Legendary | Unit | Ishtar | `akkadian-babylonian-ishtar` |
| Legendary | Unit | Marduk | `akkadian-babylonian-marduk` |

### Research sheets (per character — verify before making)

#### Babylonian Guard (Common Unit) `akkadian-babylonian-babylonian-guard`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns
- **Canonical appearance:** human guard, beard, pointed helmet variant; patterned robe (checked), armour
- **Body/head/limbs:** human guard, beard, pointed helmet variant
- **Clothing:** patterned robe (checked), armour
- **Weapons:** spear, shield
- **Symbols:** spear, shield
- **Colours:** Ishtar Gate blue, gold, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Must-not-change:** Keep exactly: human guard, beard, pointed helmet variant; signature: spear, shield; palette: Ishtar Gate blue, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mušḫuššu (Common Unit) `akkadian-babylonian-mushussu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns
- **Canonical appearance:** dragon of Marduk, serpent head/neck, lion forelegs, eagle hind talons, scorpion tail; none
- **Body/head/limbs:** dragon of Marduk, serpent head/neck, lion forelegs, eagle hind talons, scorpion tail
- **Clothing:** none
- **Weapons:** dragon body, gate bricks
- **Symbols:** dragon body, gate bricks
- **Colours:** blue scales, gold, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Must-not-change:** Keep exactly: dragon of Marduk, serpent head/neck, lion forelegs, eagle hind talons, scorpion tail; signature: dragon body, gate bricks; palette: blue scales, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Shamash (Rare Unit) `akkadian-babylonian-shamash`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns
- **Canonical appearance:** sun/justice god, bearded, rays from shoulders in art; flounced robe, horned crown
- **Body/head/limbs:** sun/justice god, bearded, rays from shoulders in art
- **Clothing:** flounced robe, horned crown
- **Weapons:** saw-knife, sun disc, rays
- **Symbols:** saw-knife, sun disc, rays
- **Colours:** gold, white, lapis
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Must-not-change:** Keep exactly: sun/justice god, bearded, rays from shoulders in art; signature: saw-knife, sun disc, rays; palette: gold, white, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Creation from Tiamat (Rare Spell) `akkadian-babylonian-creation-from-tiamat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns
- **Canonical appearance:** chaos sea split into heaven/earth, stars set, no gore body; n/a
- **Body/head/limbs:** chaos sea split into heaven/earth, stars set, no gore body
- **Clothing:** n/a
- **Weapons:** sea, stars, wind
- **Symbols:** sea, stars, wind
- **Colours:** chaos blue, star gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Must-not-change:** Keep exactly: chaos sea split into heaven/earth, stars set, no gore body; signature: sea, stars, wind; palette: chaos blue, star gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Tiamat (Epic Unit) `akkadian-babylonian-tiamat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns
- **Canonical appearance:** primordial sea mother, dragon/serpent form variant — sources vary, sheet flags; none
- **Body/head/limbs:** primordial sea mother, dragon/serpent form variant — sources vary, sheet flags
- **Clothing:** none
- **Weapons:** sea, chaos monsters motif
- **Symbols:** sea, chaos monsters motif
- **Colours:** deep sea blue/green, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Must-not-change:** Keep exactly: primordial sea mother, dragon/serpent form variant — sources vary, sheet flags; signature: sea, chaos monsters motif; palette: deep sea blue/green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Code Stele (Epic Artefact) `akkadian-babylonian-code-stele`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns
- **Canonical appearance:** diorite stele with relief and cuneiform (real or omitted); n/a
- **Body/head/limbs:** diorite stele with relief and cuneiform (real or omitted)
- **Clothing:** n/a
- **Weapons:** stele, sun disc relief
- **Symbols:** stele, sun disc relief
- **Colours:** black diorite, gold light
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Must-not-change:** Keep exactly: diorite stele with relief and cuneiform (real or omitted); signature: stele, sun disc relief; palette: black diorite, gold light. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ishtar (Legendary Unit) `akkadian-babylonian-ishtar`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns
- **Canonical appearance:** Akkadian goddess of love/war, weapons, lion, star — distinct sheet from Sumerian Inanna; flounced dress, horned crown
- **Body/head/limbs:** Akkadian goddess of love/war, weapons, lion, star — distinct sheet from Sumerian Inanna
- **Clothing:** flounced dress, horned crown
- **Weapons:** bow, quiver, eight-pointed star
- **Symbols:** bow, quiver, eight-pointed star
- **Colours:** lapis, gold, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Must-not-change:** Keep exactly: Akkadian goddess of love/war, weapons, lion, star — distinct sheet from Sumerian Inanna; signature: bow, quiver, eight-pointed star; palette: lapis, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Marduk (Legendary Unit) `akkadian-babylonian-marduk`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns
- **Canonical appearance:** king of gods, bearded, four eyes/ears in hymn description variant flagged; royal robe, horned crown
- **Body/head/limbs:** king of gods, bearded, four eyes/ears in hymn description variant flagged
- **Clothing:** royal robe, horned crown
- **Weapons:** bow, net, winds, Mušḫuššu companion
- **Symbols:** bow, net, winds, Mušḫuššu companion
- **Colours:** gold, lapis, storm blue
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.
- **Must-not-change:** Keep exactly: king of gods, bearded, four eyes/ears in hymn description variant flagged; signature: bow, net, winds, Mušḫuššu companion; palette: gold, lapis, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 49. Assyrian — Ashur & Empire of Nineveh — Phase 3

- **Region:** Assyria (northern Iraq) · **Family:** Ancient Near East (family)
- **Hero power:** Siege Engine: structures/artifacts empower assault units
- **Arena:** Nineveh walls, lamassu gate, Tigris, relief panels
- **Voice profile:** Assyrian epithets checked, war drum and lyre, royal inscription formality
- **Cross-myth fusion:** Ashur + Mars (Roman) = War Gods of Empire
- **Respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Assyrian Archer | `assyrian-assyrian-archer` |
| Common | Unit | Lamassu | `assyrian-lamassu` |
| Rare | Unit | Ninurta | `assyrian-ninurta` |
| Rare | Spell | Siege of the Walls | `assyrian-siege-of-the-walls` |
| Epic | Unit | Pazuzu | `assyrian-pazuzu` |
| Epic | Artefact | Winged Disc of Ashur | `assyrian-winged-disc-of-ashur` |
| Legendary | Unit | Ishtar of Nineveh — aspect card | `assyrian-ishtar-of-nineveh-aspect-card` |
| Legendary | Unit | Ashur | `assyrian-ashur` |

### Research sheets (per character — verify before making)

#### Assyrian Archer (Common Unit) `assyrian-assyrian-archer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library
- **Canonical appearance:** human archer, beard, pointed helmet; scale armour, tunic
- **Body/head/limbs:** human archer, beard, pointed helmet
- **Clothing:** scale armour, tunic
- **Weapons:** composite bow, shield-bearer pair variant
- **Symbols:** composite bow, shield-bearer pair variant
- **Colours:** iron, red, bronze
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Must-not-change:** Keep exactly: human archer, beard, pointed helmet; signature: composite bow, shield-bearer pair variant; palette: iron, red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Lamassu (Common Unit) `assyrian-lamassu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library
- **Canonical appearance:** human head, bull/lion body, eagle wings, five legs in gate sculpture variant; horned crown, curled beard
- **Body/head/limbs:** human head, bull/lion body, eagle wings, five legs in gate sculpture variant
- **Clothing:** horned crown, curled beard
- **Weapons:** wings, gate guardian stance
- **Symbols:** wings, gate guardian stance
- **Colours:** stone, lapis, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Must-not-change:** Keep exactly: human head, bull/lion body, eagle wings, five legs in gate sculpture variant; signature: wings, gate guardian stance; palette: stone, lapis, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ninurta (Rare Unit) `assyrian-ninurta`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library
- **Canonical appearance:** warrior/agriculture god, bearded, lion-dragon slayer aspect; armour/robe, horned crown
- **Body/head/limbs:** warrior/agriculture god, bearded, lion-dragon slayer aspect
- **Clothing:** armour/robe, horned crown
- **Weapons:** bow, mace, lion motif
- **Symbols:** bow, mace, lion motif
- **Colours:** iron, gold, lapis
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Must-not-change:** Keep exactly: warrior/agriculture god, bearded, lion-dragon slayer aspect; signature: bow, mace, lion motif; palette: iron, gold, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Siege of the Walls (Rare Spell) `assyrian-siege-of-the-walls`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library
- **Canonical appearance:** siege ramp and engines against city wall, no gore, no body; n/a
- **Body/head/limbs:** siege ramp and engines against city wall, no gore, no body
- **Clothing:** n/a
- **Weapons:** siege engine, walls
- **Symbols:** siege engine, walls
- **Colours:** stone, bronze, dust
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Must-not-change:** Keep exactly: siege ramp and engines against city wall, no gore, no body; signature: siege engine, walls; palette: stone, bronze, dust. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Pazuzu (Epic Unit) `assyrian-pazuzu`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library
- **Canonical appearance:** demon of wind, lion/dog head, wings, scorpion tail in amulets — protective aspect noted; none
- **Body/head/limbs:** demon of wind, lion/dog head, wings, scorpion tail in amulets — protective aspect noted
- **Clothing:** none
- **Weapons:** wings, amulet form
- **Symbols:** wings, amulet form
- **Colours:** bronze, black, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Must-not-change:** Keep exactly: demon of wind, lion/dog head, wings, scorpion tail in amulets — protective aspect noted; signature: wings, amulet form; palette: bronze, black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Winged Disc of Ashur (Epic Artefact) `assyrian-winged-disc-of-ashur`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library
- **Canonical appearance:** winged sun disc with archer figure variant; n/a
- **Body/head/limbs:** winged sun disc with archer figure variant
- **Clothing:** n/a
- **Weapons:** winged disc
- **Symbols:** winged disc
- **Colours:** gold, lapis, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Must-not-change:** Keep exactly: winged sun disc with archer figure variant; signature: winged disc; palette: gold, lapis, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ishtar of Nineveh — aspect card (Legendary Unit) `assyrian-ishtar-of-nineveh-aspect-card`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library
- **Canonical appearance:** local aspect of Ishtar at Nineveh — cross-ref Akkadian Ishtar, not duplicate summon in same deck rules; flounced dress, weapons
- **Body/head/limbs:** local aspect of Ishtar at Nineveh — cross-ref Akkadian Ishtar, not duplicate summon in same deck rules
- **Clothing:** flounced dress, weapons
- **Weapons:** bow, star, lion
- **Symbols:** bow, star, lion
- **Colours:** lapis, gold, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Must-not-change:** Keep exactly: local aspect of Ishtar at Nineveh — cross-ref Akkadian Ishtar, not duplicate summon in same deck rules; signature: bow, star, lion; palette: lapis, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ashur (Legendary Unit) `assyrian-ashur`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library
- **Canonical appearance:** national god, bearded archer in winged disc variant; royal robe, horned crown
- **Body/head/limbs:** national god, bearded archer in winged disc variant
- **Clothing:** royal robe, horned crown
- **Weapons:** bow, winged disc, sceptre
- **Symbols:** bow, winged disc, sceptre
- **Colours:** gold, lapis, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.
- **Must-not-change:** Keep exactly: national god, bearded archer in winged disc variant; signature: bow, winged disc, sceptre; palette: gold, lapis, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 50. Hurrian — Kumarbi Cycle — Phase 4

- **Region:** Mitanni / northern Syria-Iraq · **Family:** Ancient Near East (family)
- **Hero power:** Kingship in Heaven: throne changes — strongest unit swaps allegiance briefly
- **Arena:** Yazilikaya procession, mountain Kumme, storm clouds
- **Voice profile:** Hurrian names checked (fragmentary), lyre, succession-song cadence
- **Cross-myth fusion:** Kumarbi + Kronos (Greek) = Deposed Sky Fathers (historical parallel noted)
- **Respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Mitanni Charioteer | `hurrian-mitanni-charioteer` |
| Common | Unit | Ullikummi | `hurrian-ullikummi` |
| Rare | Unit | Shaushka | `hurrian-shaushka` |
| Rare | Spell | Song of Emergence | `hurrian-song-of-emergence` |
| Epic | Unit | Upelluri | `hurrian-upelluri` |
| Epic | Artefact | Copper Cutting Tool | `hurrian-copper-cutting-tool` |
| Legendary | Unit | Hebat | `hurrian-hebat` |
| Legendary | Unit | Teshub | `hurrian-teshub` |

### Research sheets (per character — verify before making)

#### Mitanni Charioteer (Common Unit) `hurrian-mitanni-charioteer`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records
- **Canonical appearance:** human maryannu warrior in chariot; tunic, armour, cap variant
- **Body/head/limbs:** human maryannu warrior in chariot
- **Clothing:** tunic, armour, cap variant
- **Weapons:** bow, spear, chariot
- **Symbols:** bow, spear, chariot
- **Colours:** bronze, red, leather
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Must-not-change:** Keep exactly: human maryannu warrior in chariot; signature: bow, spear, chariot; palette: bronze, red, leather. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Ullikummi (Common Unit) `hurrian-ullikummi`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records
- **Canonical appearance:** stone giant growing from sea on Upelluri's shoulder, immense; none stone body
- **Body/head/limbs:** stone giant growing from sea on Upelluri's shoulder, immense
- **Clothing:** none stone body
- **Weapons:** stone body, sea, sky reach
- **Symbols:** stone body, sea, sky reach
- **Colours:** basalt grey, sea blue
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Must-not-change:** Keep exactly: stone giant growing from sea on Upelluri's shoulder, immense; signature: stone body, sea, sky reach; palette: basalt grey, sea blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Shaushka (Rare Unit) `hurrian-shaushka`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records
- **Canonical appearance:** goddess of love/war, winged variant, sister of Teshub; flounced dress, horned crown, wings variant
- **Body/head/limbs:** goddess of love/war, winged variant, sister of Teshub
- **Clothing:** flounced dress, horned crown, wings variant
- **Weapons:** weapons, lion variant
- **Symbols:** weapons, lion variant
- **Colours:** lapis, gold, red
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Must-not-change:** Keep exactly: goddess of love/war, winged variant, sister of Teshub; signature: weapons, lion variant; palette: lapis, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Song of Emergence (Rare Spell) `hurrian-song-of-emergence`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records
- **Canonical appearance:** kingship passing Alalu-Anu-Kumarbi, heavens shifting, no body — violent origin told non-graphically; n/a
- **Body/head/limbs:** kingship passing Alalu-Anu-Kumarbi, heavens shifting, no body — violent origin told non-graphically
- **Clothing:** n/a
- **Weapons:** throne, heavens
- **Symbols:** throne, heavens
- **Colours:** sky blue, gold, storm
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Must-not-change:** Keep exactly: kingship passing Alalu-Anu-Kumarbi, heavens shifting, no body — violent origin told non-graphically; signature: throne, heavens; palette: sky blue, gold, storm. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Upelluri (Epic Unit) `hurrian-upelluri`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records
- **Canonical appearance:** giant supporting heaven/earth on shoulder, Atlas-like; minimal garments
- **Body/head/limbs:** giant supporting heaven/earth on shoulder, Atlas-like
- **Clothing:** minimal garments
- **Weapons:** world on shoulder
- **Symbols:** world on shoulder
- **Colours:** stone, earth, sky
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Must-not-change:** Keep exactly: giant supporting heaven/earth on shoulder, Atlas-like; signature: world on shoulder; palette: stone, earth, sky. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Copper Cutting Tool (Epic Artefact) `hurrian-copper-cutting-tool`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records
- **Canonical appearance:** ancient copper tool that cut heaven from earth in Ullikummi song; n/a
- **Body/head/limbs:** ancient copper tool that cut heaven from earth in Ullikummi song
- **Clothing:** n/a
- **Weapons:** copper blade
- **Symbols:** copper blade
- **Colours:** copper, bronze
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Must-not-change:** Keep exactly: ancient copper tool that cut heaven from earth in Ullikummi song; signature: copper blade; palette: copper, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Hebat (Legendary Unit) `hurrian-hebat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records
- **Canonical appearance:** queen of heaven, Teshub's consort, lion mount in reliefs; long robe, horned crown, jewellery
- **Body/head/limbs:** queen of heaven, Teshub's consort, lion mount in reliefs
- **Clothing:** long robe, horned crown, jewellery
- **Weapons:** lion, sceptre
- **Symbols:** lion, sceptre
- **Colours:** gold, white, red
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Must-not-change:** Keep exactly: queen of heaven, Teshub's consort, lion mount in reliefs; signature: lion, sceptre; palette: gold, white, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Teshub (Legendary Unit) `hurrian-teshub`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records
- **Canonical appearance:** storm king, bearded, bull chariot, mountain gods under feet in reliefs; short tunic, cloak, pointed cap variant
- **Body/head/limbs:** storm king, bearded, bull chariot, mountain gods under feet in reliefs
- **Clothing:** short tunic, cloak, pointed cap variant
- **Weapons:** triple lightning, mace, bulls Sheri/Hurri
- **Symbols:** triple lightning, mace, bulls Sheri/Hurri
- **Colours:** storm blue, bronze, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.
- **Must-not-change:** Keep exactly: storm king, bearded, bull chariot, mountain gods under feet in reliefs; signature: triple lightning, mace, bulls Sheri/Hurri; palette: storm blue, bronze, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

## 51. Ugaritic — Baal Cycle of Ras Shamra — Phase 3

- **Region:** Ugarit (Syrian coast) · **Family:** Ancient Near East (family)
- **Hero power:** Baal's Rain: after drought turn, rain surge empowers all
- **Arena:** Mount Zaphon palace, cedar, Mediterranean storm
- **Voice profile:** Ugaritic epithets checked, lyre, Baal Cycle poetic parallelism
- **Cross-myth fusion:** Baal + Thor (Norse) = Storm Riders; Anat + Athena (Greek) = War Goddesses
- **Respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets

| Rarity | Type | Card | Slug |
|---|---|---|---|
| Common | Unit | Ugaritic Spearman | `ugaritic-ugaritic-spearman` |
| Common | Unit | Yam | `ugaritic-yam` |
| Rare | Unit | Kothar-wa-Khasis | `ugaritic-kothar-wa-khasis` |
| Rare | Spell | Rain of Baal | `ugaritic-rain-of-baal` |
| Epic | Unit | Mot | `ugaritic-mot` |
| Epic | Artefact | Driver & Chaser Clubs | `ugaritic-driver-chaser-clubs` |
| Legendary | Unit | Anat | `ugaritic-anat` |
| Legendary | Unit | Baal Hadad | `ugaritic-baal-hadad` |

### Research sheets (per character — verify before making)

#### Ugaritic Spearman (Common Unit) `ugaritic-ugaritic-spearman`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets
- **Canonical appearance:** human warrior, beard, helmet variant; tunic, armour, cloak
- **Body/head/limbs:** human warrior, beard, helmet variant
- **Clothing:** tunic, armour, cloak
- **Weapons:** spear, shield
- **Symbols:** spear, shield
- **Colours:** bronze, sea blue, white
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Must-not-change:** Keep exactly: human warrior, beard, helmet variant; signature: spear, shield; palette: bronze, sea blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Yam (Common Unit) `ugaritic-yam`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets
- **Canonical appearance:** sea god/prince, serpentine sea form variant, Judge Nahar aspect; none / royal garments variant
- **Body/head/limbs:** sea god/prince, serpentine sea form variant, Judge Nahar aspect
- **Clothing:** none / royal garments variant
- **Weapons:** sea, river, throne claim
- **Symbols:** sea, river, throne claim
- **Colours:** sea blue/green, foam, gold
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Must-not-change:** Keep exactly: sea god/prince, serpentine sea form variant, Judge Nahar aspect; signature: sea, river, throne claim; palette: sea blue/green, foam, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Kothar-wa-Khasis (Rare Unit) `ugaritic-kothar-wa-khasis`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets
- **Canonical appearance:** craftsman god, smith, wise hands; smith garments, cap variant
- **Body/head/limbs:** craftsman god, smith, wise hands
- **Clothing:** smith garments, cap variant
- **Weapons:** hammer, Driver/Chaser clubs he forged
- **Symbols:** hammer, Driver/Chaser clubs he forged
- **Colours:** bronze, forge orange
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Must-not-change:** Keep exactly: craftsman god, smith, wise hands; signature: hammer, Driver/Chaser clubs he forged; palette: bronze, forge orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Rain of Baal (Rare Spell) `ugaritic-rain-of-baal`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets
- **Canonical appearance:** rain from Zaphon palace window, fields greening, no body; n/a
- **Body/head/limbs:** rain from Zaphon palace window, fields greening, no body
- **Clothing:** n/a
- **Weapons:** rain, cedar palace
- **Symbols:** rain, cedar palace
- **Colours:** rain blue, cedar green, gold
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Must-not-change:** Keep exactly: rain from Zaphon palace window, fields greening, no body; signature: rain, cedar palace; palette: rain blue, cedar green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Mot (Epic Unit) `ugaritic-mot`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets
- **Canonical appearance:** death god, vast throat/mouth aspect, drought — dignified, not horror gore; dark garments
- **Body/head/limbs:** death god, vast throat/mouth aspect, drought — dignified, not horror gore
- **Clothing:** dark garments
- **Weapons:** throat, drought, underworld
- **Symbols:** throat, drought, underworld
- **Colours:** dry earth, black, bone
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Must-not-change:** Keep exactly: death god, vast throat/mouth aspect, drought — dignified, not horror gore; signature: throat, drought, underworld; palette: dry earth, black, bone. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Driver & Chaser Clubs (Epic Artefact) `ugaritic-driver-chaser-clubs`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets
- **Canonical appearance:** pair of magic clubs forged by Kothar, eagle-leaping in tale; n/a
- **Body/head/limbs:** pair of magic clubs forged by Kothar, eagle-leaping in tale
- **Clothing:** n/a
- **Weapons:** two clubs
- **Symbols:** two clubs
- **Colours:** bronze, gold, cedar
- **Variants:** Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.
- **Sacred/respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Must-not-change:** Keep exactly: pair of magic clubs forged by Kothar, eagle-leaping in tale; signature: two clubs; palette: bronze, gold, cedar. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Anat (Legendary Unit) `ugaritic-anat`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets
- **Canonical appearance:** warrior goddess, youthful, fierce, Baal's sister/ally; garments, weapons, jewellery variant
- **Body/head/limbs:** warrior goddess, youthful, fierce, Baal's sister/ally
- **Clothing:** garments, weapons, jewellery variant
- **Weapons:** bow, spear, shield
- **Symbols:** bow, spear, shield
- **Colours:** red, gold, bronze
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Must-not-change:** Keep exactly: warrior goddess, youthful, fierce, Baal's sister/ally; signature: bow, spear, shield; palette: red, gold, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

#### Baal Hadad (Legendary Unit) `ugaritic-baal-hadad`
- **Status:** sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)
- **Sources:** Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets
- **Canonical appearance:** storm god, bearded, rider of clouds, palace on Zaphon; short tunic, cloak, horned helmet variant
- **Body/head/limbs:** storm god, bearded, rider of clouds, palace on Zaphon
- **Clothing:** short tunic, cloak, horned helmet variant
- **Weapons:** lightning spear, club, bull horns motif
- **Symbols:** lightning spear, club, bull horns motif
- **Colours:** storm blue, gold, cedar
- **Variants:** Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.
- **Sacred/respectful limits:** Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.
- **Must-not-change:** Keep exactly: storm god, bearded, rider of clouds, palace on Zaphon; signature: lightning spear, club, bull horns motif; palette: storm blue, gold, cedar. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).
- **QA gate:** Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified.

