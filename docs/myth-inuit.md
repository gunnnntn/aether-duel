# Aether Duel — Inuit expansion (8 cards)

Module: `game/src/myth-inuit.js` (plain script, `window.AD.MYTH_INUIT` /
`module.exports`, same contract as `myth-norse-egypt-japan.js`).
Coordinator wires it in; no existing file was modified. Art panels are
**not** generated yet — `ART_SPECS` + `RESEARCH` in the module are the
binding brief for the art pass (`assets/art/<id>.jpg`,
`assets/cards/<id>.jpg`, UI-typeset text, nothing baked in).

## Respect first — living culture

Inuit are living peoples (Inuit Nunangat in Canada, Kalaallit Nunaat /
Greenland, Alaska), with many communities, languages and story variants.
There is no single "Inuit mythology" canon: names and forms differ by
region (Sedna / Sanna / Nuliajuk; Nanook / Nanuq; Qalupalik /
Qallupilluit). This set therefore:

- uses widely published story figures in dignified form, framed around
  reciprocity and respect for animals/ice — the ethic the stories teach —
  not "monster hunting";
- depicts **no child** being taken/hidden (Qalupalik, Ijiraq), no gore
  (Sedna's fingers), no sexualised mermaid/hag, no trophy hunting;
- invents **no** sacred regalia and copies **no** kakiniit (tattoo)
  patterns, no totem poles or feather headdresses (not Inuit), no
  caricature clothing, no baked pseudo-Inuktitut lettering;
- treats qulliq and inuksuk as real, living cultural objects/markers,
  drawn plainly and correctly, not as magic props or shrines;
- avoids the outdated exonym "Eskimo" except inside historical source
  titles. **Limit:** this is desk research from published sources, not
  community approval — Inuit cultural consultation (and ideally an Inuit
  artist/consultant credit) is recommended before any commercial release.

## Roster (Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

| id | Card | Rarity/Type | Cost | ATK/HP | Effect (fx) | Ratio |
|---|---|---|---|---|---|---|
| ijiraq | Ijiraq — Yang Menyembunyikan Jalan | Common Unit | 2 | 2/3 | Sesat: pindah jalur sekali (`moveOnce`) | 1.083 |
| qiqirn | Qiqirn — Anjing Botak Baffin | Common Unit | 2 | 3/2 | Kehadirannya: musuh segaris −1 ATK (`sirenAura`) | 1.083 |
| aqsarniit | Aqsarniit — Pemain Bola di Langit | Rare **Spell** | 3 | – | Bekukan 1 unit, tarik 1 kartu (`spellAqsarniit`*) | 0.957 |
| qulliq | Qulliq — Lampu Minyak Batu Sabun | Rare **Artefact** | 4 | – | Kristal terlemah sembuh 1/turn (`artQulliq`*) | 0.911 |
| qalupalik | Qalupalik — Penunggu Tepi Es | Epic Unit | 5 | 4/5 | Senandung: tarik musuh ke jalurnya (`pull`) | 0.919 |
| akhlut | Akhlut — Orca yang Berjalan di Darat | Epic Unit | 6 | 5/6 | Berubah wujud: pindah jalur, +1 ATK (`akhlutShift`*) | 0.924 |
| sedna | Sedna — Ibu Hewan Laut | Legendary Unit | 8 | 5/8 | Lepaskan hewan laut: sembuh kristal 3, bekukan satu jalur (`sednaRelease`*) | 0.920 |
| nanook | Nanook — Tuan para Beruang | Legendary Unit | 8 | 7/7 | Berburu unit terlemah, perisai (`nanookHunt`*) | 0.920 |

\* New fx keys for the engine; nearest existing fallbacks until implemented:
`spellAqsarniit`→`freeze1`, `artQulliq`→`healCrystal` per turn,
`akhlutShift`→`moveOnce`, `sednaRelease`→`freezeLane` + heal,
`nanookHunt`→`huntWeak` + `shield`.

**Hero power** (faction Inuit, god Sedna, colour `#6fd3c8`):
*Sisir Rambut Sedna* (2) — sembuhkan kristal terlemah 2 dan unit terlemah
+1 HP; tanpa unit, sembuhkan kristal 3. (The combing that calms Sedna and
releases the sea animals, as care rather than combat.)

**Voice** (`audio.js` `{f,t}` shape): `sedna` 196 Hz sine, calm deep-water
alto, sorrowful not monstrous; `nanook` 73 Hz triangle, low patient bear
rumble, no roar caricature; `Inuit` fallback 147 Hz sine, quiet Arctic air.

**Fusion** (recipes into the existing pool, no new cards):
`leviathan-es` = akhlut + kraken (min combined 8);
`naga-aether` = sedna + poseidon (min combined 10).

**Arena** `sinaa` — *Sinaa, Tepi Es & Aqsarniit* (unlock: menang melawan
kubu Inuit). Palette fields match `arenas.js` exactly. Props: animated
aurora ribbons behind opponent crystals, pressure-ridge ice + dark
open-water floe edge beyond the rim, generic stacked-stone inuksuk
waymarkers on the rim only, qulliq-style crescent stone braziers with low
wide flames. Pillars: weathered grey stone, ice-blue trim — no carved
faces, no totem forms, no iglu caricature.

## Balance

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`.
Recomputed by `validate()` in Node: **all 8 in 0.90–1.10**, min 0.911
(qulliq), max 1.083 (commons), mean 0.965 — matching the catalogue pattern
(commons efficient/fragile, legendaries ~0.92 paying for game-ending
effects). Identity: freeze/pull control + crystal sustain + lane
repositioning; no direct crystal burst, so it should not out-tempo Olympus.
Watchlist for the real engine sim: Sedna freeze-lane + heal at cost 8 and
qulliq repeatable heal are the two effects the paper formula prices least
certainly; first levers are Sedna heal 3→2 or qulliq cost 4→5 (ratio 0.74 —
no: instead heal every other turn), not unit stats.

## Canonical forms — 2D art + 3D model must match (`RESEARCH` in module)

- **Ijiraq** — tundra shapeshifter (caribou/raven/wolf/human), red eyes,
  glimpsed peripherally; hides/loses travellers, inuksuk markers guide
  home. Card: caribou form, red eyes, distant inuksuk. 3D: quadruped
  caribou, branching antlers, emissive red eyes.
- **Qiqirn** — huge almost-hairless Baffin dog spirit; hair only at mouth,
  feet, ear tips, tail tip (Boas 1888); presence causes convulsions, yet
  timid before an angakkuq. **Not** Kipling's literary 6–8-legged version.
  3D: bald gaunt quadruped, tufts only at the four canonical places.
- **Aqsarniit** — northern lights as ancestors/dead playing a ball game
  across the sky (name tied to *aqsaq*, the ball; walrus head/skull in some
  recorded tellings). Art/3D: aurora ribbons over sea ice only — no skull
  close-up, no whistling-at-the-lights joke.
- **Qulliq** — crescent soapstone seal-oil lamp, moss/cottongrass wick,
  tended with a *taqqut*; historic heat/light/cooking source, living
  ceremonial symbol (Nunavut coat of arms); in Netsilik telling Nuliajuk
  holds sea mammals in her lamp basin. 3D: oval basin, oil surface, wick
  line, row of low flames, taqqut beside it. Never an Aladdin lamp.
- **Qalupalik** — green/slimy skin, long hair, long nails, webbed hands,
  scales/fins in some descriptions, *amautik* parka with back pouch
  (eider-duck skin in some tellings), humming at the floe edge; a warning
  keeping children from thin ice. Art/3D: pouch **empty**, no child.
- **Akhlut** — orca that becomes a wolf on land (Bering Sea; Nelson
  c.1900); wolf tracks leading to the sea are its sign. Canonical form is
  **transformation**, not a permanent hybrid: 2D/3D show orca body +
  dorsal fin surfacing while wolf head/forepaws emerge.
- **Sedna** — Sea Woman, mother/mistress of sea animals in a sea-floor
  house; fingers became seals/walruses/whales in many tellings; tangled
  hair combed by the visiting angakkuq so game is released. Carvers often
  show long hair + fish/seal-like lower body. Art/3D: dignified woman,
  hair fanning, smooth fingerless hands (no gore), seal-like tail,
  attendant seals, qulliq glow. Not a sexualised mermaid or villain.
- **Nanook** — master of bears, great polar bear "almost man", decides
  hunting success, punishes taboo violations; honoured bears (hide hung in
  the iglu, tool-souls offered) bring others. Art/3D: enormous quadruped
  polar bear, cream fur, breath mist — no armour, weapon or mascot look.

3D: `buildModel(id, THREE)` — ellipsoid/lathe/tube/segment forms only, no
boxes; base y=0, faces +Z, `userData.idle/parts/meta`, emergence scale
common 0.85 / rare 1.1 / epic 1.3 / legendary 1.6 (cinematic). Smoke-tested
in Node with a mock THREE: all 8 build + idle without error
(21–28 meshes units, 4 spell, 12 artefact). Not visually rendered — the
coordinator should screenshot in the real gallery before shipping, and
check Sedna/Qalupalik faces and hands first (highest caricature risk).

## Sources (researched before finalising forms)

- Sedna: UC Davis Anthropology Museum, Canadian Inuit Art Collection —
  https://anthromuseum.ucdavis.edu/canadian-inuit-art-collection ;
  Smithsonian Arctic Studies Center, *Arctic Journeys, Ancient Memories*
  (Sedna, angakkuq combing her hair) —
  https://ia800906.us.archive.org/9/items/arcticjourneysan00angh/arcticjourneysan00angh.pdf ;
  Univ. of Delaware, Reciprocity / Indigenous Art and Arctic Ecology —
  https://sites.udel.edu/arcticartecology/reciprocity/
- Nanook/Nanuq: Indiana University Libraries, Polar Folklore —
  https://blogs.libraries.indiana.edu/lilly/2026/11/30/polar-folklore-the-polar-bear-in-inuit-mythology/ ;
  https://en.wikipedia.org/wiki/Nanook
- Qalupalik/Qallupilluit: https://en.wikipedia.org/wiki/Qallupilluit
  (green slimy skin, long hair/nails, webbed hands, amautik, eider-duck
  parka, floe-edge children warning)
- Akhlut / Amarok / Ijiraq overview + Nelson c.1900 akhlut account:
  https://evileye.site/traditions/inuit ; https://evileye.site/entities/akhlut ;
  Amarok (Rink 1866) https://en.wikipedia.org/wiki/Amarok_(wolf) — Amarok
  researched but not rostered (8-slot limit; first reserve).
- Qiqirn: Boas 1888 account via https://en.wikipedia.org/wiki/Qiqirn and
  https://erenow.org/common/american-myths-legends-tall-tales-3-volumes-encyclopedia-american-folklore/353.php
- Ijiraq: https://en.wikipedia.org/wiki/Ijiraq_(mythology) ;
  Michael Kusugak *Hide and Sneak* context via Univ. of Washington —
  https://jsis.washington.edu/canada/news/back-to-basics-elementary-students-learn-how-inuit-people-survived-in-the-arctic/
- Qulliq: https://en.wikipedia.org/wiki/kudlik ; Senate of Canada on the
  Nunavut arms (inuksuk + kudlik) —
  https://sencanada.ca/en/sencaplus/news/nunavut-finally-gets-its-place-at-the-centennial-flame/ ;
  One Health Gathering proceedings (Elder-lit qulliq) —
  https://pmc.ncbi.nlm.nih.gov/articles/PMC12168248/
- Aqsarniit: Rink/Boas/Rasmussen ball-game accounts summarised at
  https://auroralivemap.com/northern-lights-legends.html and
  https://www.darkskiesatlas.com/articles/aurora-myths-around-the-world

## Limits / open items for coordinator

1. No art generated, no engine fx implemented, no catalogue/data/audio/
   arena wiring — only the two files of this task. New fx fallbacks above.
2. Spellings follow common published forms; community-preferred orthography
   (e.g. Sanna vs Sedna) should be confirmed with Inuit consultants.
3. Balance is paper-formula only (no sim run for this faction); Sedna and
   qulliq repeatable effects are the watchlist items.
4. 3D models are code-smoke-tested only, not rendered/QC'd visually.
