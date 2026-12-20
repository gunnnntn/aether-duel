# Aether Duel — Basque expansion (Euskal Herria)

Module: `game/src/myth-basque.js` (plain script, `window.AD.MYTH_BASQUE`
in browser, `module.exports` under Node, same convention as
`myth-celtic-meso-slavic-poly.js`). Coordinator wires it in; this
expansion does not modify `data.js` / `cards.js` / `engine.js`.

**Roster: 8 faction cards** — Common 2 / Rare 2 / Epic 2 / Legendary 2,
including 1 Spell and 1 Artefact — **plus 2 Fusion cards** outside the
roster count (precedent: Celtic/Meso/Slavic/Poly set). Identity:
*mountain weather + protection + lane control*. Basque wins by holding
lanes (root, hail, warning aura, door-flower shield) and landing a
late storm, not by draw/revive engines — it has none, deliberately.

## Research method and honest limits

Basque mythology has no surviving scripture or fixed pantheon. The
material comes from folklore collected in the 19th–20th centuries
(Webster's *Basque Legends*, collected chiefly in the Labourd, 1877;
José Miguel de Barandiarán's decades of fieldwork, *Mitología Vasca*),
place-names, and later synthesis. Consequences applied throughout:

- **Regional variants are labelled as variants**, never merged into one
  "canonical" portrait (lamia duck feet inland vs fish tail on the
  coast; Mari red vs green dress; Herensuge seven-headed vs one-headed
  serpent; Sugaar / Maju / Sugoi names).
- **20th-century systematisation is flagged**: gathering the local
  "ladies" of Anboto, Murumendi, Aloña, Aizkorri etc. under one supreme
  goddess "Mari" with a fixed consort and Friday meetings is largely
  Barandiarán's synthesis of scattered local tales. The game uses that
  widely-known form, but the doc does not claim it is an ancient
  fixed pantheon.
- Popular web summaries were used only as cross-checks; where a detail
  rests only on them it is marked as a variant/secondary telling in
  `RESEARCH` (in the JS module, one sheet per card: form, head/body/
  limbs, clothing, weapons, symbols, colours, variants, limits,
  must-not-change).
- **Respectful limits**: Mari is not depicted as the Virgin Mary (name
  resemblance is disputed/syncretic) and not as a broom witch;
  sorginak/akelarre "witch sabbath" framing comes from Inquisition
  demonisation and is not used as imagery; Akerbeltz (black he-goat,
  protector of livestock) was considered and left out of the 8 rather
  than turned into a devil figure; eguzkilore is a living cultural
  symbol and a now-rare protected plant — shown as the real dried
  thistle, never a sunflower, with no wild-picking encouragement;
  no ikurrina flag costume, no fake Basque text baked into art.

## Roster and balance

Formula (blueprint): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio **0.90–1.10**. Every card was
benchmarked on an existing catalogue card with the same `fx`, so the
numbers are anchored, not invented. Recomputed by
`validateExpansion()` → `[]` (also checked against existing catalogue
ids for collisions: none).

| Card | Rarity / Type | Cost | ATK/HP | Eff | Value | Budget | Ratio | Benchmark |
|---|---|---|---|---|---|---|---|---|
| Lamia | Common Unit | 2 | 2/3 | 0.6 | 5.00 | 4.80 | **1.042** | = Nelayan Tombak (`esBonus`) |
| Eguzkilore | Common Artefact | 2 | 0/0 | 4.4 | 4.40 | 4.80 | **0.917** | new, weaker than Aegis (Epic, cost 4, eff 8.5, every hit) |
| Jentil | Rare Unit | 4 | 3/5 | 1.6 | 8.60 | 9.00 | **0.956** | `crystalBonus` eff = Hercules |
| Hujan Es Odei | Rare Spell | 4 | 0/0 | 8.2 | 8.20 | 9.00 | **0.911** | = Gelombang Pasang (`spellWave`) |
| Basajaun | Epic Unit | 6 | 5/7 | 1.6 | 12.20 | 13.20 | **0.924** | Hercules body, `laneAura` eff below Athena's 2.0 |
| Herensuge | Epic Unit | 6 | 5/6 | 2.6 | 12.40 | 13.20 | **0.939** | = Scylla (`multi2`) |
| Mari | Legendary Unit | 8 | 5/8 | 4.6 | 16.00 | 17.40 | **0.920** | = Kraken (`root2`) |
| Sugaar | Legendary Unit | 8 | 6/7 | 4.6 | 16.20 | 17.40 | **0.931** | = Zeus (`zeusLane`) |
| Jentil Dolmen Aether | Epic Fusion | 6 | 5/6 | 2.2 | 12.00 | 13.20 | **0.909** | fusion band (Griffin/Ksatria 0.92) |
| Badai Jumat Mari–Sugaar | Legendary Fusion | 9 | 7/9 | 3.8 | 18.00 | 19.50 | **0.923** | = Titan Aether (`titanQuake`) |

Roster mean ratio **0.942**, in line with the existing catalogue mean
0.955 and legendaries at 0.92–0.94. Commons: Lamia sits at the top of
the band like other commons (efficient, fragile); Eguzkilore is the
weakest artefact in the game by design (Common, cost 2).

**Weaknesses / counterplay (no dominant card):** both legendaries cost
8, so Basque is slow and can be rushed; no draw, revive, lifesteal or
unit heal; the only crystal reach is Jentil's `crystalBonus`; the
spell is expensive (4) and lane-bound; root effects do nothing against
an empty board. Strength is lane denial: Odei spell + Mari `root2` +
hero hail can freeze a push for a round, and Basajaun's aura makes
the lane he guards trade up.

Effect text matches the engine's actual behaviour for reused `fx`
keys (checked in `engine.js`): `spellWave` = 2 damage to the lane and
survivors are rooted 1 round; `crystalBonus` = +2 crystal damage;
`laneAura` = friendly units in the lane +1 ATK; `multi2` = attacks
2 targets; `root2` = roots the 2 strongest enemy units; `zeusLane` =
3 damage to every enemy unit in one lane; `esBonus` = +1 ATK in the
Es (middle) lane; `titanQuake` = 2 damage to all enemy units;
`enrage` = +1 ATK while wounded.

### One new fx key: `artEguzkilore`

The only engine addition needed. Spec: while Eguzkilore is the active
artefact, **once per owner's turn, the first damage instance dealt to
a friendly unit is reduced by 1 (minimum 0)**; the flag resets at the
start of the owner's turn. This is strictly weaker than Aegis
(every instance, minimum 1 through), matching Common/cost 2/eff 4.4.
Until implemented, do **not** map it to `artAegis` — that would make
a cost-2 common stronger than the Epic artefact.

## Canonical forms (summary; full sheets in `RESEARCH`)

- **Lamia** (pl. lamiak/laminak): beautiful long-haired water woman of
  rivers/springs/caves, combing her hair with a **golden comb**;
  the tell is **webbed duck/bird feet** (coastal itsaslamiak: fish
  tail). Helpful if respected, relentless if her comb is stolen.
  Not the Greek child-eating Lamia. Card: comb + webbed feet + spring.
- **Eguzkilore**: dried carline thistle (*Carlina* sp., identification
  varies by area) fixed on baserri doors as a sun-flower sign against
  night beings, storms and illness; tales say the night being must
  count its parts or mistakes it for the sun. Card: silvery thistle
  sun-disc on dark wood.
- **Jentil** (pl. jentilak): vanished race of pre-Christian giants
  credited with dolmens (*jentiletxe*), cromlechs (*jentilbaratz*),
  throwing house-sized stones peak to peak, and teaching farming/
  ironwork. A people, not a mindless monster; megalith attribution is
  folklore, not archaeology (the stones are Neolithic). The name is
  from Latin *gentilis*, so post-Roman.
- **Odei/Hodei**: storm-cloud personification / thunder agent whose
  hail ruins crops; the word slides between cloud, thunder and agent.
  No fixed human portrait — the spell shows the cloud itself.
- **Basajaun**: "Lord of the forest", huge hairy wild man, hair to
  the knees, **mismatched feet** (one normal, one round stump-like
  leaving circular prints), protector of flocks who howls warnings of
  wolves/storms; first farmer/smith/miller in tales. **Two eyes** —
  the single eye belongs to Tartalo, with whom he is often confounded.
  Wise guardian, not an ape/Bigfoot caricature.
- **Herensuge**: dragon/serpent of the legends, in the seven-headed
  telling (Webster's "Heren-Suge") demanding tribute and killed by
  heroes, or by Saint Michael in Christianised Aralar tellings.
  Card: **exactly seven countable heads**, serpent coils, cave mouth;
  no maiden victim, no saint, no huge bat wings (generic-dragon add-on).
- **Mari**: Lady of Anboto and other named peaks, sovereign of
  mountain caves who governs weather/hail, rewards honesty, punishes
  lies/theft/broken promises, and moves between cave dwellings with
  the weather following. Chosen form: **long red dress** at a
  limestone cave mouth under gathering storm (green dress, fire
  sickle/ball, burning tree, white cloud, crow/vulture, black-ram
  rider are variants). No broom, no halo, no wings.
- **Sugaar** (Maju/Sugoi): male serpent consort of Mari in the
  collected tradition; their meeting engenders storms, in one common
  version on Friday nights. Seen as a **fiery sickle of light**
  crossing between Mari's peaks. **Single head** — seven heads belong
  to Herensuge; no legs, wings not canonical.

Left out of the 8 (documented so the choice is visible): Akerbeltz
(black he-goat livestock protector), Tartalo (one-eyed giant),
Gaueko (night being), Eguzki/Ilargi (sun/moon), Ortzi/Urtzi (sky —
status as a god is disputed, single medieval reference), sorginak.
Any of these can anchor a second Basque wave without reusing forms.

## Hero power, arena, voice

- **Hero — Hujan Es Anboto** (Mari, cost 2, once/turn): 1 damage to
  all enemy units in one lane; if that lane is empty, heal your
  weakest crystal 3. Benchmarked: Zeus = 3 focused damage, Poseidon =
  1 damage to densest lane + heal 2, Hades = 0/1 token. Hail spreads
  at most 2 damage across a lane's two slots or heals 3 — comparable
  swing, never strictly better. Engine note: needs a lane target,
  like Poseidon's densest-lane logic but player-chosen.
- **Arena — Puncak Anboto Berkabut** (`ARENAS.basque`, arenas.js
  palette format): limestone grey + beech green + Mari red trim,
  mist wisps, dusk sun. Pillars follow the locked arena rules (three
  mirrored pairs + brazier pair on two-step plinths sunk into the
  floor, never in a lane or before a crystal, lanes x −4.9/0/+4.9);
  only the motif changes: rough limestone **dolmen uprights in pairs
  carrying one seated capstone slab** (never floating), eguzkilore
  medallion on the brazier pair only, beech silhouette ring and an
  empty dark cave mouth far behind the opponent crystals. Lane
  colours unchanged; arena is cosmetic, no balance effect.
- **Voices** (`VOICES`, audio.js `{f, t}` shape): Basque fallback
  147 Hz triangle; Mari 220 sine (sovereign warm alto), Sugaar 82
  sawtooth (subterranean rumble), Basajaun 98 triangle (forest howl),
  Herensuge 73 sawtooth (layered hiss), Lamia 262 sine, Jentil 87
  square (stone-deep giant).

## Fusion

- **Jentil Dolmen Aether** (Epic Fusion, invented): recipe
  `jentil + hercules`, fallback combined cost ≥ 7, +1 energy.
  Giant holding a glowing capstone overhead; `enrage`.
- **Badai Jumat Mari–Sugaar** (Legendary Fusion, invented card of a
  traditional motif): secret in-faction recipe `mari + sugaar`,
  fallback combined cost ≥ 8, +1 energy. Their meeting engenders the
  storm; `titanQuake` (2 damage to all enemy units). Dignified storm
  ring composition, no romanticised embrace. The fallback keeps a
  pure-Basque deck from being locked out if both 8-cost legendaries
  never share a lane.

## 2D art spec (`ART_SPECS` in module)

Flat 2D hand cards facing the screen, painterly, one light source,
restrained glow/saturation, correct anatomy/hands/limbs, no baked
text (UI typesets), no extra limbs/objects, inspected at full and
hand size before acceptance (blueprint anti-AI-slop rules). Per card:
Lamia combing at a spring with webbed feet visible in shallow water;
Eguzkilore thistle disc on dark door planks; Jentil low-angle
mid-throw toward a distant dolmen; Odei hail cloud over fields, no
figure; Basajaun between beeches at dusk, head raised, mismatched
feet on moss, sheep bells small in foreground; Herensuge seven necks
fanning from a cave, every head countable; Mari in red at a cave
mouth under storm; Sugaar as fire-sickle serpent between two peaks;
fusions as in `ART_SPECS`. Art files (`assets/art/<id>.jpg`,
`assets/cards/<id>.jpg`) are **not** created by this task — file
scope was the module + this doc; the spec is generation-ready and
`artFocus` is set per card for the UI crop.

## 3D spec (`MODEL_SPECS` + `buildModel(id, THREE)`)

Every card emerges alive from its card, same creature/pose language/
colours as the art spec, scale by rarity (Common 0.78, Rare 0.95,
Epic 1.18, Legendary 1.45, Fusion ×1.09; legendary + fusion cinematic
arrival). Procedural shaped forms only (lathe/ellipsoid/tube/segment,
**no BoxGeometry**), base y=0, faces +Z, `userData.idle(t)` living
idle (breathing, head turns, combing, hail fall, cloud drift, serpent
sway, storm ring), `parts` and `meta` per models.js convention.
Canonical details are modelled, not just named: Lamia's webbed feet
and golden comb, Basajaun's hair curtain and round stump left foot,
Herensuge's seven separate necks/heads, Sugaar's single head with
fire-sickle arc, Mari's red dress and cave mouth, Eguzkilore's
22-bract thistle disc on a door backing, Odei as cloud + falling hail
with no humanoid figure.

**Verification done:** `validateExpansion(existingIds)` → `[]`;
all 10 ratios recomputed in band (0.909–1.042); `buildModel` run for
all 10 cards under a stub THREE in Node (15–63 meshes each, idle
called at two times, no errors). **Not done:** no rendered screenshot
QC and no art generation (out of file scope), no engine sim — stats
are benchmark-anchored and should enter the coordinator's AI-vs-AI
sim with the other expansions before tuning.

## Integration checklist for coordinator

1. Append `CARDS` to the catalogue; merge `FACTION`/`HERO_POWERS`,
   `VOICES`, `ARENAS.basque`, `FUSIONS`.
2. Implement `artEguzkilore` (spec above) and the lane-target hero
   power; do not alias Eguzkilore to `artAegis`.
3. Generate art from `ART_SPECS` + `RESEARCH`, QC full-size and
   hand-size, apply `artFocus` as object-position.
4. Register `buildModel` for the 10 ids; screenshot-QC emergence at
   each rarity, especially Herensuge head count and Basajaun feet.

## Sources

Primary collections and scholarship first; popular summaries only as
cross-checks for variants.

- Wentworth Webster, *Basque Legends: Collected, Chiefly in the
  Labourd* (1877) — Tartaro, Heren-Suge seven-headed serpent,
  Basa-Jaun/Basa-Andre/Laminak: https://archive.org/stream/basquelegendscol00websrich/basquelegendscol00websrich_djvu.txt
- Webster, "The Heren-Suge — The Seven-Headed Serpent" (Sacred Texts
  transcription): https://archive.sacred-texts.com/neu/basque/bl/bl14.htm
- Michael Everson, "Tenacity in religion, myth, and folklore"
  (*Journal of Indo-European Studies* 17, 1989) — Mari forms, Maju/
  Sugaar fire sickle, Barandiarán citations: https://mail.evertype.com/misc/basque-jies/basque-jies.html
- Basque toponymy and mythical attribution of megaliths (jentilak,
  *jentil-etxe / jentil-harri / jentil-baratza*, Barandiarán/Azkue
  references): https://link.springer.com/article/10.1007/s12371-026-01361-z
- Basajaun (form, mismatched feet, flock protection, Tartalo
  confusion): https://en.wikipedia.org/wiki/Basajaun
- Herensuge (seven heads, Aralar/Teodosio de Goñi legend): https://en.wikipedia.org/wiki/Herensuge
- Lamia, Basque mythology (webbed duck feet, golden comb, coastal
  itsaslamiak): https://en.wikipedia.org/wiki/Lamia_(Basque_mythology)
- Odei (storm-cloud personification): https://en.wikipedia.org/wiki/Odei
- Akerbeltz (considered, left out): https://en.wikipedia.org/wiki/Akerbeltz
- Mari synthesis and cave/peak names, Barandiarán systematisation
  caveat (secondary): https://hermetism.org/encyclopedia/mari-goddess/
- Basque mythology overview, Mari/Sugaar, Urtzi controversy
  (secondary): https://nabasque.eus/mythology.html
- Eguzkilore on farmhouse doors, counting tale (Getxo tourism):
  https://www.getxo.eus/en/turismo/deapie/Amalurra
- Eguzkilore as protected plant, *Carlina acanthifolia*:
  https://turismovasco.com/en/basque-country/eguzkilore-the-protective-plant-of-the-basque-people/
- Glossary cross-checks (Eguzki, Gaueko, Ilargi, Ortzi status):
  https://lurkaia.com/en/glosario
