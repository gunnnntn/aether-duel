# Aether Duel — Norse / Egyptian / Japanese expansion

Module: `game/src/myth-norse-egypt-japan.js` (plain script, `window.AD.MYTH_NEJ`
+ `module.exports`, same convention as `data.js`/`arenas.js`/`models.js`).
No existing files were modified; coordinator integrates. Art:
`game/assets/art/<slug>.jpg` (352×564 raw panel, flat 2D painted, no baked
text) + `game/assets/cards/<slug>.jpg` (420×600 framed, UI-typeset
name/epithet/cost/ATK/HP in the existing compose style, faction-tinted
frame). Contact sheets + raw generation sheets:
`screenshots/myth-nej-{norse,egyptian,japanese,sheet-*,raijin-raw}.jpg`.

## Counts (30 cards)

| Faction | Cards | Common | Rare | Epic | Legendary | Unit | Spell | Artefact |
|---|---|---|---|---|---|---|---|---|
| Norse | 10 | 2 | 3 | 3 | 2 | 8 | 1 (Bifrost) | 1 (Mjolnir) |
| Egyptian | 10 | 2 | 3 | 3 | 2 | 8 | 1 (Banjir Nil) | 1 (Mata Horus) |
| Japanese | 10 | 2 | 3 | 3 | 2 | 8 | 1 (Badai Sakura) | 1 (Kusanagi) |

Rarity is deck frequency, not lore rank: a lone Valkyrie is Common, Fenrir
Rare, named gods Epic/Legendary. Card fields match `game/src/cards.js`
exactly (incl. `effectValue`, `keywords`, `model`, `artFocus`, `flavour`,
`legendaryArrival`), so the catalogue can append them unchanged.

## Balance

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`, target
0.90–1.10. Recomputed from the module (`validate()` returns `[]`):
min **0.911** (Mjolnir, Kusanagi), max **1.042** (Draugr, Kappa,
Roh Samurai), mean **0.952** — in line with the Greek set (mean 0.955).
Commons sit high (0.92–1.04), legendaries at 0.915–0.920, artefacts/spells
0.911–0.957. Full ratio table at the end of this doc.

Sim integration for coordinator: add the 30 cards + 3 hero powers to
`game/sim.mjs` pools (deck 24 sampled from faction pool ×2 as before) and
run Norse/Egyptian/Japanese vs Olympus/Sea/Underworld and each other.
Watchlist: Japanese heal hero + Amaterasu heal may stretch games;
Norse Bifrost/Loki repositioning is untested in a 3-lane engine;
Egyptian execute+revive mirrors Underworld — check it does not strictly
dominate it. No stats were tuned from a crude local sim (same reasoning as
`docs/catalogue-balance.md`); ratios are the contract until the real sim runs.

## Hero powers (cost 2, `FACTIONS` export, data.js shape)

- Norse — **Mata Odin**: draw 1, 1 damage to an enemy unit (no unit: 2 to weakest crystal).
- Egyptian — **Sinar Ra**: 1 damage to enemy units in the fullest lane + heal weakest crystal 2.
- Japanese — **Fajar Amaterasu**: heal weakest crystal 3 and weakest unit +1 ATK (no unit: heal 4).

## Voices (`VOICES` export, audio.js `{f,t}` shape + timbre note)

Legendaries: odin 87Hz triangle, thor 104 sawtooth, ra 117 triangle,
anubis 78 sine, amaterasu 262 sine, susanoo 131 sawtooth.
Faction fallbacks: Norse 123 triangle, Egyptian 139 triangle, Japanese 175 sine.
Merge into audio.js `VOICES` (keys already lowercase-slug / faction-name).

## Arenas (`ARENAS` export)

Palette objects use the exact field names of `arenas.js` entries
(sky/fog/hemi/sun/fill/stone/marble/rock/trim/rune/heart/flame/clouds/
ambient/pillarH/lintel) plus `props`/`pillars` build notes:
**asgard** Jembatan Bifrost Asgard (rainbow arc, aurora, knotwork pillars),
**nil** Tepi Nil & Piramida (pyramids/sphinx silhouette, papyrus, lotus
capitals, winged sun disc lintel), **sakura** Kuil Sakura (torii lintel,
sakura trees + petal particles, stone lanterns). Pillars keep the existing
rim/plinth seating rules — never in a lane, never before a crystal.

## Cross-mythology fusions (`FUSIONS` export, 2 per mythology)

Into the existing 6-card fusion pool (no new fusion cards/art needed):
Valkyrie+Pegasus→Griffin Badai; Jormungandr+Kraken→Leviathan Es;
Bastet+Phoenix→Naga Aether; Ammit+Cerberus→Hydra Api;
Oni+Minotaur Muda→Titan Aether; Roh Samurai+Anubis→Ksatria Eclipse.
Each carries `minCombinedCost` + `energyCost: 1` like `cards.js` FUSIONS.

## 3D models (`MODEL_SPECS` + `buildModel(slug, THREE)` + `registerModels`)

Same contract as `models.js`: `THREE.Group`, base y=0, faces +Z,
`userData.idle(t)`, `userData.parts`, `userData.meta`, rarity scale via
`emergenceFor`. Builders are procedural and living (breathing bob, arm/head
sway, wing flap, tail/coil motion, artefact hover+turn, spell vortex/
particles): ellipsoid bodies, tapered limb segments, lathe robes/cuirasses,
tube tails/coils/ribbons, layered feather wings — **no boxes at all**.
Per-card spec gives archetype, colours sampled from the art, accessories.
Verified by building all 30 against a local THREE stub and running
`idle()` (12–69 meshes each, 1,112 total); not rendered in the real engine
(repo code was read as text only this session — coordinator should eyeball
them in `gallery-models.html`).

## Engine fx integration

Reused existing fx keys where behaviour matches (reviveWeak, flying, enrage,
pull, zeusLane, shield, healCrystal, freeze1, spellWave, artHelm,
lifesteal, execute, doubleOnce, moveOnce, sirenAura, spellFog, firstStrike).
New keys needing engine code, with nearest existing fallback:
`spellBifrost` (moveOnce+buff), `artMjolnir`/`artKusanagi` (artTrisula),
`lokiSwap` (pull ×2), `freyaBless` (healCrystal+tritonBuff),
`odinRavens` (deathDraw+zeusLane-lite), `raSun` (poseidonWave),
`anubisWeigh` (reviveEpic), `raijinDrums` (zeusLane-lite),
`amaterasuDawn` (healCrystal+poseidonWave-lite), `susanooStorm` (spellWave).

## Research sheet — canonical form per character (Gun's rule)

Method: web research per figure before finalising art/model; sources are
the search-result pages actually consulted (listed per group). "Must not
change" = identity-defining traits kept in both 2D art and 3D model.
Sacred/respectful limits apply to all: dignified depiction, no caricature
or mockery, no sacred text/script baked into art, living traditions
(Shinto especially) treated as religion, not costume.

### Norse — sources
- https://foxbulletin.com/norse-gods/ · https://fiveable.me/myth-and-literature/unit-3/norse-gods-goddesses/study-guide/S5V1coAw13x4rOWz
- https://www.fantasylab3d.kz/bestiary/fenrir · https://norwayexplained.com/top-mythological-creatures-in-norse-mythology/
- https://runenym.com/lists/mythological-weapons · https://triviaowl.com/top-10-legendary-weapons/

| Card | Canonical appearance (body/head/limbs, clothing, weapons, symbols, colours) | Variants / limits | Must not change |
|---|---|---|---|
| Draugr | Corporeal undead mound-guardian, immense strength, often blue/dark-skinned and swollen, tattered burial clothes, sword | Saga variants (seaweed-dripping coastal draugar); not a mindless zombie | Solid body (not ghost), mound setting, sword |
| Valkyrie | Chooser of the slain, warrior maiden, spear + shield, rides through sky (winged horse / swan-maiden forms) | Wings on the body are a modern art variant; armour is artistic licence | Spear, shield, martial dignity |
| Fenrir | Giant wolf, real grey-wolf proportions, bound by **Gleipnir — a thin silken ribbon, not a chain**; sword propping jaws in some tellings | Iron chains Leyding/Dromi are the ones he *broke* | Wolf (not werewolf/dog), ribbon binding in 3D model |
| Bifrost | Burning rainbow bridge Asgard↔Midgard, guarded by Heimdall | — | Rainbow arc as bridge, no characters needed |
| Mjolnir | Thor's hammer, **distinctively short handle** (Loki's interference), returns when thrown | Pendant form is the historical artefact | Short haft, blocky head |
| Loki | Shapeshifter trickster; **no canonical attribute in the Eddas**; sometimes red-haired, handsome, sly | Green cloak / ravens are modern pop-culture, not canon | Sly expression; do not present modern costume as canon |
| Freya | Falcon-feather cloak, Brísingamen necklace, two cats draw her chariot, love + war + seiðr | Boar Hildisvíni also associated | Feather cloak, necklace, **two cats** |
| Jormungandr | World serpent encircling Midgard, tail in mouth, rises from ocean at Ragnarök | Venom, tidal waves | Sea-serpent coils, ring/coil composition |
| Odin | One-eyed elder, wide-brimmed hat, long beard, spear Gungnir, ravens Huginn & Muninn, blue/grey cloak | Wolves Geri/Freki, Sleipnir optional | **One eye**, hat, spear, two ravens |
| Thor | Red hair/beard, muscular, Mjolnir, strength belt Megingjörð, iron gauntlets | Goat chariot optional | Red beard, hammer, belt/gauntlets in model |

### Egyptian — sources
- https://www.britishmuseum.org/learn/schools/ages-7-11/ancient-egypt/ancient-egyptian-gods-and-goddesses
- https://foxbulletin.com/egyptian-gods/ · https://myancientegypt.com/ancient-egyptian-gods/
- https://en.wikipedia.org/wiki/ammit · https://timelessplaces.app/en/karnak

| Card | Canonical appearance | Variants / limits | Must not change |
|---|---|---|---|
| Kumbang Scarab | Dung beetle as Khepri pushing the sun; winged scarab amulets, regeneration | Heart-scarab funerary use | Beetle + sun ball/disc |
| Pendeta Nil | Priest: **shaved head/body**, white linen only (no wool/leather), papyrus sandals, offering/staff | Leopard skin only for high-priest ritual | White linen; model is bald (see QA deviation) |
| Sphinx | Lion body, human head, nemes headdress, recumbent guardian | Greek sphinx (wings, female) is a different creature — do not mix | Lion body + nemes, no wings |
| Banjir Nil | Annual inundation (Akhet), black silt, papyrus, green fields | Life-giving, not only destructive | River + fields + papyrus |
| Mata Horus | Wedjat eye: brow, teardrop, spiral curl; healing/protection | Eye of Ra is the related solar symbol | Brow + teardrop + curl together |
| Sobek | Crocodile-headed man (or full crocodile), Nile/Faiyum, sometimes horn/feather/cobra crown | — | Crocodile head, human body, staff |
| Ammit | **Crocodile head, lion forequarters (mane), hippopotamus hindquarters**; waits by the scales in the Hall of Two Truths | Nemes in Papyrus of Ani; feared demoness, not worshipped | All three animal parts in that order |
| Bastet | Cat-headed woman (earlier lioness), sistrum rattle, gold/turquoise jewellery | Do not confuse with Sekhmet (lioness + sun disc) | Cat head, sistrum |
| Ra | Falcon-headed man, **sun disc with uraeus cobra**, staff, dawn/dusk forms (Khepri/Atum) | Ram-headed in underworld | Falcon head + sun disc (+ uraeus in model) |
| Anubis | **Black** jackal-headed man or full jackal, embalming/guide of dead, weighs the heart | Grey/white jackal = Wepwawet, a different god | Black jackal head, funerary calm |

### Japanese — sources
- https://lundstudio.co/pages/japanese-mythology · https://themortonreport.com/discoveries/paranormal/japanese-gods/
- https://japaneserituals.com/guides/japanese-gods/ · https://hiddenchronicles.com/post/japanese-yokai-you-should-know/
- https://www.japanbuch.com/tanuki-kappa-and-friends · https://artsandculture.google.com/story/y%C5%8Dkai-ghosts-demons-of-japan/LgWRggAyoPn6-w

| Card | Canonical appearance | Variants / limits | Must not change |
|---|---|---|---|
| Kappa | Child-size **bipedal** river creature, green, **beak, turtle shell, water dish (sara) on head**, webbed hands/feet | Regional variants; cucumber-loving, polite | Dish + shell + beak in model (see QA deviation) |
| Roh Samurai | Generic spirit: lamellar armour, kabuto helmet with crest, katana + wakizashi | Invented character, no sacred figure | Armour + two swords, ghostly pallor |
| Kitsune | Fox, messenger of Inari, shapeshifter; tails increase with age **up to nine** | White fox = sacred (byakko); 3 tails = younger fox | Tail count must match epithet (fixed to "Ekor Tiga") |
| Badai Sakura | Cherry-blossom petal storm, bridge/river setting | Seasonal symbol, impermanence | Petals, no characters |
| Kusanagi | Sword from Yamata no Orochi's tail, one of Three Imperial Regalia, enshrined at Atsuta, **never publicly displayed**; historical form may be straight chokutō | Depiction is imagined — never claim it is the real regalia | Respectful generic sword; model uses straight blade |
| Raijin | Thunder kami: **ring of drums** beaten with sticks, muscular oni-like body, wild hair, tiger-skin loincloth in classic art (Sōtatsu screens) | Paired with Fūjin (wind bag) — do not swap attributes | Drum ring + sticks; model oni-like + tiger cloth |
| Tengu | Mountain guardian: **red face, very long nose**, wings, yamabushi (mountain monk) dress, feather fan/staff | Karasu-tengu = crow-beaked form | Long nose + red face + wings |
| Oni | Huge ogre, red/blue skin, horns, fangs, wild hair, **tiger-skin loincloth, iron club (kanabō)** | Setsubun bean-throwing | Horns + club + tiger cloth |
| Amaterasu | Supreme sun kami, imperial ancestor, enshrined at Ise; mirror Yata no Kagami (regalia, unseen); cave myth | Kami often not depicted as statues; radiant dignified woman is a respectful convention | Radiance/sun disc, ceremonial robes, no mockery |
| Susanoo | Storm/sea kami, wild younger brother of Amaterasu, slew Yamata no Orochi, found Kusanagi | — | Sword + storm sea, untamed hair/beard |

## Art + model QA vs research sheet (close-up, contact sheets inspected)

Pass: Odin (one eye/hat/ravens/spear), Thor (red beard/hammer; belt +
gauntlets added to model), Freya (feather cloak/necklace/two cats — focal
fixed so cats show), Jormungandr coils, Bifrost arc, Valkyrie spear/shield/
wings, Sphinx nemes, Ammit three-part body + mane, Bastet cat head +
sistrum, Ra falcon + disc (uraeus added to model), Anubis black jackal,
Sobek croc head, scarab + sun ball, Eye of Horus brow/teardrop/curl,
Tengu long nose/red face/wings, Oni horns/club/tiger cloth, Amaterasu
radiant disc + robes, Susanoo sword + waves, samurai armour + two swords,
sakura petals. Anatomy/hands/weapons clean throughout; no baked text;
glow restrained except Bifrost's saturated rainbow (accepted, it *is* a
rainbow). Raijin's first panel (horned demon, no drums, over-glowing) was
rejected and regenerated with the drum ring.

Known deviations (honest, art kept; model follows canon where they differ):
1. **Pendeta Nil** art has hair/beard; canonical priests are shaved. Model is bald.
2. **Kappa** art is a cute quadruped turtle with dish; canonical kappa is
   bipedal with beak + webbed limbs. Model is canonical bipedal.
3. **Raijin** art is a dignified robed man with drum ring; classic form is
   oni-like with tiger loincloth. Model follows classic form.
4. **Fenrir** art shows a broken iron chain (readable as shattered
   Leyding/Dromi); model uses the correct Gleipnir ribbon + binding rock.
5. **Loki** green cloak/ravens and **Valkyrie** body-wings are modern
   variants, documented as such above; **Kusanagi** art is a katana on a
   stand, model a straight chokutō profile; **Draugr** art is skeletal,
   model bulkier blue-grey per saga descriptions.
6. Panels were generated as 5×2 sheets and sliced, so raw art is a
   centre-crop to 352×564 — subjects are intact, but it is not native
   tall-format painting like the Greek panels.

## Balance ratio table
| Card | Faction | Rarity | Type | Cost | ATK | HP | EffectValue | Value | Budget | Ratio |
|---|---|---|---|---|---|---|---|---|---|---|
| Draugr | Norse | Common | Unit | 2 | 2 | 3 | 0.6 | 5.0 | 4.8 | 1.042 |
| Valkyrie | Norse | Common | Unit | 2 | 2 | 2 | 0.8 | 4.4 | 4.8 | 0.917 |
| Fenrir | Norse | Rare | Unit | 4 | 5 | 4 | 1 | 9.2 | 9.0 | 1.022 |
| Bifrost | Norse | Rare | Spell | 3 | 0 | 0 | 6.6 | 6.6 | 6.9 | 0.957 |
| Mjolnir | Norse | Rare | Artefact | 4 | 0 | 0 | 8.2 | 8.2 | 9.0 | 0.911 |
| Loki | Norse | Epic | Unit | 5 | 4 | 5 | 2.2 | 10.2 | 11.1 | 0.919 |
| Freya | Norse | Epic | Unit | 5 | 3 | 6 | 2.6 | 10.4 | 11.1 | 0.937 |
| Jormungandr | Norse | Epic | Unit | 6 | 4 | 8 | 2.2 | 12.6 | 13.2 | 0.955 |
| Odin | Norse | Legendary | Unit | 8 | 6 | 7 | 4.4 | 16.0 | 17.4 | 0.920 |
| Thor | Norse | Legendary | Unit | 8 | 7 | 6 | 4.2 | 16.0 | 17.4 | 0.920 |
| Kumbang Scarab | Egyptian | Common | Unit | 1 | 1 | 2 | 0.2 | 2.8 | 2.7 | 1.037 |
| Pendeta Nil | Egyptian | Common | Unit | 2 | 1 | 4 | 0.6 | 4.8 | 4.8 | 1.000 |
| Sphinx | Egyptian | Rare | Unit | 4 | 3 | 6 | 1.2 | 9.0 | 9.0 | 1.000 |
| Banjir Nil | Egyptian | Rare | Spell | 4 | 0 | 0 | 8.4 | 8.4 | 9.0 | 0.933 |
| Mata Horus | Egyptian | Rare | Artefact | 4 | 0 | 0 | 8.4 | 8.4 | 9.0 | 0.933 |
| Sobek | Egyptian | Epic | Unit | 6 | 5 | 6 | 2.4 | 12.2 | 13.2 | 0.924 |
| Ammit | Egyptian | Epic | Unit | 6 | 5 | 5 | 3.2 | 12.2 | 13.2 | 0.924 |
| Bastet | Egyptian | Epic | Unit | 5 | 4 | 5 | 2.2 | 10.2 | 11.1 | 0.919 |
| Ra | Egyptian | Legendary | Unit | 8 | 6 | 7 | 4.4 | 16.0 | 17.4 | 0.920 |
| Anubis | Egyptian | Legendary | Unit | 7 | 5 | 7 | 3.4 | 14.0 | 15.3 | 0.915 |
| Kappa | Japanese | Common | Unit | 2 | 2 | 3 | 0.6 | 5.0 | 4.8 | 1.042 |
| Roh Samurai | Japanese | Common | Unit | 2 | 3 | 2 | 0.4 | 5.0 | 4.8 | 1.042 |
| Kitsune | Japanese | Rare | Unit | 3 | 2 | 4 | 1.4 | 6.6 | 6.9 | 0.957 |
| Badai Sakura | Japanese | Rare | Spell | 3 | 0 | 0 | 6.6 | 6.6 | 6.9 | 0.957 |
| Kusanagi | Japanese | Rare | Artefact | 4 | 0 | 0 | 8.2 | 8.2 | 9.0 | 0.911 |
| Raijin | Japanese | Epic | Unit | 6 | 5 | 6 | 2.4 | 12.2 | 13.2 | 0.924 |
| Tengu | Japanese | Epic | Unit | 5 | 4 | 4 | 3 | 10.2 | 11.1 | 0.919 |
| Oni | Japanese | Epic | Unit | 6 | 6 | 6 | 1.8 | 12.6 | 13.2 | 0.955 |
| Amaterasu | Japanese | Legendary | Unit | 8 | 5 | 8 | 4.6 | 16.0 | 17.4 | 0.920 |
| Susanoo | Japanese | Legendary | Unit | 8 | 7 | 6 | 4.2 | 16.0 | 17.4 | 0.920 |

Mean ratio 0.952, min 0.911, max 1.042. validate() = [].
