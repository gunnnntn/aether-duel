# Aether Duel — Mythology Expansion QA Checklist

QA system for every mythology added beyond the Greek base catalogue
(43 cards: Olympus/Sea/Underworld/Fusion). Standards source:
`~/workspace/makefun/100-SARAN-STANDAR-GAME.md` (Gun's 100 standards,
cited below as Gun #n) + locked rules in `BLUEPRINT.md` (balance formula,
anti-AI-slop art rules, every card emerges as a living 3D form, rarity
tiers, arena pillar seating).

Automation: `game/src/mythology-qa.js` (see §10). This checklist covers
what automation cannot prove: visual identity, art quality, model
realism, respectful treatment, game feel. **A green script is necessary,
never sufficient.** Manual verdicts are recorded per card (§11); an
unchecked box is a FAIL, not a SKIP, at phase exit.

Severity: **P0 blocker** = phase cannot exit (wrong identity, broken
registry, ratio out of band, disrespectful depiction, crash/illegal move,
UI overlap hiding info). **P1** = must fix before release, may pass an
intermediate phase with a logged defect + owner. **P2** = polish.
Waivers: only Gun or the coordinator, written in the defect log with
reason + expiry phase; a waived P0 still blocks release.

---

## 1. Gun 100 standards — applicability map

| Gun # | Standard group | Where checked |
|---|---|---|
| 1–16 | Anatomy, hands/feet, face, hair, materials, wings/tentacles/tail, weapons held right | §4 art, §5 model |
| 17–20 | One light direction, contact shadow, restrained saturation/glow | §4, §5 |
| 21 | 3D model = 2D artwork | §3 triple comparison (core gate) |
| 22–24 | No extra limbs, nothing floating, no clipping | §3, §4, §5, model-metrics gate |
| 25–33 | Architecture/zone logic (pillars seated, arena readable, landmark identity) | §5 arena rows |
| 34–48 | Visual hierarchy, palette, contrast, ≤2 fonts, spacing, **UI no overlap**, touch targets, rarity shape+colour, icons, ornaments don't hide info, one world style | §7 |
| 49 | Style preview before full build | Phase 1 (§9) |
| 50–60 | Core loop ≤1 min, tutorial, difficulty curve, meaningful choices, game feel, progression/unlocks, non-repetitive content, fair adaptive AI, understandable loss, replayability | §6, §9 playtest |
| 61–62 | No final placeholder, unique identity | §4 (placeholder art), §2 (identity anchors) |
| 63–67 | Breathing/blinking, hair/cloth/wing motion, attack weight, hit reaction, legendary/fusion arrival spectacle | §5 |
| 68–74 | Weather/lane effects, living ambience, opponent personality, natural dialogue, fitting sound, music vs SFX, volume/mute | §6, §9 |
| 75–76 | Camera never clips walls, focuses the important action | §5, §7 |
| 77–82 | Fast loading, stable FPS, quality modes, LOD, instancing, no memory leak | §8 |
| 83–90 | Autosave, save backup/export, no total freeze on error, pause/resume, useful settings, touch/mouse/keyboard, clear offline, sane file size | §8, §9 |
| 91–92 | Weak-phone test, narrow-screen test | §7, §8 |
| 93–94 | Balance simulation, full playtest | §6, §9 |
| 95–97 | Screenshots from many positions, model close-up QA, automated placement QA | §3, §5, §10 |
| 98–99 | Fix automatically if ugly, add detail if lacking | Defect loop §11 |
| 100 | Commit + push each result | Coordinator/release only; QA agents do not commit |

---

## 2. Research sheet completeness (before any art or model work)

Gun's research rule: a figure is researched **before** its art and model
are finalised. No sheet → no art sign-off, no model sign-off (P0).

Per figure, one sheet (in the module's `RESEARCH` export or a linked
`docs/myth-<name>.md`; automation validates the export shape):

- [ ] `form` — canonical form in one paragraph: who/what, tradition,
      period, region; deity/hero/creature/artefact/spell nature.
- [ ] `head` — head/face: count of heads, horns/antlers/crown/headdress,
      ears, eyes, hair/beard structure (Gun #3, #4).
- [ ] `body` — torso/build/posture; human, animal, hybrid split point.
- [ ] `limbs` — exact arm/leg/wing/tentacle/tail count and placement
      (Gun #12–14, #22). "Many" is not a count; write the number or the
      documented range and the number chosen for the game.
- [ ] `clothing` — garments, armour, jewellery; what is worn vs carried;
      period/region correctness (Gun #8, #9).
- [ ] `weapons` — named weapon/object, how it is held/worn (Gun #15, #16).
- [ ] `symbols` — identifying symbols/animals/plants/colours of office.
- [ ] `colours` — canonical palette (skin, hair, garment, symbol).
- [ ] `variants` — known variants across sources/regions/eras, **and
      which variant this game uses** (mixing variants silently = P1).
- [ ] `limits` — respectful-treatment limits (§8 of this doc): sacred,
      funerary, gender, living-tradition constraints.
- [ ] `mustNotChange` — identity anchors: the 3–6 traits without which
      it is no longer this figure (used verbatim in §3 scoring).
- [ ] `sources` — citations. Hierarchy: primary texts/translations and
      museum/encyclopaedia references first, scholarly secondary second,
      general web last. No source = sheet is an opinion (P1; P0 for
      living traditions, §8).
- [ ] Name spelling + diacritics verified (e.g. Cú Chulainn, Gáe Bolg,
      Perkūnas, Tāne-mahuta); slug is the ASCII kebab-case form; display
      name keeps correct diacritics.
- [ ] Invented content labelled invented: cross-mythology fusions,
      generic units (druid, navigator, priest) and game-only epithets
      must not be presented as canonical figures (P0 if mislabelled).
- [ ] Rarity is deck frequency, not lore rank — sheet notes if a major
      deity sits at Epic/Common for balance, so reviewers don't "fix" it.
- [ ] Effect/flavour text matches the researched role (a judgement
      deity does not get a joke effect; a trickster may).

Automation: `validateResearchSheets` (fields present/non-empty, thin
sheet + missing sources warned). It cannot judge correctness — a human
spot-checks at least the legendary sheets against sources.

---

## 3. Triple comparison: 2D art vs 3D model vs canonical form

The core identity gate (Gun #21, #95, #96). For **every** card, assemble
one comparison sheet and score it. No sheet, no sign-off.

Sheet contents (same card, side by side):

1. Framed card at full size (420×600) **and** at hand size in a 5-card hand.
2. Raw art panel (`assets/art/<slug>.jpg`) uncropped.
3. 3D model: front, three-quarter, side, back; close-ups of face,
   hands/weapon grip, and the signature feature (wings, heads, tail).
4. Model in its lane slot at gameplay camera distance, next to a common
   and a legendary for scale; contact shadow/base visible.
5. The research sheet's `mustNotChange` anchors printed on the sheet.

Scoring — each anchor 0 (wrong/absent), 1 (present but weak/ambiguous),
2 (clearly correct), scored separately for art and model:

- [ ] Head/face identity (count, headdress, hair) matches canonical.
- [ ] Body plan + limb/wing/tail count matches canonical (Gun #22).
- [ ] Weapon/object correct and held/worn correctly (Gun #15, #16).
- [ ] Clothing/armour + symbols correct; no borrowed symbols from
      another mythology (cross-contamination = P0).
- [ ] Colours match sheet palette in both art and model; model colours
      match the art panel (not a different painting of the same figure).
- [ ] Pose language: model reads as the same character/moment as the
      art, not a generic mannequin with the right hat.
- [ ] Scale by rarity: common small/simple, rare clear, epic large,
      legendary/fusion full cinematic presence; spell/artefact manifests
      as a 3D effect/object, never a flat card or cutout.
- [ ] Silhouette readable at lane distance and hand size (Gun #34, #35).

Pass: no anchor at 0, average ≥1.5, and art-vs-model anchor scores
differ by ≤1 each. Any 0 on head count, limb count, weapon, or a sacred
symbol = P0 regenerate/rebuild, not a tweak. Record scores in §11.

Known failure modes from the Greek set (check explicitly): framing crop
chopping the subject (verify `artFocus` crop shows head + signature
feature), head-only portraits where the model needs a body, back/profile
art hiding the face the model must invent, two different paintings of
one figure (model matches the shipped `art` panel).

---

## 4. Art anti-slop QA (2D)

Per BLUEPRINT anti-AI-slop rules + Gun #1–24, #45–49, #61. Inspect every
panel at full size **and** hand size; bulk-accepting a contact sheet
without opening suspects is a QA failure.

- [ ] One clear subject, one story moment; no generic epic mush.
- [ ] Anatomy correct: hands/fingers (count them), face, joints,
      creature limbs; no extra/fused limbs or objects (P0).
- [ ] Weapon grip, bowstring, shield strap physically plausible.
- [ ] One believable light source; shadows/highlights agree; contact
      grounding where the figure meets ground/water (Gun #17, #18).
- [ ] Saturation restrained, glow restrained, painterly texture visible;
      no plastic skin, no over-smoothed AI sheen (Gun #7, #19, #20).
- [ ] Materials differ: skin ≠ cloth ≠ armour ≠ stone ≠ scale/feather
      (Gun #8–11); wings have bone + membrane/feather structure (#12).
- [ ] Composition varies across the set (pose, angle, background) while
      style stays one world (Gun #48); not the same centred hero pose
      on every card; no engagement-bait absurdity.
- [ ] No baked text/numbers/runes-as-gibberish in the painting; all
      text is UI-typeset (P0 for garbled lettering). Sacred text is
      never decorative filler (§8).
- [ ] Frame: rarity by shape **and** colour (Gun #45), ornaments never
      cover art subject, cost, ATK/HP, or effect text (Gun #47).
- [ ] Crop: `artFocus` focal point keeps head + signature feature in
      the card window; verified on the framed card, not assumed.
- [ ] Set-level: faction palette/identity distinguishable at a glance;
      no two cards in a mythology share near-identical composition;
      legendaries visually outrank commons without glow spam.
- [ ] No placeholder/flat-fill panels (Gun #61); file-size gate in §10
      flags suspects, human confirms.
- [ ] Regeneration log: rejected panels + reason kept, so the same
      defect is not re-accepted in the next batch (Gun #98).

---

## 5. Model realism + arena QA (3D)

Gun #1–24, #63–67, #75–76, #96. Procedural models are judged as real
3D forms occupying the arena — not flat art, not rectangular cutouts,
not card effects.

Per model, close-up inspection (front/three-quarter/side/back + face,
hands, weapon):

- [ ] Shaped forms only: no crude box/sphere primitives standing in for
      bodies, heads, or limbs (Gun #2). `BoxGeometry` parts are flagged
      by automation; each survivor needs a written justification (real
      tablet/plinth/book) plus shaped detail.
- [ ] Humanoid anatomy: proportions, muscle taper (not cylinders with
      sphere joints), face features, hair/beard structure, fingers where
      scale allows, feet/footwear (Gun #1–6).
- [ ] Creature anatomy: wing bones/feathers, tentacle taper + curl,
      tail follows body, scale/feather/fur structure suggested by form
      and material, not flat colour (Gun #11–14).
- [ ] Materials: skin not plastic; cloth folds/drape; metal vs leather
      vs stone vs wood distinct roughness/colour (Gun #7–10).
- [ ] Seated on the lane: base at y=0, contact shadow/AO, no floating,
      no sinking, no clipping into lane, crystal, or neighbour slot
      (Gun #18, #23, #24). Automation flags |minY| outliers; water/
      serpent bodies sitting in a surface need a lane screenshot verdict.
- [ ] Alive idle: breathing/bob, blink or head turn where applicable,
      hair/cloth/wing/tentacle/tail secondary motion, restrained
      particles (Gun #63, #64). A statue fails even if pretty.
- [ ] Actions: summon emergence from the card, attack with weight and
      anticipation, hit reaction, death/dissolve, victory pose;
      legendary + fusion arrival is a special cinematic (card rise,
      aether burst, camera zoom/shake, sound) (Gun #65–67).
- [ ] Camera: emergence/arrival framing never clips arena geometry or
      loses the subject; lane view keeps all 3 lanes + crystals readable
      (Gun #75, #76).
- [ ] Budget: mesh/triangle counts inside §8 budgets (automation).

Arena per mythology (Gun #25–33 translated): pillars symmetrical,
following lanes/rim, plinth seated into floor, capital finished, same
material/weathering as floor, never blocking a lane or crystal, right
side inspected full-size (historical weak side). Landmark (pyramid,
torii, rainbow bridge…) recognisable but behind play space; arena
changes visuals + cosmetic lane flavour only, never balance; unlock
condition stated and reachable.

---

## 6. Balance simulation gates

Formula (locked): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, **every card ratio 0.90–1.10** (P0 outside;
automation recomputes, never trusts a module's own validate()).

Registry shape per mythology (locked patterns; deviations need a
documented reason): 8-card set = Common 2 / Rare 2 / Epic 2 /
Legendary 2 with ≥1 spell/artefact; 10-card set = 2/3/3/2 with
8 units + 1 spell + 1 artefact. Cross-mythology fusions are extra and
labelled invented. Hero power cost 2, once per turn, comparable power
to the Greek three; every new `fx` key is implemented in the engine or
explicitly mapped to an existing fx — an unimplemented fx is a P0 at
integration, however good the card reads.

Simulation gates (real engine + AI, `game/sim.mjs` pattern — a crude
stand-in sim must never be used to retune stats; see
`docs/catalogue-balance.md` for the artefact-assumption lesson):

- [ ] Pairing matrix: each new faction vs each Greek faction, vs each
      other new faction in the same release, and mirror matches.
      Alternating first player; AI personalities drawn independently
      per side so personality advantage can't masquerade as imbalance.
- [ ] ≥1,000 games/pairing for a final verdict (500 = provisional,
      <500 = no verdict). Win rate **45–55%**; 42.5–45 / 55–57.5 =
      rerun larger before tuning; outside that = P0 rebalance.
      95% CI crossing the gate edge = inconclusive, not balanced.
- [ ] First-player win rate 45–55% (P0 outside 40–60%).
- [ ] Duration: average 10–16 rounds ≈ 7–15 minutes; boss/legendary
      matchups may run longer, commons-only drafts must not stall.
- [ ] Zero illegal AI actions, zero crashes, zero unfinished games;
      every AI action audited against legal moves.
- [ ] Fusion + legendary arrivals actually occur at a sane rate
      (neither never nor every game); hero powers used by AI.
- [ ] Per-card watchlist read with selection bias in mind: expensive
      cards show inflated win rates because they are played from ahead;
      judge by cost band + ratio + play rate, not raw win % alone.
- [ ] Lane effects (Api/Es/Badai) do not systematically favour one
      mythology's identity (e.g. freeze faction + Es lane stacking).
- [ ] Difficulty tiers still ordered (easy < normal < hard < boss in
      mirror matches); new faction is playable at every tier (Gun #52).
- [ ] Tuning levers in order: effectValue honesty → spell/hero numbers
      → unit stats → cost. One lever per iteration, same seed set,
      rerun the full matrix; record before/after (Gun #93, #98).
- [ ] Loss is understandable: post-game, the losing side's cause
      (lane collapse, fusion, hero power) is visible in the replay/log
      (Gun #59); comeback (Last Stand) triggers correctly.

Automation: `balanceGate(rows)` enforces band/sample/CI/duration/
illegal/crash rules on sim output rows.

---

## 7. UI overlap + readability QA

Gun #34–48, #88, #92. Test every screen (menu, draft, battle, album,
result) at 1280×720, 800×600 (narrow), 390×844 and 360×640 (phones),
with the longest mythology names in the set on screen.

- [ ] No overlapping UI elements; ornaments/particles never cover cost,
      ATK/HP, effect text, lane labels, crystal HP, or buttons (P0).
      Automation: feed `getBoundingClientRect` rows to
      `validateUiRects` per viewport; same-layer/interactive overlaps
      and viewport overflow are errors.
- [ ] Touch targets ≥44px, button feedback visible on press/hover/
      disabled (Gun #43, #44); hand of 5 flat 2D cards facing screen,
      selected card unmistakable, playable vs unplayable obvious.
- [ ] Text contrast ≥4.5:1 body / ≥3:1 large (automation:
      `validateContrast`); ≤2 fonts; important numbers large (Gun #37–39);
      spacing/alignment on a consistent grid (#40, #41).
- [ ] Long names/effects fit without truncation hiding meaning:
      test the set's longest (e.g. Manusia Kalajengking, Banjir
      Utnapishtim, Jormungandr) + diacritics rendering in both fonts.
      Automation warns on name >22 / effect >64 / flavour >150 chars.
- [ ] Rarity readable by shape + colour, not colour alone (#45);
      faction identity by icon + colour, icons consistent (#46).
- [ ] One focus per screen (#35); legendary/fusion arrival UI does not
      bury the board state the player must answer next.
- [ ] Input parity: touch, mouse, keyboard paths for play/end-turn/
      pause (Gun #88); no hover-only essential information.

---

## 8. Performance + robustness gates

Gun #77–92. Budgets are provisional ceilings calibrated on measured
expansion models (2026-12-21: per-model averages 19–49 meshes / 6–20k
triangles across modules; a full board is 12 units) — tighten with
real-device data, never loosen silently.

| Metric | Target | Fail |
|---|---|---|
| FPS (weak phone, full board + arrival) | ≥50 | <30 |
| p95 frame time | ≤20 ms | >33 ms |
| Load to interactive | ≤3 s | >5 s |
| Draw calls (full board) | ≤450 | >800 |
| Scene triangles | ≤750k | >1.5M |
| Meshes / model | ≤60 warn | >90 |
| Triangles / model | ≤25k warn | >40k |
| Texture memory | ≤64 MB | >128 MB |
| Bundle size | ≤25 MB | >50 MB |
| Memory growth / game (10-game soak) | ≤2 MB | >10 MB |
| Longest main-thread task | ≤100 ms | >250 ms |

- [ ] Weak-phone test on a real low-end device or throttled profile
      (Gun #91); quality mode + LOD actually reduce load (#79, #80);
      particles/ambient instanced or pooled (#81).
- [ ] Art weight: raw + framed panels per card sane (Greek set ≈55 KB
      average per file); total expansion download stated before release.
- [ ] Autosave mid-duel + restore exact board; save backup/export;
      corrupted save fails soft to menu, never total freeze (Gun #83–85).
- [ ] Pause/resume, settings (volume/mute #74, quality, speed) work
      mid-arrival-animation; offline state is explicit (Gun #86–89).
- [ ] Console clean: zero errors/pageerrors through a full duel
      including fusion + legendary arrival + spell + artefact.

Automation: `performanceGate(metrics)` judges supplied metrics and
reports unmeasured ones as warnings — unmeasured is not passed.

---

## 9. Respectful-treatment review

Separate sign-off from art quality; a beautiful but disrespectful card
fails (P0). Reviewer is not the card's author where possible.

- [ ] Living traditions (e.g. Japanese kami/Shinto, Polynesian, Māori,
      Aboriginal Australian, Native American, Sámi, Yoruba, Hindu,
      Thai, Tibetan, Nusantara/Papuan material): dignified generic or
      well-documented forms only; no sacred/closed symbols, ceremonial
      regalia, tattoo/moko patterns, or ritual objects used as
      decoration; module flags like
      `CONSULTATION_REQUIRED_BEFORE_RELEASE` keep the gate open until
      consultation/second review is documented.
- [ ] No caricature: no exaggerated ethnic features, joke accents in
      flavour/dialogue, or "primitive/tribal" framing; skin tones and
      features match the tradition's own depictions, not a default.
- [ ] Deities/kami/ancestors are dignified: no mockery, no sexualised
      redesign, no chibi-fication of funerary/judgement figures;
      death/afterlife figures keep their role (judge, guide, guardian).
- [ ] Gender: female figures not reduced to allure where the source
      gives them office/power; male figures not stripped of documented
      softness/beauty where that is canonical.
- [ ] Sacred text/names: never gibberish decoration, never on floors/
      disposable objects, never as a spell "glyph" filler.
- [ ] Violence framing: effects describe contest/warding/banishing
      where the tradition forbids killing the being; flavour does not
      celebrate desecration.
- [ ] Cross-mythology fusions labelled invented in album/flavour;
      no fusion that merges two sacred figures into a mockery.
- [ ] Names/language: correct spelling/diacritics, epithets translated
      respectfully; Indonesian flavour text natural, not machine-literal
      (Gun #71).
- [ ] Escalation: any doubt → coordinator → Gun, with the research
      sheet + sources attached; "other games do it" is not evidence.

---

## 10. Automation — `game/src/mythology-qa.js`

Plain script, no dependencies: `window.AD.MythQA` in browser,
`module.exports` under Node. It imports nothing; callers pass
registries/evidence in, so it audits any present/future module.

```bash
cd game
node src/mythology-qa.js --self-test   # 14 fixture cases, gates must fire
node src/mythology-qa.js               # audit every src/myth-*.js module
```

CLI audit per module: registry validation (required fields, slug format,
duplicate slugs, collisions vs the 43-card base, rarity/type/keyword
vocab, cost/stat sanity, **ratio band**, art paths + `artFocus`,
`legendaryArrival` consistency, long-text warnings, fusion recipes,
model-spec presence, hero power, voices, unimplemented-`fx` warnings,
locked count shapes for the Norse/Egyptian/Japanese and
Celtic/Mesopotamian/Slavic/Polynesian modules), research-sheet
completeness, art files present on disk, and model metrics by building
every model with `vendor/three.min.js` (meshes, triangles, BoxGeometry
count, base seating minY, height, idle/parts hooks). Cross-module
duplicate slugs are checked across all modules + base. One broken
module reports as an error and never crashes the audit. Exit 1 on any
ERROR; WARNING = human verdict or documented waiver required.

Programmatic gates for coordinator/browser harnesses:

```js
const QA = require('./src/mythology-qa.js');
QA.validateRegistry(cards, { factions, existingIds, knownIds, fusions,
  research, modelSpecs, factionMeta, heroPowers, voices, knownFx,
  expected });                       // counts/rarity/duplicates/ratio
QA.validateResearchSheets(cards, research);
QA.balanceGate(simRows);             // §6 gates incl. sample size + CI
QA.validateArtManifest(cards, rows); // missing/placeholder/dimensions
QA.validateModelMetrics(rows);       // §5/§8 budgets, base seating
QA.validateUiRects(rects, { viewport });   // §7 overlap/touch/overflow
QA.validateContrast(pairs);          // Gun #37
QA.performanceGate(metrics);         // §8 budgets, unmeasured reported
QA.phaseGate('art', evidence);       // §11 phase evidence
QA.runMythologyQA({ cards, registryOptions, simRows, uiRects, ... });
QA.formatReport(title, result);
```

Automation limits (state them in every report): it cannot judge
canonical correctness, art slop, model beauty, respectful treatment,
or game feel. Those verdicts come from §2–§9 sign-offs with screenshot
evidence (Gun #95: `screenshots/myth-<slug>-{card,closeup,lane}.jpg`,
plus per-mythology contact sheets).

### Baseline snapshot — 2026-12-21 03:17 WIB (modules still landing)

`node src/mythology-qa.js` over 43 `myth-*.js` files / 413 expansion
cards: **FAIL — 790 errors, 590 warnings**, dominated by in-flight work,
not final defects: 678 missing art/card files (most modules' art not
yet generated; only the Greek-adjacent sets are complete), 89 research
errors (sheets absent or fields empty in some modules), 1 module not
loading (mid-write), cross-module duplicate slugs
`taniwha, mere-pounamu, tangaroa, maui, garuda` (Polynesian overlap
between modules — coordinator must assign ownership), 9 modules with
model-metric failures (floating/sunk bases, one 159-mesh artefact).
Ratio band: 0 errors at snapshot. Registry sections: 39 pass / 3 fail.
Numbers move as agents land work — rerun before any sign-off and
quote the rerun, never this snapshot, as evidence.

---

## 11. Phase acceptance criteria

A mythology (or release batch) exits a phase only when every criterion
is evidenced. `phaseGate(phase, evidence)` mirrors these keys.

| Phase | Entry | Exit criteria (all required) |
|---|---|---|
| 0 Research | Figure list proposed | §2 sheet complete + cited per figure; variant chosen; limits written; invented content labelled; duplicate-slug check vs base + all modules clean |
| 1 Style preview | Sheets approved | Sample card + sample model shown to Gun before full build (Gun #49); palette/frame/rarity shapes locked |
| 2 Art | Style locked | §4 pass per card at full + hand size; `artFocus` verified; contact sheet reviewed; regeneration log kept |
| 3 Model | Art approved | §3 triple comparison pass per card; §5 close-up + idle/action pass; model metrics in budget; lane screenshots captured |
| 4 Integration | Models approved | CLI audit 0 errors for the module; every `fx` implemented/mapped; hero power + voices wired; autosave round-trip; console clean |
| 5 Balance | Integrated | Ratio band 100%; §6 sim matrix in 45–55% at ≥1,000/pairing; duration in target; zero illegal/crashes |
| 6 UI + performance | Balance pass | §7 overlap/contrast/narrow-screen pass at all 4 viewports; §8 budgets measured incl. weak device; unmeasured list empty |
| 7 Playtest | UI/perf pass | Full playtest (Gun #94): draft → duel → fusion → legendary → result, each new faction both sides; screenshots from many positions (#95); defects triaged, P0/P1 owned |
| 8 Release | Playtest pass | All P0 closed, P1 closed or Gun-waived in writing; respectful-treatment sign-off (§9) recorded; Gun approval; coordinator commits/pushes (Gun #100) |

Regression rule: any later change to a signed-off card (stat, art,
model, text) reopens its §3/§4/§5 rows and the §6 matrix rows it
touches. "Small tweak" is not an exemption.

### Per-card sign-off row (copy per mythology)

| Slug | Sheet §2 | Art §4 | Triple §3 (avg/min) | Model §5 | Respect §9 | Ratio | Defects | Signed |
|---|---|---|---|---|---|---|---|---|
| example-slug | ☐ | ☐ | – / – | ☐ | ☐ | 0.00 | – | – |

### Defect log entry

`[P0|P1|P2] slug-or-screen — symptom — evidence (screenshot/metric) —
owner — fix — retest result`. Fix ugly automatically, add detail where
lacking (Gun #98, #99); a defect closes only on retest evidence, never
on the fixer's assertion.
