# Aether Duel — Caucasus Expansion (Nart Sagas + Amirani)

Module: `game/src/myth-caucasus.js` (plain script, `window.AD.MYTH_CAUCASUS`
in browser / `module.exports` in Node, same contract as
`myth-norse-egypt-japan.js`). Exports: `FACTIONS`, `VOICES`, `CARDS`,
`byId`, `FUSIONS`, `ARENAS`, `ARENA_LIST`, `ART_SPECS`, `MODEL_SPECS`,
`buildModel`, `registerModels`, balance helpers, `validate()` → `[]`
(verified by importing in Node; all 8 `buildModel` outputs also built and
idled under the repo's vendored Three.js r160).

**Roster: 8 cards — Common 2 · Rare 2 · Epic 2 · Legendary 2;
6 Units + 1 Spell + 1 Artefact** (spell/artefact in the Rare slots).
Faction identity: **tempered endurance** — steel skin, shields, HP buffs,
enrage and root; slow, hard to kill, weak to being out-tempo'd early.
Rarity is deck frequency, not lore rank.

## Research first: canonical forms and variants

The Nart sagas are an **oral corpus, not one canon book**: North Caucasus
tales told in distinct Ossetian, Circassian (Adyghe/Kabardian), Abkhaz/
Abaza, Karachay-Balkar and (to a lesser extent) Chechen-Ingush versions,
with real differences between them (e.g. three rival clans in Ossetian
versions, absent in Circassian; Abkhaz Narts as Satanaya's hundred sons).
Card names use the widely cited forms; variant-specific details below are
flagged as variant, never universal. Amirani is the South Caucasus
(Georgian) addition, per the "Nart sagas etc." brief.

| Card | Canonical form(s) | What the research fixes in the design |
|---|---|---|
| Syrdon | Ossetian Сырдон; trickster, compared by Dumézil to Loki; largely Ossetian-corpus figure | Small, sly, lane-slip trickery (`moveOnce`); a trickster, **not** a demon — no horns in art/3D |
| Uaig | Ossetian уæйыг, the giants who oppose the Narts (e.g. the "Crooked giant" Batraz avenges) | Generic giant adversary, normal two-eyed anatomy — no invented one-eye; enrage brute |
| Api Sosruko (spell) | Circassian cycle: Sosruko (with Satanaya) steals/recovers **fire from a giant** for the freezing Narts; routinely compared to Prometheus | Spell is a *carried firebrand*, not a fireball: lane damage + buff to the lane that receives the fire |
| Uatsamonga (artefact) | Ossetian Уацамонгæ / Nartamongæ; the truth-testing cup/ladle at the Nart feast — it rises to / can be drained by the truthful, stays or overflows for liars; the Atsamonga notice describes a **seven-division ladle**, sworn upon | Artefact = the cup itself, seven notches in art/3D, floating/rising on its own; passive HP = the feast honouring the true |
| Satanaya | Adyghe Сэтэнай *Setenaj*, Ossetian Сатана *Satana*; mother/matriarch of the Narts, wise counsellor, fertility figure; credited with inventing beer; holds the truth-cup at feasts | Epic support: heal + draw (counsel/provision), dignified matriarch holding the cup — **not** a witch caricature, no cauldron/pointed hat |
| Amirani | Georgian ამირანი; culture hero of the *Amiraniani*, son of hunting goddess Dali (Svan telling), kills devi/dragon, defies God, chained in a Caucasus mountain with his dog **Q'ursha**; location varies (Kazbek in Khevi, Elbrus, Khvamli) | Epic root + enrage (chain + straining); art/3D must show chain + stake + black dog; no organ-eating eagle (dignity), dog unwinged |
| Sosruko | Adyghe/Kabardian *Sosruquo/Sausyryqo*, Ossetian **Soslan**, Abkhaz *Sasryqua*; born from **stone**, tempered by smith Tlepsh/Kurdalægon, steel-skinned, **smallest of the Narts**, fire-bringer; Circassian variant: vulnerable at the **knees** where the tongs held him | Legendary but physically smallest model (heightScale 0.84), steel skin, bare knees in art/3D, firebrand + shield/burn |
| Batraz | Ossetian Батырадз *Batradz*, Circassian *Pataraz*; son of Khamyts, body of **steel**, tempered in the heavenly forge / quenched in the sea by Kurdalægon, greatest warrior/leader of the Narts; sword embodies him — in one version he can only die once it is thrown into the Black Sea; Ossetian variant: vulnerable intestines | Legendary finisher: steel body (not plate armour), oversized sword, lightning/sea-quench steam; no crown — a hero, not a king |

Deliberately **not** cards (8 slots): Tlepsh/Kurdalægon (he is the hero
power instead), Uryzmag, Khamyts, Dali, Dzerassae, Atsamaz. Armenian,
Azerbaijani and Dagestani traditions are not represented in this roster —
see Limits.

## Roster & balance

Formula (blueprint): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio **0.90–1.10**. Recomputed from
the module, not copied:

| Card | Rarity/Type | Cost | ATK/HP | effectValue | Ratio | Effect |
|---|---|---|---|---|---|---|
| Syrdon | Common Unit | 2 | 2/2 | 1.0 | **0.958** | Pindah jalur sekali (`moveOnce`) |
| Uaig | Common Unit | 3 | 3/4 | 0.6 | **0.986** | Amuk +1 ATK saat terluka (`enrage`) |
| Api Sosruko | Rare Spell | 3 | — | 6.6 | **0.957** | 2 damage satu jalur, unitmu segaris +1 ATK (`spellNartFire`*) |
| Uatsamonga | Rare Artefact | 4 | — | 8.4 | **0.933** | Unit Kaukasus +1 HP (`artUatsamonga`*) |
| Satanaya | Epic Unit | 5 | 3/6 | 2.6 | **0.937** | Sembuhkan kristal 3, tarik 1 (`satanayaCounsel`*) |
| Amirani | Epic Unit | 6 | 5/7 | 2.2 | **0.970** | Kunci 1 unit musuh, +1 ATK saat terluka (`amiraniChain`*) |
| Sosruko | Legendary Unit | 7 | 6/6 | 3.6 | **0.941** | Perisai, bakar 2 satu jalur (`sosrukoFire`*) |
| Batraz | Legendary Unit | 8 | 7/7 | 3.4 | **0.920** | Perisai, 2 damage satu jalur (`batrazSword`*) |

Mean ratio **0.950**, min 0.920 (Batraz — pays for a game-ending body),
max 0.986 (Uaig — efficient common, fragile to removal). `*` = new engine
fx key the coordinator must implement; `moveOnce`/`enrage` reuse existing
keys. Keywords stay inside the controlled `KEYWORDS` vocabulary
(`validate()` checks). No AI-vs-AI sim was run for this expansion — the
formula band plus parity with the Norse/Egyptian/Japanese numbers
(commons ~0.96–0.99, legendaries ~0.92–0.94) is the balance evidence;
watch Uaig + hero-power HP stacking in the real engine sim.

## Hero power, arena, voice, fusion

- **Faction** `Caucasus` (display "Kaukasus", god Tlepsh, colour
  `#d97b4f` copper-forge). **Hero power — Tempa Tlepsh** (2 energy):
  your weakest unit +1 HP and Shield (−1 first damage); no unit → heal
  your weakest crystal 2. Tlepsh (Adyghe) / Kurdalægon (Ossetian) is the
  divine smith who tempered Sosruko and Batraz, so the power *is* the
  tempering — defensive, matching the faction identity, and weaker than
  draw/damage hero powers if the board is empty.
- **Arena — Balai Nart di Kaki Kazbek** (`kazbek`, unlock: beat the
  Caucasus faction). Palette fields match `arenas.js` exactly (cold slate
  stone, copper trim, forge-orange flames, snow wisps). Props: snow-capped
  Kazbek silhouette (Khevi variant chains Amirani there), tapered stone
  defence towers on rim rocks, low long Nart feast table behind the far
  crystals (below sightline), forge braziers, iron stake + slack chain at
  the side rim (never in a lane), ibex silhouettes. Pillars follow the
  existing rim/plinth seating rules.
- **Voices** (audio.js `{f,t}` shape): `sosruko` 147 Hz sawtooth (young,
  quick, cunning, ember crackle), `batraz` 92 Hz sawtooth (deep steel
  ring, slow), `Caucasus` 110 Hz triangle (highland, forge-warm).
- **Fusion recipes** into the existing pool (no new fusion cards):
  Titan Aether = Uaig + Amirani (minCombinedCost 7); Hydra Api =
  Sosruko + Phoenix (minCombinedCost 8); both +1 energy, same shape as
  `cards.js` FUSIONS.

## 2D art spec (per card, in `ART_SPECS`)

Paint to `assets/art/<slug>.jpg` + framed `assets/cards/<slug>.jpg`
(**neither exists yet**). Standing anti-AI-slop rules apply: one clear
subject/story moment, correct anatomy/hands/weapons, one light source,
restrained glow, painterly texture, **no baked text/letters/runes** (UI
typesets), no extra limbs/objects, inspect at full and hand size.
`artFocus` y-values are set per card for the crop. Costume is stylised
highland wool/felt (burka-like cloak, plain tunic, felt cap) — evocative,
**not** claimed period-accurate; avoid modern military gazyr cartridges.
Canonical tells that must survive painting: Syrdon hornless; Uaig
two-eyed; firebrand carried through snow (giant only a background
silhouette); Uatsamonga seven-notched and rising unaided; Satanaya a
dignified matriarch with the cup; Amirani chain + stake + black dog
Q'ursha; Sosruko small, steel-skinned, knees bare, cracked granite at his
feet; Batraz steel *body* (not armour), two-handed oversized sword, no
crown.

## 3D spec (implemented, `MODEL_SPECS` + `buildModel`)

Procedural living models in the `models.js` pattern (ellipsoid bodies,
tapered limbs, lathe dress/cloaks, tube braids/chains; no boxes), base
y=0, facing +Z, `userData.idle(t)/parts/meta`, rarity emergence scale
(Common 0.85 · Rare 1.1 · Epic 1.3 · Legendary 1.6 cinematic). Colours
match `ART_SPECS` so the emerged form matches the panel. Per card:
Syrdon lean + felt cap + dagger + fast head-turns; Uaig bulk 1.55 +
shaggy mane + plain wooden club; Api Sosruko = flickering firebrand over
a snow mound with ember particles; Uatsamonga = seven-notch ladle-cup
bobbing/tilting above a feast stone; Satanaya lathe dress, braids, head
covering, copper trim, cup extended; Amirani chain torus wraps + link
run to an iron stake + animated Q'ursha (tail wag, bob); Sosruko
heightScale 0.84, metallic steel skin, bare steel knees, firebrand +
sword; Batraz bulk 1.30 steel skin, great sword, lightning motes +
sea-quench steam particles. Verified: all 8 build under vendored Three
r160, `idle(t)` runs, mesh counts 5–50 per model.

## Integration notes & limits

- Coordinator: append `CARDS`, merge `FACTIONS`/`VOICES`, drop `kazbek`
  palette into `arenas.js` + build its props, add the 2 fusion recipes,
  implement the 6 new fx keys, paint the 8 art panels per `ART_SPECS`,
  register models via `registerModels(registry)`. Nothing in this
  expansion edits existing files.
- **Limits, honestly:** (1) No single Caucasus canon exists — this roster
  privileges the best-documented Nart core (Ossetian + Circassian) plus
  Georgian Amirani; Armenian/Azerbaijani/Dagestani material and figures
  like Dali/Uryzmag/Tlepsh-as-card are out of the 8 slots. (2) Variant
  details (Sosruko's knees, Batraz's intestines/sword-in-sea, Amirani's
  mountain, cup name/form) differ by telling; the doc flags each.
  (3) Balance is formula-verified only, no engine sim yet. (4) Art does
  not exist yet — specs only. (5) Costume is stylised, not historical
  reconstruction.

## Sources

- Nart saga overview, characters, regional differences:
  https://en.wikipedia.org/wiki/Nart_saga
- Routledge Handbook of the Caucasus, folklore chapter (Colarusso 2002;
  May et al. 2016; Satanaya, Syrdon, Batradz tempering):
  https://ebrary.net/292544/education/folklore
- Encyclopaedia Iranica, "Batradz" (Tamerlan Salbiev):
  https://www.iranicaonline.org/articles/batradz/?generate_pdf=1
- Batraz (sword, sea quench, Crooked giant):
  https://en.wikipedia.org/wiki/Batraz
- The Nart Atsamonga (Bekoev 1928 translation; seven divisions, oath,
  truth test): https://tianmu.org/good-work-library/caucasus/ossetian-nart-tales/the-nart-atsamonga
- Amirani legend, regional variants, Dali, dog, stake:
  https://maspindzeli.ge/guides/amirani-legend/ and
  https://www.allgeo.org/index.php/en/culture/amirani
- Smith figures across variants (Tlepsh/Kurdalægon/Debek/Aynarjiy),
  Sosruko stone birth: https://ayk.gov.tr/wp-content/uploads/2015/01/TAVKUL-Ufuk-SOME-TURKIC-ELEMENTS-IN-THE-CAUCASIAN-NART-EPOS.pdf
- Adige Nart tradition framing (oral corpus, no single canon):
  https://www.adige.app/culture/mythology
- Print anchor cited by the above: John Colarusso, *Nart Sagas from the
  Caucasus* (Princeton University Press, 2002).
