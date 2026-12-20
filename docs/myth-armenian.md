# Aether Duel — Armenian Mythology Expansion (8 cards)

Module: `game/src/myth-armenian.js` (plain script, browser `window.AD.MYTH_ARMENIAN`
+ Node `module.exports`, same contract as `myth-norse-egypt-japan.js`).
Roster: **Common 2 / Rare 2 / Epic 2 / Legendary 2 = 6 Units + 1 Spell +
1 Artefact**. Faction `Armenian` (display "Armenia", god Aramazd, colour
`#a63d40`). No art files shipped — `ART_SPECS` in the module is the 2D brief;
`buildModel(slug, THREE)` is the matching procedural 3D.

## Research first: canonical forms used

Pre-Christian Armenian religion is known almost entirely through later
Christian Armenian writers (Agathangelos, Movses Khorenatsi, Eznik of Kolb)
and classical authors, because no pagan Armenian scripture survives and the
alphabet itself dates to c. AD 405, after the conversion. The pantheon is
Iranian-influenced with Urartian/Hurrian/Mesopotamian/Greek layers; the lead
triad is **Aramazd–Anahit–Vahagn**. Greek equations (Aramazd=Zeus,
Anahit=Artemis, Vahagn=Heracles, Astghik=Aphrodite) are *interpretatio
graeca*, used here only as warnings in the art briefs, never as the design.

| Figure | Canonical form the card follows |
|---|---|
| **Aramazd** (Արամազդ) | Supreme god, Armenian form of Ahura Mazda; "creator of heaven and earth", "father of all (the gods)", "great and manly" (*mets yev ari*), white glory; chief temple at Ani (Daranaghi, royal necropolis), also Bagavan, feast at Navasard (New Year). Design: elder creator, white-gold beard, decree pose, heaven-and-earth sphere — **no Zeus lightning bolt**. |
| **Anahit** (Անահիտ) | Most widely worshipped deity; cognate of Iranian Anahita; fertility, water, birth, healing ("Golden Mother", golden-haired); temples at Erez/Eriza (richest), Armavir, Artashat, Ashtishat; kings sought her before battle, the sick pilgrimaged for recovery. Design: golden hair/circlet, pouring water jug + wheat sheaf, teal-and-gold — bow/Artemis read explicitly avoided. |
| **Arca Emas Anahit** (artefact) | The solid-gold cult statue of Anahit at Erez: Strabo/Pliny tradition says Mark Antony's soldiers smashed/melted it (36 BC campaign); a new golden statue was later erected and still worshipped at the conversion. Design: seated golden goddess as an *object* on a basalt plinth, offering bowls, wheat. |
| **Vahagn** (Վահագն) | Warrior god of victory, thunder and/or sun-and-fire (scholars debate); etymologically Iranian Verethragna but distinctly Armenian in character. Birth song preserved by Khorenatsi: heaven, earth and the purple sea in labour; smoke and flame rise through a little red reed; out runs a red-headed youth — **hair of fire, beard of flame, eyes as suns**. Lost verses told how he fought the vishaps, hence *Vishapakagh*, "dragon-reaper". Consort Astghik; shared tripartite temple at Ashtishat with Anahit. Mars was *Atraher*, "fire-hair". Design: young (not old), flame hair/beard, sun eyes, spear, red reed + purple-sea base. |
| **Astghik** (Աստղիկ) | "Little star" (*astgh* + diminutive *-ik*), Venus; love and beauty, also water; consort of Vahagn at Ashtishat; rose and dove are her favourites/symbols; Vardavar linked to her. Folk tale: she hid in mist from youths who lit hill fires to watch her bathe (explains Mush plain mist). Design: one *small* star at the brow, rose garland, dove on wrist, water droplets — no Aphrodite shell cliché. |
| **Vardavar** (spell) | Summer water festival, older than Christianity, linked to Astghik (and statues of Astghik/Anahit sprinkled with water); celebrants sprinkle/pour water on each other, doves released; now coincides with the Transfiguration feast. The *vard* "rose" etymology is folk etymology — roses are used as her symbol, not claimed as the name's origin. Design: joyful water arcs from clay jugs, petals, dove — not a destructive wave. Effect is the mist/veil read: enemy lane −2 ATK. |
| **Vishap** (վիշապ) | Water dragon, Leviathan-like: winged snake or composite animal, home in lakes/mountains (Ararat chief den), blamed for thunderstorms, whirlwinds and eclipses (swallowing the sun); Vahagn's prey. *Vishapakar* "dragon-stones" are far older basalt/andesite stelae (c. 150 known, mostly 3–5 m) carved as fish (often catfish-like, eyes/gills/tail), stretched hoofed-animal hide, or hybrid, standing by mountain springs/canals; Tirinkatar on Aragats dated c. 6,000 years old. Design: young winged water serpent, fish fins/gills + catfish whiskers echoing the stelae, spray column, crater-lake disc — **no European dragon legs/horns, no fire breath**. Common rarity = a young one / deck frequency, not lore rank. |
| **Aralez** (արալեզ, pl. *aralezkʿ*) | Winged dog-like spirits that descend on fallen heroes and **lick their wounds to resurrect them**; called by Shamiram (Semiramis) for Ara the Beautiful; belief still current in 4th–5th c. (Mushegh Mamikonian's family laid him on a tower awaiting them; Eznik argues against it); later folklore places them on Ararat, pictured like the gampr highland sheepdog. Etymology disputed ("lickers of Ara" / "ever-lickers" are folk readings). Design: shaggy gampr-like winged dog, head lowered, tongue out, healing motes — no horns, not Cerberus. |

Not used, deliberately: Mihr (sun/light, Garni's conventional dedicatee),
Tir (wisdom/scribe, psychopomp), Nane (motherhood/war/wisdom), Hayk
(forefather, arrow kills Bel), Barsamin, Nhang, dev/kajk. An 8-card roster
cannot carry them without dropping a named triad member; Mihr is present
indirectly via the Garni arena, Hayk/Nane/Tir are first reserves if the
faction ever grows to 10–12.

## Roster & balance

Formula (same as `cards.js`): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio **0.90–1.10**. Recomputed by
`validate()` in Node — returns `[]`.

| Card | Rarity | Type | Cost | ATK/HP | effectValue | Ratio |
|---|---|---|---|---|---|---|
| Aralez | Common | Unit | 2 | 2/2 | 1.0 | 0.958 |
| Vishap Muda | Common | Unit | 3 | 3/3 | 1.2 | 0.957 |
| Astghik | Rare | Unit | 4 | 3/5 | 1.6 | 0.956 |
| Vardavar | Rare | Spell | 3 | — | 6.8 | 0.986 |
| Anahit | Epic | Unit | 6 | 4/7 | 3.2 | 0.970 |
| Arca Emas Anahit | Epic | Artefact | 4 | — | 8.5 | 0.944 |
| Vahagn | Legendary | Unit | 8 | 7/6 | 4.2 | 0.920 |
| Aramazd | Legendary | Unit | 8 | 6/8 | 4.4 | 0.966 |

Mean ratio **0.957** (catalogue mean 0.955; Norse/Egypt/Japan expansions sit
in the same band). Legendaries pay for game-ending effects (Vahagn 0.920,
like Zeus 0.92–0.94 band), the spell carries the usual tempo premium inside
`effectValue`, artefact matches Aegis/Trisula/Helm at 8.5. Identity vs
existing factions: heal/buff sustain (Anahit, Astghik, artefact, hero) +
one dragon-reaper lane nuke (Vahagn) — distinct from Olympus direct damage,
Sea pull/root, Underworld revive/control. No engine sim was run for this
8-card slice; watchlist if it over-performs: artefact heal 1→every other
round before touching unit stats, Vahagn lane damage 3→2 before cost.

Effects / `fx`: `flying` (Vishap Muda) and `spellFog` (Vardavar) reuse
engine keys directly. New keys needing engine work, with interim fallback:
`aralezLick` (death: heal lane ally 2 → fallback `reviveWeak`),
`astghikRose` (enemy lane −1 ATK + heal crystal 1 → `sirenAura`),
`anahitGolden` (lane +1 HP + heal crystal 2 → `tritonBuff`),
`artAnahit` (heal weakest crystal 1/round → `healCrystal` on play),
`vahagnReap` (3 damage one lane → `zeusLane`),
`aramazdCreate` (all your units +1 ATK → `laneAura`).

## Hero power, arena, voice, fusion

- **Hero power** — Aramazd, *Titah Aramazd*, cost 2: 1 damage to an enemy
  unit in the densest lane + your weakest unit +1 ATK; no enemy unit →
  heal your weakest crystal 2. (Same power level/shape as Zeus/Poseidon/
  Hades/Odin/Ra/Amaterasu heroes in `data.js` / NEJ module.)
- **Arena** — `garni`, "Kuil Garni di Atas Jurang Azat", unlock: beat the
  Armenian faction. Palette fields match `arenas.js` exactly. Props:
  grey-basalt Ionic colonnade on podium (Garni: sole surviving pagan temple
  in Armenia, 24 Ionic columns, grey basalt, cliff over the Azat gorge,
  conventionally dedicated to Mihr), snow-capped Ararat cone beyond the rim,
  two vishapakar stelae (fish + hide shapes) by a spring channel, red-reed
  flame braziers, rose garlands on the lintel. Pillars basalt/gold trim,
  lintel frames Ararat, never a lane or crystal.
- **Voice** (`VOICES`, audio.js `{f,t}` shape): `vahagn` 147 Hz sawtooth
  (young heroic tenor, reed-fire crackle), `aramazd` 87 Hz triangle (deep
  creator bass), `Armenian` 139 Hz triangle (warm highland ceremonial).
- **Fusion** (into the existing 6-card pool, no new fusion cards):
  Griffin Badai = Aralez + Pegasus (minCombinedCost 5);
  Naga Aether = Vishap Muda + Scylla (minCombinedCost 7). Both +1 energy,
  same shape as `cards.js` FUSIONS.

## 2D + 3D spec

2D: `ART_SPECS[slug]` per card — subject, setting, palette, explicit
`doNot` (anti-cliché guards from the research above). Raw panel, no baked
text, subject at `artFocus.y` (0.34–0.46) so the UI crop does not chop it
(the known `compose_cards.py` focal defect). Paths follow convention:
`assets/art/<slug>.jpg`, `assets/cards/<slug>.jpg` — **files do not exist
yet**; generating them is coordinator/art pipeline work.

3D: `MODEL_SPECS` + `buildModel(slug, THREE)` / `registerModels(registry)`,
models.js contract (Group base y=0, faces +Z, `userData.idle/parts/meta`,
emergence scale Common 0.85 / Rare 1.1 / Epic 1.3 / Legendary 1.6 cinematic).
Procedural only — ellipsoid bodies, tapered segments, lathe robes/plinth/
jugs, tube coils/arcs, layered feather wings, particles; **no boxes**.
Signature reads: aralez winged gampr with tongue + healing motes; vishap
coiled winged serpent with whiskers/gill fins over a lake disc; Astghik
small brow star + rose garland + wrist dove + droplets; Vardavar twin jug
arcs + petal splash + dove; Anahit gold circlet/armlets, pouring jug with
water tube, wheat sheaf; artefact all-gold seated statue on basalt plinth
with offering bowls; Vahagn animated flame hair/beard, emissive sun eyes,
spear, red reeds on purple-sea disc; Aramazd white beard, glory halo,
hovering heaven-and-earth sphere, decree arm. Verified in Node against the
repo's vendored THREE: all 8 build, `idle(t)` runs, 20–53 meshes each,
unknown slug returns `null`. Not visually rendered/QC'd in a browser —
silhouette check still needed at integration.

## Sources

Primary witnesses (via the scholarship below): Agathangelos, *History of
the Armenians*; Movses Khorenatsi, *History of the Armenians* (Vahagn birth
song, Astghik/Vahagn at Ashtishat, Ara/Shamiram); Eznik of Kolb (aralez);
Strabo / Pliny (Anahit's gold statue at Erez).

- Armenian mythology (pantheon, triad, Greek equations, vishap, Hayk):
  https://en.wikipedia.org/wiki/Armenian_mythology
- Vahagn (birth song text/translation, Vishapakagh, Ashtishat, Atraher):
  https://en.wikipedia.org/wiki/Vahagn
- World History Encyclopedia, Armenian Mythology (Vahagn/Astghik, Lake Van
  storms, Trail of the Straw-Thief): https://www.worldhistory.org/Armenian_Mythology/
- Encyclopaedia Iranica, Armenia iii. Armenian Religion (Aramazd titles,
  Ani/Bagavan, white glory): https://www.iranicaonline.org/articles/armenia-iii/?generate_pdf=1
- Encyclopaedia Iranica, Arlez (aralez, Ara, Eznik, white dog):
  https://www.iranicaonline.org/articles/arlez-term-for-a-supernatural-creature-in-armenian/
- Kurkjian, *History of Armenia* ch. 34 (Anahit Eriza gold statue, Astghik
  rose/dove/Vardavar): http://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/Asia/Armenia/_Texts/KURARM/34*.html
- *Armenian Legends and Poems* (1916) (Aramazd creator, Navasard, Vahagn
  dragon-uprooter, Milky Way straw): https://archive.sacred-texts.com/asia/alp/alp81.htm
- Vishap + vishapakar stones (shapes, springs, Tirinkatar, UNESCO tentative):
  https://www.haylingua.am/armenian-mythology/vishap
- Aralez (Ara/Shamiram, Mushegh tower, gampr image):
  https://www.haylingua.am/armenian-mythology/aralez
- Aramazd (titles, Ani-Kamakh, Bagavan): https://www.haylingua.am/armenian-mythology/aramazd
- Garni Temple (basalt, 24 Ionic columns, Azat gorge, Mihr convention):
  https://en.wikipedia.org/wiki/Garni_Temple

## Limits / honest caveats

- **Source bias:** everything passes through Christian writers writing after
  the conversion, some hostile, plus Greek/Roman outsiders. Functions and
  temples are firmer than personalities; several relationships vary by
  source (Anahit as Aramazd's daughter vs wife; Astghik as sister vs
  consort traditions). Cards pick the most widely attested reading and the
  flavour text avoids asserting disputed genealogy.
- **Debated points not presented as fact:** Vahagn thunder vs sun/fire;
  Garni's dedication to Mihr (conventional, dating/function still debated);
  vishapakar meaning (water/irrigation cult is the leading explanation, the
  "dragon" name is later than the stones); Vardavar rose etymology (folk);
  aralez etymology (disputed); Anahit statue details rest on Strabo/Pliny
  tradition retold by later historians.
- **Game abstraction:** rarity is deck frequency (young vishap/aralez
  Common); effects compress cult functions into lane mechanics; hero power,
  fusion recipes and the Garni arena composition are design, not myth.
  Armenian neopaganism exists today (Vahagn central, Garni rituals) — art
  briefs keep deities dignified, no caricature, no sacred text in art.
- **Not done:** no card art generated, no engine implementation of the six
  new `fx` keys, no balance simulation, no browser visual QC of the 3D
  models, no integration into `data.js`/`cards.js`/`arenas.js`/`audio.js`
  (coordinator wires the import, as with the NEJ module). Only the two
  assigned files were created; nothing committed or pushed.
