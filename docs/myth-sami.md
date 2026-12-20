# Aether Duel — Sámi expansion (8 cards)

Module: `game/src/myth-sami.js` (`window.AD.MYTH_SAMI` / Node
`module.exports`, same contract as `myth-norse-egypt-japan.js`).
Coordinator: append `CARDS`, merge `FACTIONS`/`VOICES`, drop `ARENAS.sapmi`
palette into arenas.js, add `FUSIONS` recipes, register models via
`registerModels(registry)` or `buildModel(slug, THREE)`.

## Framing: a living people, not a dead pantheon

The Sámi are the Indigenous people of Sápmi — northern Norway, Sweden,
Finland and Russia's Kola Peninsula — with living languages, parliaments,
craft (*duodji*), dress (*gákti*), and vocal tradition (*joik*). Historical
religion was suppressed under Christianisation in the 16th–18th centuries:
drums were confiscated and burned, *noaidi* (religious specialists) were
prosecuted, sometimes capitally; fewer than ~70 drums survive, mostly in
museums outside Sápmi, and ceremonial objects are subject to active
repatriation (Norway/OHCHR report; Sámi Parliament ILO-169 report). Almost
all early written sources come from missionaries/clergy/judges who sought
to stamp the religion out, so names and roles vary by region and source —
there is no single pan-Sámi canon. This set therefore:

- uses widely attested figures in dignified form, North Sámi spellings
  where possible, with regional variants noted below;
- **excludes as game loot/costume:** the noaidi drum (*goavddis*) and drum
  symbols, *sieidi* offering sites, *gákti* and copied regional dress
  patterns / four-winds cap shorthand, imitation joik (a personal, living
  vocal tradition — a joik evokes its subject rather than describing it),
  fake Sámi-language words, and *eahpáraš* (spirit of a dead/abandoned
  child — excluded as sensitive, not a monster);
- depicts clothing as plain muted wool/leather weather gear, never a
  gákti copy (gákti is a personal ethnic/regional identity marker, not a
  costume);
- treats the aurora as a natural light phenomenon, with no ancestor
  faces/souls weaponised in the lights;
- labels the one invented object (Busur Pelangi) as a game invention.

**Limit / required follow-up:** this was desk research without a Sámi
consultant. Before any commercial/public release, get review (ideally paid)
from Sámi cultural expertise and be ready to rename/remove cards. Do not
market this as "authentic Sámi mythology".

## Roster (Common 2 · Rare 2 · Epic 2 · Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

Identity: endurance, place-guardianship, return of light, weather.
Rarity = deck frequency, not lore rank.

| Card | Rarity/Type | Cost | ATK/HP | Effect (fx) | Canonical basis |
|---|---|---|---|---|---|
| Ulddat | Common Unit | 2 | 2/3 | Shield (`shield`) | *Ulddat* (sg. *ulda*): hidden/underground neighbours, heard more than seen, own reindeer, can warn or endanger; demand respect (De Vivo 2022, citing Turi). |
| Háldi | Common Unit | 2 | 1/4 | Lane shield (`haldiGuard`*) | *Háldi*: guardian spirit tied to a specific place (mountain/lake/stone); North Sámi word also in placenames. |
| Stállu | Rare Unit | 4 | 4/5 | Enrage (`enrage`) | *Stállu* (South Sámi *Staaloe*): large human-like folklore antagonist, strong but clumsy and often tricked by humans/noaidi (Heide 2019). No gore/child victims in art. |
| Guovssahasat | Rare Spell | 3 | — | Lane −2 ATK (`spellFog`) | North Sámi *guovssahasat*: northern lights (pl.), from *guovssu* twilight (Koponen, Encyclopaedia of Saami Culture); some traditions urge quiet/respect — spell is dazzling light only. |
| Máttaráhkká | Epic Unit | 5 | 3/6 | Heal crystal 3 + lane +1 HP (`mattarahkkaGuard`*) | Mother goddess ("origin woman"), gives the child its body, dwells under the *goahti*; three daughters (Sáráhkká, Juoksáhkká, Uksáhkká) are Western Sápmi tradition, not eastern. Depicted as hearth elder, no birth scene. |
| Busur Pelangi | Epic Artefact | 4 | — | Sámi units +1 ATK (`artRainbowBow`*) | **Game invention.** Rainbow is linked to thunder names in several regions (e.g. Kildin *tiirmes-jukks*, "bow of Tiermes", Encyclopaedia of Saami Culture) — not a sacred object, not loot. |
| Beaivi | Legendary Unit | 8 | 5/8 | Heal crystal 2 + all units 2 (`beaiviReturn`*) | Sun deity; name = sun/day (variants *Beiwe/Biejvve/Biejjie*, Inari *Piäiváž*). Female in southern Sápmi, male among Skolt/Kola — art is gender-ambiguous radiant figure. Linked to spring, fertility, reindeer, return of light. |
| Bajánalmmái | Legendary Unit | 8 | 7/6 | 3 damage one lane (`bajanThunder`*) | North Sámi thunder god *Baján/Bajánalmmái* (from "above"); regional names include *Dierpmis/Tiermes* (east), *Áddjá/Äijih* "old man", South Sámi *Horagállis/Hovrengaellies*. No Thor-hammer clone: hammer depictions are southern/Scandinavian-influenced. |

\* New fx keys for engine implementation. Fallbacks until then:
`haldiGuard`→`shield`, `mattarahkkaGuard`→`freyaBless`-style heal,
`beaiviReturn`→`healCrystal`+lane heal, `bajanThunder`→`zeusLane`,
`artRainbowBow`→`artTrisula` (faction +1 ATK).

## Balance

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`,
target 0.90–1.10. Recomputed by importing the module in Node;
`validate()` returns `[]`.

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Ulddat | 5.00 | 4.80 | 1.042 |
| Háldi | 4.80 | 4.80 | 1.000 |
| Stállu | 8.60 | 9.00 | 0.956 |
| Guovssahasat | 6.30 | 6.90 | 0.913 |
| Máttaráhkká | 10.40 | 11.10 | 0.937 |
| Busur Pelangi | 8.20 | 9.00 | 0.911 |
| Beaivi | 15.80 | 17.40 | 0.908 |
| Bajánalmmái | 16.00 | 17.40 | 0.920 |

Commons efficient/fragile, legendaries pay for game-swinging effects —
same curve as the base catalogue. No sim run (8-card add-on; hero power
and heal density should be watched in the real engine sim: if Sámi
stalls games, first lever is Beaivi heal 2→1 on units, not stats).

## Hero power, arena, voice, fusion

- **Hero — Langkah Musim** (2 energy, 1/turn): move a friendly unit to an
  adjacent lane + heal 1; no unit → heal weakest crystal 2. Seasonal
  movement/endurance identity, no ritual claim.
- **Arena — Fell & Danau Sápmi** (`sapmi`, unlock: beat Sámi): aurora
  ribbons, birch on rim rocks, lake sheen, fell silhouettes, distant
  reindeer as natural silhouettes (never mascots). Pillars weathered
  stone/moss on the rim following lanes, plinths sunk, no sieidi replica,
  no dress/drum pattern trim. Palette fields match arenas.js.
- **Voice:** abstract procedural tones + wind/thunder nature sound only.
  **No joik imitation, no fake Sámi words, no drum beat.**
- **Fusion recipes** (into existing pool): Titan Aether = Stállu +
  Hercules; Leviathan Es = Háldi + Kepiting Karang.

## 2D + 3D spec (per card, in `MODEL_SPECS`)

2D: flat painterly panel, one clear subject/story moment, correct
anatomy/hands, one light source, restrained glow/saturation, UI-typeset
text (never baked lettering), inspected full-size and hand-size.
3D: every card emerges as a living form matching its panel (same figure,
pose language, colours); common small, rare clear, epic dramatic,
legendary cinematic; spell/artefact manifest as effect/object.
`buildModel` implements distinct procedural silhouettes: ulddat pair +
boulder + reindeer; háldi + standing stone/birch; oversized stállu +
sack; aurora ribbons over fell; seated máttaráhkká + hearth; rainbow
bow; beaivi sun-disc + rotating rays; bajánalmmái storm elder + lightning
bolt + small rainbow (no hammer). Idle: breathing/sway, aurora undulation,
particle drift, cloak/ray motion via `userData.idle(t)`.

Art files do not exist yet: `assets/art/<slug>.jpg` +
`assets/cards/<slug>.jpg` per card, `artFocus` supplied. Generate/QC
piece by piece against `MODEL_SPECS.art2d`; reject any gákti-like trim,
drum symbols, or caricature that a generator adds.

## Sources

- Encyclopaedia of Saami Culture (Univ. of Helsinki), "The thunder god"
  — Bajánalmmái/Dierpmis/Tiermes/Áddjá/Horagállis regional names,
  rainbow as bow of Tiermes: http://www.saamelaisensyklopedia.fi/wiki/Toiminnot_Selaa/The_thunder_god.html
- Kelemen, "Saami god names in Johann Gottlieb Georgi's ethnographical
  description", Folia Uralica Debreceniensia 29 (2022) — name variants,
  Horagállis as southern/Thor-influenced: https://finnugor.arts.unideb.hu/fud/fud29/05-KelemenIvett.pdf
- De Vivo (2022), on Márka-Sámi toponyms — ulddat/gufihtar/háldi,
  eahpáraš, other-than-human relations: https://edizionicafoscari.unive.it/editorial-files/journals/000021/2022/000246/ef_art_001214_de-vivo_8782_2022-05-25_14-17-32_04wxpzu.html?lan=en
- Heide (2019), "The Wild Host and the Etymology of Sami Stállu" —
  stállu across Sápmi, strong/clumsy/tricked: https://eldar-heide.net/onewebmedia/PDFer/Kultur-%20og%20religionshistorie/Heide%202019,%20The%20Wild%20Host%20and%20the%20Etymology%20of%20Sami%20St%C3%A1llu.pdf
- Norway report to OHCHR on repatriation — drum confiscation,
  <~70 drums survive, ceremonial-object return: https://www.ohchr.org/Documents/Issues/IPeoples/EMRIP/Reportrepatriation/submissions-states/Norway.pdf
- Sámi Parliament (Norway) ILO-169 report 2023 — cultural-heritage
  protection/repatriation: https://sametinget.no/_f/p1/id38eedb4-9f07-400e-8bcc-5515ab706ec1/sami-parliament-report-to-ilo-on-c-169.pdf
- Beaivi / Máttaráhkká / Sáráhkká reference summaries (regional gender
  of sun; daughters Western-only), cross-checked against the above:
  https://en.wikipedia.org/wiki/Beaivi · https://en.wikipedia.org/wiki/Madderakka
- Aurora terminology/respect traditions (guovssahasat, quiet/respect,
  regional variation): https://www.historytoday.com/archive/feature/understanding-northern-lights ·
  https://www.afar.com/magazine/what-the-northern-lights-mean-to-different-cultures

Background reading behind the exclusion rules: Rydving, *The End of
Drum-Time* (1993); Bäckman & Hultkrantz (eds.), *Saami Pre-Christian
Religion* (1985); Leeming, *European Mythology* (OUP, 2003) pp.133–141;
Turi, *Muitalus sámiid birra* (1910). Early missionary sources
(Schefferus 1673, Skanke/Kildal 1720s, Ganander 1789) are biased
suppression-era records and were not treated as neutral canon.
