# Aether Duel — Aboriginal Australian expansion (8 cards)

Module: `game/src/myth-aboriginal-australian.js` (plain script, browser
`window.AD.MYTH_ABORIGINAL_AUSTRALIAN` + Node `module.exports`, same
contract as the other `myth-*.js` modules). Exports: `CARDS`, `FACTIONS`
(hero power), `VOICES`, `ARENAS`/`ARENA_LIST`, `FUSIONS`, `ART_SPECS`,
`MODEL_SPECS`, `buildModel(slug, THREE)`, `registerModels`, balance
helpers, `validate()` (returns `[]`, verified in Node; all 8 procedural
3D models also built + idled against `game/vendor/three.min.js`).

## Cultural limits — read first (binding)

There is no single "Aboriginal mythology": Aboriginal Australia comprises
hundreds of nations/language groups, each with its own law, stories and
custodians. Much knowledge is restricted (by initiation, gender, family
or place) and is not for outsiders; only the public layer that custodians
and public institutions have widely published is used here.

- **Used:** figures/technology described in widely published public
  material (museums, Parks Australia, AIATSIS guidance, popular
  retellings), each card carrying an `attribution` to its specific
  peoples/region. Creators/guardians are depicted with dignity, never as
  evil monsters or caricatures.
- **Deliberately excluded:** restricted/secret Dreaming content;
  ceremonies and initiation; sacred objects (e.g. tjurunga); Wandjina
  (Kimberley ancestral beings whose images are culturally restricted);
  Seven Sisters songline detail; **Baiame** (creator/sky father of
  several south-eastern nations, but some published accounts record the
  name as historically not to be mentioned publicly, and the figure is
  bound to initiation — excluded rather than risk misuse); named sacred
  sites/pools; rock-art reproduction; clan designs, rarrk cross-hatching
  and dot-painting imitation; Uluru imagery; imitated language, accent,
  song or ceremonial instrument (incl. yidaki) in voice/audio.
- **Spell/artefact choices follow the same rule:** the spell is natural
  seasonal rain (explicitly *not* a rainmaking rite); the artefact is a
  plain generic woomera (everyday spear-thrower technology, no copied
  decoration from any specific nation).
- **This is a design draft, not cultural authorisation.** Indigenous
  Cultural & Intellectual Property (ICIP) is not covered by ordinary
  copyright; AIATSIS guidance puts Indigenous rights, cultural clearance
  and consultation with the relevant communities at the centre of any
  publication deriving from their cultures. **Consultation with the
  relevant Traditional Owner groups and ICIP clearance are required
  before any public/commercial release** (`CONSULTATION_REQUIRED_BEFORE_RELEASE
  = true` in the module). If custodians decline any figure, that card is
  cut or replaced — balance never overrides consent.

## Roster (8 = Common 2, Rare 2, Epic 2, Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

Rarity is deck frequency, not lore rank or cultural importance.

| Card | Rarity/Type | Cost | ATK/HP | Effect (ID) | Attribution (public) |
|---|---|---|---|---|---|
| Mimih | Common Unit | 2 | 2/3 | Pindah jalur sekali (`moveOnce`) | Bininj/Kuninjku, western Arnhem Land |
| Tiddalik | Common Unit | 2 | 1/4 | Saat mati: sembuhkan kristal 2 (`tiddalikRelease`) | Gunaikurnai, Gippsland VIC |
| Bunyip | Rare Unit | 4 | 4/5 | Tarik musuh ke jalurnya (`pull`) | SE Australia; name Wemba-Wemba/Wergaia |
| Hujan Musiman | Rare Spell | 3 | – | Sembuhkan kristal 3, unit segaris +1 HP (`spellSeasonalRain`) | Natural seasonal rain |
| Waa | Epic Unit | 5 | 5/4 | Terbang + bara api 1 (`waaFire`) | Kulin nations, VIC |
| Woomera | Epic Artefact | 4 | – | Unitmu +1 ATK (`artWoomera`) | Many nations; generic form |
| Bunjil | Legendary Unit | 8 | 6/7 | Unit segaris +1 ATK, tarik 1 (`bunjilWings`) | Kulin nations, VIC |
| Rainbow Serpent | Legendary Unit | 8 | 5/8 | Sembuhkan kristal 3, kunci segaris (`rainbowSerpent`) | Many nations, many names |

New `fx` keys needing engine work, with nearest existing fallback until
then: `tiddalikRelease` → `deathDraw` shape (on-death trigger, heal
instead of draw); `spellSeasonalRain` → `freyaBless`; `waaFire` →
`flying` (+1 burn); `artWoomera` → `artTrisula`; `bunjilWings` →
`laneAura` + draw; `rainbowSerpent` → `root2` + heal.

## Canonical forms (research → design)

- **Mimih** (also written Mimi): extremely thin, elongated spirit beings
  of the Arnhem Land stone country who live in rock crevices — so thin a
  high wind could break them — generally mischievous/harmless in public
  museum accounts, credited with teaching painting, hunting and cooking.
  Design: very tall slender figure slipping from a plain sandstone crack,
  plain spear, feature-light dignified face; **no rarrk, no copied clan
  design, no rock art on the stone**.
- **Tiddalik**: giant frog of widely published (incl. children's-book)
  retellings, usually attributed to the Gunaikurnai of Gippsland, who
  drank all the fresh water until the other animals made him laugh and
  the water rushed back to rivers/lakes. Design: huge round frog,
  swollen water belly, throat sac, thin stream escaping, cracked
  billabong — comic warmth, not mockery. Note: printed versions vary and
  many were retold by non-Aboriginal authors; community tellings differ.
- **Bunyip**: water being of billabongs/swamps/lagoons, chiefly
  south-eastern Australia; the word entered English from Wemba-Wemba/
  Wergaia. **Descriptions vary enormously by nation and account**
  (seal/dog-like, long-necked, emu-headed, shaggy, booming cry) and the
  familiar "bunyip" is partly a colonial-era composite. Design is
  labelled a composite: dark shaggy seal-like body half-submerged, round
  head, small tusks, flippers, reeds — guardian of dark water, **no
  child-eating horror framing, no demon eyes**.
- **Waa**: ancestral crow and protector of the Kulin nations, counterpart
  of Bunjil in the moiety system that shapes kinship responsibilities;
  Museums Victoria's public exhibition material also recounts Waa
  providing the gift of fire. Design: large blue-black crow in flight,
  small contained ember glow below (fire as gift, not weapon).
- **Bunjil**: ancestral wedge-tailed eagle and creator of the Kulin
  nations — created much of south-eastern Australia, its features and
  animals, and people; Bunjilaka Aboriginal Cultural Centre (Melbourne
  Museum) is named for him. Design: majestic wedge-tailed eagle with the
  species' diagnostic wedge tail, feathered legs, golden nape, soaring
  over generic river country; no human form, crown or armour, no copy of
  the Bunjilaka sculpture or any rock painting.
- **Rainbow Serpent**: generic English name (coined in anthropology) for
  a creator/guardian being known by many names in many languages across
  many nations, associated with waterholes, rain and life, protective
  and law-upholding rather than evil; Parks Australia's public Kakadu
  material describes her creating waterholes and rock passages. Design
  uses **only the generic English name and a generic form**: immense
  serpent coiled calmly in a deep waterhole, iridescent teal/green/gold
  sheen, restrained ochre banding, faint rainbow in spray — no
  clan-specific name/design, no named sacred pool, no monster framing.
- **Woomera**: spear-thrower lever (flat wooden blade, peg/hook at the
  far end engaging the spear butt, resin grip) that extends the arm for
  speed/force/accuracy; forms and names differ across nations. Design:
  plain undecorated generic example with a plain spear, museum-object
  presentation, no hands, no incised design.
- **Hujan Musiman**: first seasonal rain over cracked earth filling a
  billabong. A natural weather event only — no rite, objects or people.

## Balance

Formula (blueprint): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10. Recomputed by
`validate()`/Node, not copied:

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Mimih | 5.2 | 4.8 | 1.083 |
| Tiddalik | 4.8 | 4.8 | 1.000 |
| Bunyip | 9.2 | 9.0 | 1.022 |
| Hujan Musiman | 6.6 | 6.9 | 0.957 |
| Waa | 10.2 | 11.1 | 0.937 |
| Woomera | 8.5 | 9.0 | 0.944 |
| Bunjil | 16.0 | 17.4 | 0.920 |
| Rainbow Serpent | 16.0 | 17.4 | 0.920 |

All 8 in band; min 0.920, max 1.083, mean 0.973. Commons efficient but
fragile, legendaries pay for game-swinging effects — same shape as the
base catalogue (mean 0.955). Faction identity: water, healing and
protection (heal/root/pull/move) rather than direct damage, matching the
guardian/creator framing.

## Hero power, arena, voice, fusion

- **Hero power** — *Jaga Air Hidup* (2 energy, once/turn): heal weakest
  crystal 2 and weakest friendly unit +1 HP; no unit → heal crystal 3.
  Comparable to the Egyptian/Japanese hero powers; no ritual framing.
- **Arena** — *Billabong Batu Pasir* (unlock: beat this faction): dusk
  billabong, plain sandstone escarpment slabs, river red gums, reeds,
  faint rainbow in mist. Palette fields match `arenas.js` exactly;
  pillars plain sandstone on the rim following the lanes. No rock art,
  no named site, no dot motifs, no Uluru silhouette.
- **Voice** — nature-sound timbres only in `audio.js` `{f,t}` shape:
  Bunjil distant eagle cry, Rainbow Serpent deep water resonance, Waa
  soft crow caw, Bunyip low billabong boom, Tiddalik frog croak, Mimih
  wind through rock crack. No imitated language/accent/song/instrument.
- **Fusion recipes** (into existing pool, +1 energy): Griffin Badai =
  Waa + Pegasus; Leviathan Es = Bunyip + Hippocampus.

## 2D + 3D spec

2D: `ART_SPECS` per card (pose, palette, background, must / must-not) in
the module — flat 2D painted panel, one clear subject, correct anatomy,
one light source, restrained glow, text typeset by UI, `artFocus` crop
focal per card. Cultural must-nots are part of each spec.
3D: `buildModel(slug, THREE)` procedural living models matching the art
spec (ellipsoid bodies, tapered limbs, tube coils, layered feather
wings, water discs with ripple rings; idle breathing/sway/particles;
emergence scale by rarity: Common 0.85 simple → Legendary 1.6
cinematic). Verified: all 8 build and idle under the vendored Three.js
(10–58 meshes each). Spells/artefact manifest as 3D effect/object
(rain cloud + falling drops over a filling billabong; floating woomera
+ spear on a stone pedestal).

## Sources (public material consulted)

- AIATSIS, *Guidelines for the ethical publishing of Aboriginal and
  Torres Strait Islander authors and research* (ICIP, cultural
  clearances): https://aiatsis.gov.au/sites/default/files/2020-09/ethical-publishing-guidelines.pdf
- AIATSIS, *Guide to applying the Code of Ethics* (ICIP incl. secret/
  sacred material): https://aiatsis.gov.au/sites/default/files/2022-02/aiatsis-guide-code-ethics-jan22.pdf
- National Museum of Australia, *Protecting Aboriginal knowledge*
  (restricted knowledge, consultation): https://www.nma.gov.au/exhibitions/yiwarra-kuju-canning-stock-route/essays/listening-country/protecting-knowledge
- Museums Victoria / Bunjilaka, *First Peoples* exhibition (Bunjil
  creator eagle, Waa protector crow, gift of fire): https://museumsvictoria.com.au/bunjilaka/deep-dives/first-peoples/about-the-exhibition/
- Parks Australia, Kakadu *Stories* (Namarrkon and Rainbow Serpent
  public accounts; Rainbow Serpent creating waterholes): https://kakadu.gov.au/discover/culture/stories/
- Rainbow Serpent overview (many names/nations, water, protector/
  punisher, English name coined by Radcliffe-Brown): https://en.wikipedia.org/wiki/Rainbow_Serpent
- Tiddalik (Gunaikurnai attribution, drank the water, laughter release,
  varying retellings): https://en.wikipedia.org/wiki/Tiddalik
- Mimih/Mimi (thin elongated rock-crevice spirits, Arnhem Land):
  https://en.wikipedia.org/wiki/Mimi_(folklore)
- Bunyip (varying descriptions, billabongs, Wemba-Wemba name, colonial
  composite): https://www.atlasobscura.com/articles/murray-river-bunyip-australia-swamp-monster
- Woomera form/function (lever, peg, resin grip): https://collections.penn.museum/collections/object/298457
- Baiame (excluded; creator/sky father, initiation link, name
  restriction in some accounts): https://en.wikipedia.org/wiki/Baiame

## Integration notes for coordinator

Append `CARDS` to the catalogue (keep `attribution` visible in
collection/album UI), merge `FACTIONS`/`VOICES`, drop `ARENAS.billabong`
palette into `arenas.js` + build props, add `FUSIONS` recipes, register
models via `registerModels`. Art files still to paint per `ART_SPECS`
(`assets/art/<slug>.jpg` + framed `assets/cards/<slug>.jpg`). Do not ship
publicly before the consultation/ICIP gate above.
