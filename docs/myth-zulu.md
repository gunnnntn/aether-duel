# Aether Duel — Mythology Expansion: Zulu (amaZulu)

Module: `game/src/myth-zulu.js` (plain script, `window.AD.MYTH_ZULU` /
`module.exports`, same contract as `myth-norse-egypt-japan.js`).
**8 cards: Common 2, Rare 2, Epic 2, Legendary 2 = 6 Units + 1 Spell +
1 Artefact.** Faction `Zulu`, colour `#c96f2e`, hero power, 1 arena,
voice profiles, 3 fusion recipes, per-card 2D art brief + living 3D
emergence brief (`ART_SPEC` / `MODEL_SPEC` in the module). No art assets
produced in this pass; paths follow convention
`assets/art/<slug>.jpg` + `assets/cards/<slug>.jpg`.

## Research first: what is canonical, what varies, what was excluded

Zulu traditional religion is a **living tradition**, not a dead pantheon.
Its centre is the **amadlozi** (ancestors/shades of dead kin, singular
*idlozi*, also *amathongo*), who protect descendants, warn through dreams
and illness, and mediate with the creator; homestead heads address them
with incense (*impepho*) at the *umsamo*. Above them stands a remote
creator/first ancestor — **uNkulunkulu** ("the old-old one / great-great
one"), often conflated or paired with **uMvelinqangi** ("the one who
appeared/came out first"), the sky/thunder-associated name; accounts
differ by narrator and region, and the conflation itself is part of the
record, so the game does not present one systematised "pantheon" as fact.
In the creation tradition recorded by Henry Callaway (*The Religious
System of the Amazulu*, 1868–70, from Zulu informants in their own words),
Unkulunkulu "broke off" from **uhlanga**, the primordial reed-bed, and
broke off the nations/people (and cattle) after him; he sent the chameleon
(*unwabu*) with "let not men die", it loitered eating ubukwebezane
berries, and the lizard sent later with "let men die" arrived first —
hence human mortality. He is thereafter largely withdrawn: not prayed to
directly in daily life, which is why the hero power is the ancestors'
voice, not the creator's thunder.

- **Nomkhubulwane** (also iNkosazana yeZulu, "Princess of Heaven";
  sometimes paired/conflated with Mbaba Mwana Waresa): rain, rainbow,
  agriculture/fertility, beer. The rainbow is *uthingo lwenkosazana*,
  "rainbow of the princess". Honoured especially by young women in
  planting/first-fruits contexts. Her name is glossed as one who can
  shapeshift into animal form; she has **no fixed canonical iconography**,
  so the painted young woman is an artistic interpretation (labelled in
  `ART_SPEC`), dignified and non-sexualised.
- **Inkanyamba**: Nguni (Zulu/Xhosa) storm serpent; the Xhosa word is
  glossed "snake cloud / snake in the sky" = tornado, i.e. the being and
  the weather share a name. Localised at deep pools, most famously below
  Howick Falls (KwaNogqaza, "Place of the Tall One") on the uMngeni River,
  KwaZulu-Natal; anger brings summer storms, hail, destructive wind.
  Descriptions vary: huge serpent/dragon coiling heaven-to-earth,
  horse-like head in many modern accounts, **seven-headed in the Howick
  Zulu account**. The art brief uses one horse-like crested head (to avoid
  a Hydra clone) with six fainter head-shadows in the storm cloud as the
  nod to the seven-headed variant. Only izangoma are said to approach the
  falls pool safely — the arena therefore shows the falls from a distance
  and is **not** a ritual site.
- **Impundulu**: lightning bird, *inyoni yezulu* ("bird of heaven") /
  uthekwane; wingbeats make thunder, claws shoot lightning, descends in
  thunderstorms; described as a large/man-sized bird, long beak, sharp
  claws, dazzling plumage, long thin legs. **Excluded form:** the
  shape-shifting familiar/seducer of witchcraft belief. Same exclusion for
  **Tikoloshe/Tokoloshe** and **Mamlambo-as-familiar**: in living belief
  these are *abathakathi* (witchcraft) familiars tied to real accusation
  contexts. Turning them into cute collectible monsters would be
  inaccurate and potentially harmful, so they are not cards. (Nomhoyi/
  Mamlambo as river goddess is a separate, also-variable tradition; left
  out rather than conflated with the familiar.)
- **Idlozi / ibutho / isihlangu / iklwa**: the ancestor shade as guardian
  (ancestors may visit as snakes — hence the unharmed green snake, drawn
  serene, not horror); *amabutho* age-regiments with the tall oval
  **isihlangu** oxhide shield (hide pattern identifying the regiment) and
  short **iklwa** stabbing spear popularised under Shaka. The artefact is
  the shield as crafted object; no shrine (*umsamo/isibaya*), ceremony, or
  ritual item is made into a prop. Isangoma (diviner, called by ancestors)
  vs inyanga (herbalist) is a real living distinction — neither is used
  as a unit, to avoid gamifying living practitioners.
- Orthography: isiZulu names keep their form (uNkulunkulu, Nomkhubulwane,
  Inkanyamba, Impundulu, isihlangu). Display names drop the initial vowel
  prefix only for catalogue brevity. No isiZulu sacred text, praise names
  (*izibongo*), or fake isiZulu voice lines are invented; flavour/voice
  lines are Indonesian, the game's language.
- Pronunciation (approximate, for voice direction only): Unkulunkulu
  oon-koo-loon-KOO-loo; Nomkhubulwane nom-khoo-boo-LWAH-neh (kh aspirated);
  Inkanyamba in-kan-YAHM-bah; Impundulu im-poon-DOO-loo; isihlangu
  ee-see-HLAHN-goo (hl is a lateral fricative — approximate, do not fake).

## Roster & balance

Formula (blueprint): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio **0.90–1.10**. Recomputed by
`validate()` in the module (returns `[]`, verified in Node).

| Card | Rarity/Type | Cost | ATK/HP | effectValue | Value | Budget | Ratio |
|---|---|---|---|---|---|---|---|
| Idlozi — Penjaga Keturunan | Common Unit | 2 | 2/3 | 0.6 | 5.0 | 4.8 | **1.042** |
| Ibutho Muda — Perisai dan Iklwa | Common Unit | 2 | 3/2 | 0.4 | 5.0 | 4.8 | **1.042** |
| Impundulu — Burung Langit | Rare Unit | 4 | 4/4 | 1.6 | 8.8 | 9.0 | **0.978** |
| Uthingo Lwenkosazana — Pelangi Putri Langit | Rare Spell | 3 | 0/0 | 6.8 | 6.8 | 6.9 | **0.986** |
| Inkanyamba — Ular Awan Tornado | Epic Unit | 6 | 5/7 | 2.2 | 12.8 | 13.2 | **0.970** |
| Isihlangu — Perisai Kulit Sapi Agung | Epic Artefact | 4 | 0/0 | 8.5 | 8.5 | 9.0 | **0.944** |
| Nomkhubulwane — Putri Langit, Ibu Hujan | Legendary Unit | 7 | 4/7 | 4.8 | 14.4 | 15.3 | **0.941** |
| Unkulunkulu — Yang Tertua, dari Rumpun Alang | Legendary Unit | 8 | 6/8 | 4.0 | 16.4 | 17.4 | **0.943** |

Mean ratio **0.981**; commons efficient-but-fragile at the top of the band,
legendaries ~0.94 paying for game-shaping effects — same shape as the
43-card catalogue (mean 0.955, commons 1.04–1.06, legendaries 0.92–0.94).
Identity: **guard + rain + storm** — ancestor/shield protection, heal/buff
rain, one pull/storm unit; no direct-damage nuke, so it does not steal
Olympus's lane, and revive is single-target Epic-only (not Underworld's
cheap-recursion lane).

Effects (`fx`): existing keys reused — `shield`, `firstStrike`. New keys
needing engine work, with interim fallback: `impunduluStrike`
(flying + 1 lightning on arrival → fallback `griffin`), `spellUthingo`
(heal crystal 3 + lane +1 HP → fallback `freyaBless`-style), `artIsihlangu`
(Zulu units enter shielded → fallback `artAegis`), `inkanyambaPull`
(pull + 1 damage → fallback `pull`), `nomkhubulwaneRain` (heal 3 + lane
+1 ATK → fallback `tritonBuff`+heal), `unkulunkuluOrigin` (revive your
fallen Epic → fallback `reviveEpic`).

## Hero power, arena, voice, fusion

- **Hero power — Suara Amadlozi** (2 energy, 1×/turn): weakest friendly
  unit gains Shield (−1 first damage) and weakest crystal heals 1; no
  unit → weakest crystal heals 2. Ancestors mediate; the creator stays
  remote, per tradition.
- **Arena — Rumpun Alang Uhlanga** (unlock: beat Zulu faction): dawn
  reed-bed below escarpment hills, distant waterfall + plunge pool behind
  opponent crystals, faint rainbow, Nguni hide-pattern pillar bands,
  amber braziers. Palette fields match `arenas.js` exactly; pillars on
  the rim following lanes, plinths sunk, nothing in a lane or before a
  crystal. Visual only, no balance effect.
- **Voice**: `VOICES` profiles for both legendaries + Inkanyamba/Impundulu
  + faction fallback (`{f,t}` audio.js shape). Unkulunkulu = quiet elder
  over reed wind, **no thunder** (thunder belongs to the uMvelinqangi
  conflation, deliberately not used); Nomkhubulwane = clear young voice
  over soft rain.
- **Fusion recipes** (into existing pool, +1 energy): Naga Aether =
  Inkanyamba + Impundulu (storm pair); Ksatria Eclipse = Idlozi + Charon
  (ancestor guardian + ferryman); Griffin Badai = Impundulu + Pegasus.

## 2D + 3D spec (summary; full briefs in module)

2D: one clear subject/story moment per card, correct anatomy/hands, one
light source, restrained glow/saturation, painterly texture, no baked
text — per blueprint anti-AI-slop rules. Human figures are specific,
dignified Black South African people; beadwork/regalia checked against
museum/photo reference before production, simplified where unsure rather
than inventing sacred detail. 3D: every card emerges alive from its card
matching the painting (same figure, pose language, colours, weapon);
common simple (0.85), rare clear (1.1), epic dramatic (1.3), legendary
cinematic (1.6, zoom-shake); spell = rainbow-rain manifestation,
artefact = shield object manifestation. Human 3D figures must be properly
modelled (body/hands/face) — this pass ships `MODEL_SPEC` briefs
(build/idle/attack/death per card), not a procedural builder, precisely so
no boxy placeholder people ship.

## Sources

- Henry Callaway, *The Religious System of the Amazulu* (1868–70) —
  primary record: Unkulunkulu breaks off from Uthlanga, chameleon/lizard
  messages, amatongo, diviners/healers. Public domain text via
  archive.org (`ReligiousSystemOfTheAmazulu`) and tianmu.org edition.
- Encyclopedia.com, "Zulu Religion" — amadlozi as protectors/mediators,
  isangoma vs inyanga, uMvelinqangi reed-bed emergence + chameleon/lizard.
  https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/zulu-religion
- Wikipedia, "Zulu traditional religion" (accessed for this pass) —
  uNkulunkulu/uMvelinqangi/uMenzi variation, Nomkhubulwane (rainbow,
  agriculture, rain, beer), Nomhoyi/Mamlambo river goddess.
  https://en.wikipedia.org/wiki/Zulu_traditional_religion
- Wikipedia, "Inkanyamba" — Howick Falls/uMngeni localisation, tornado
  "snake cloud" etymology, seven-headed Howick account, storm/hail anger.
  https://en.wikipedia.org/wiki/Inkanyamba
- Imithi Yesintu, "Impundulu – Lightning bird" — inyoni yezulu/uthekwane,
  thunder wingbeats, lightning claws, familiar-form distinction (basis
  for the exclusion). https://imithiyesintu.co.za/impundulu-lightning-bird/
- Heritage Tours and Safaris, "Zulu Religion" — amadlozi/abaphansi,
  umsamo, ancestor-as-snake visits, Nomkhubulwane shapeshifter gloss.
  https://www.heritagetoursandsafaris.com/zulu-religion/

## Limits / honest caveats

- Oral tradition varies by clan, region, and narrator; early written
  sources are missionary-ethnographers (Callaway, Bryant, Stuart) with
  their own framing. This roster follows the best-attested mainstream
  accounts and flags variation instead of presenting a fixed pantheon.
  A Zulu cultural consultant should review art + names before release.
- No balance simulation run for this faction alone (8 cards is a
  catalogue slice, not a 24-card deck); ratios are formula-checked only.
  Watch Isihlangu + hero-power shield stacking in engine sim — if Zulu
  lands >55%, first lever is hero heal 1→0, not unit stats.
- 6 new `fx` keys need engine implementation (fallbacks listed above);
  art assets and 3D models are briefed, not produced, in this pass.
