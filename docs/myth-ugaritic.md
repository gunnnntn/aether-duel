# Aether Duel — Mythology Expansion: Ugaritic (8 cards)

Module: `game/src/myth-ugaritic.js` (plain script, `window.AD.MYTH_UGARITIC`
in browser / `module.exports` under Node, same contract as
`myth-norse-egypt-japan.js`). This doc is the research + design record.
No other files were touched; no commit/push.

## 1. Scope: Ugaritic ≠ generic Canaanite (anti-duplication)

The parallel Canaanite set presumably covers the broad Levantine/Biblical
pantheon (Baal, Anat, Asherah, El, Mot, Yam, Astarte, Dagon…). This set is
deliberately narrower: **only the Ras Shamra tablet corpus** — the Baal
Cycle (KTU 1.1–1.6), the Rephaim texts (KTU 1.20–1.22), Aqhat (KTU 1.17)
and Ugarit's own social/military vocabulary — with Ugaritic vocalisations
(Baʿlu, ʿAnatu, ʾAṯiratu, Kôṯaru-wa-Ḫasīsu) and tablet-specific episodes
(the two *named* clubs, the palace *window*, ʿAnatu grinding Môtu).

- Slugs that could collide with a Canaanite Baal/Anat carry `-ugarit`
  (`baalu-ugarit`, `anatu-ugarit`, `maryannu-ugarit`, `rapiu-ugarit`).
- **Not cards here** (left to Canaanite): Yammu, Môtu, ʾIlu, ʿAṯtartu,
  Dagan, Šapšu, Lôtānu. They appear only as context in epithets/flavour.
- Rarity is deck frequency, not lore rank (same convention as the other
  myth modules): a lone maryannu chariot crew and one Rapiʾu ancestor are
  Common; the named gods sit Epic/Legendary.

## 2. Research: canonical forms used

- **Corpus.** Ugarit = Ras Shamra on the north Syrian coast; the Baal
  Cycle is six clay tablets (KTU 1.1–1.6), scribed by Ilimilku, in three
  movements: Baʿlu vs Yammu (Sea), the palace of Baʿlu, Baʿlu vs Môtu
  (Death). Standard translations: Mark S. Smith, *The Ugaritic Baal
  Cycle*; Nicholas Wyatt, *Religious Texts from Ugarit*; Coogan & Smith,
  *Stories from Ancient Canaan*.
- **Baʿlu Haddu** — storm/rain god, king among the gods, *rkb ʿrpt*
  "Rider/Charioteer of the Clouds", Baʿlu of Mount Ṣapān (Saphon/Zaphon,
  Jebel Aqra). Canonical image: the **Baal-with-Thunderbolt stele**
  (Louvre AO 15775, found 1932 on the Ras Shamra acropolis near the Temple
  of Baal, ~144 cm limestone): striding god, **raised club** in the right
  hand, **lightning spear point-down** in the left whose shaft sprouts
  vegetation, **horned conical helmet**, braided locks, beard, striped
  kilt, wide belt with curved dagger, standing over a **mountain-over-sea
  base**. Corrections enforced in the spec: the stele is *uninscribed*
  (identification rests on emblems) and he does **not** stand on a bull —
  the base is mountains and sea.
- **ʿAnatu** (*ʿnt*, *btlt ʿnt* "Virgin Anat") — warrior/huntress goddess,
  sword and bow, Baʿlu's sister and chief ally; the "consort/wife" claim
  is disputed, so she is not depicted as a wife. She threatens ʾIlu over
  Baʿlu's palace, searches for and buries Baʿlu, then destroys Môtu by
  cutting, winnowing, burning, grinding and scattering him (KTU 1.6).
  Winged in Ugaritic texts and Ugarit ivory tradition; the *inscribed*
  atef-crown + spear/shield images are Egyptian (e.g. BM 191), and
  Anat/Astarte figurines are hard to tell apart without inscriptions —
  hence atef crown + wings + spear/shield together, no Athena helmet, no
  gore trophies despite KTU 1.3's battle passage.
- **ʾAṯiratu** — consort of ʾIlu, "creatress/mother of the gods" (seventy
  sons), *rbt ʾaṯrt ym* "Lady Athirat of the Sea" (the *ym* = sea/day
  reading is disputed). Her decisive act is intercession: won over with
  Kôṯaru-made gifts, she persuades ʾIlu to grant Baʿlu his palace
  (KTU 1.4). Spindle-bearer; the tree-and-ibex / gold-pendant iconography
  (Ugarit/Minet el-Beida pendants, Lachish ewer "my Lady ʾElat") is a
  scholarly proposal, not a certainty — used as background motif only,
  never as a nude-figurine literalism or a biblical Asherah pole.
- **Kôṯaru-wa-Ḫasīsu** (*kṯr w ḫss*, "Skilful-and-Wise") — divine
  smith/architect. Three canonical works: the **two named clubs**
  Yagarrish ("Expeller/Chaser", strikes Yammu's shoulder/chest) and
  Ayyamarri ("Driver", strikes his head and fells him) in KTU 1.2 IV;
  gifts for ʾAṯiratu and Baʿlu's cedar/silver/gold/lapis palace on Ṣapān
  in KTU 1.4, including proposing the **window** Baʿlu first refuses,
  then thunders open to send his voice/rain through; and the bow of
  Aqhat (KTU 1.17). Workshops placed in Kaphtor and Memphis (Ḥkpt).
  No canonical portrait survives — face/dress in art is labelled
  invention, not a Hephaestus/Ptah clone.
- **Maryannu** — elite chariot-warrior class attested in Ugarit texts
  (wider Late Bronze Age institution): light spoked-wheel chariot, paired
  horses, driver + composite-bow archer, bronze scale armour.
- **Rapiʾu** (pl. Rapiʾūma, *rpʾum*) — deified royal ancestors, not
  biblical giants: invited by chariot on a three-day journey to a
  seven-day banquet at threshing floors/orchards (KTU 1.20–1.22), placed
  under Šapšu in the netherworld (KTU 1.6 VI). Hence a translucent royal
  shade with banquet cup; `reviveWeak` = the ancestor who keeps being
  invited back.

## 3. Roster & balance

Formula (blueprint): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio **0.90–1.10**. Recomputed by
`validate()` in Node — returns `[]`.

| Card | Rarity | Type | Cost | ATK/HP | EffVal | Value | Budget | Ratio | Effect (fx) |
|---|---|---|---|---|---|---|---|---|---|
| Maryannu Ugarit | Common | Unit | 2 | 3/2 | 0.4 | 5.00 | 4.80 | **1.042** | Serangan pertama +1 (`firstStrike`) |
| Rapiʾu Leluhur | Common | Unit | 2 | 2/3 | 0.6 | 5.00 | 4.80 | **1.042** | Bangkit lemah sekali (`reviveWeak`) |
| Jendela Ṣapān | Rare | Spell | 3 | – | 6.6 | 6.60 | 6.90 | **0.957** | 2 dmg satu jalur + tarik 1 (`spellSaphonWindow`*) |
| Yagarrish & Ayyamarri | Rare | Artefact | 4 | – | 8.2 | 8.20 | 9.00 | **0.911** | Unit Ugarit +1 ATK (`artYagarrish`*) |
| ʾAṯiratu | Epic | Unit | 5 | 3/6 | 2.6 | 10.40 | 11.10 | **0.937** | Heal kristal 3, unit segaris +1 HP (`athiratuIntercede`*) |
| Kôṯaru-wa-Ḫasīsu | Epic | Unit | 5 | 4/5 | 2.2 | 10.20 | 11.10 | **0.919** | Unit segaris +1 ATK (`laneAura`) |
| Baʿlu Haddu | Legendary | Unit | 8 | 7/6 | 4.2 | 16.00 | 17.40 | **0.920** | 3 dmg satu jalur (`zeusLane`) |
| ʿAnatu | Legendary | Unit | 7 | 6/5 | 4.0 | 14.00 | 15.30 | **0.915** | Terbang; bunuh unit HP≤2 (`anatuMot`*) |

Split: **Common 2 · Rare 2 · Epic 2 · Legendary 2; Unit 6 · Spell 1 ·
Artefact 1.** Mean ratio **0.955** (same as the 43-card catalogue mean);
commons at the efficient top of the band, legendaries paying for
game-ending effects — same shape as the base factions. Identity:
storm tempo + lane buffs + one heal/intercession, i.e. Baʿlu's kingship
needs others (Kôṯaru's weapons, ʾAṯiratu's intercession, ʿAnatu's
revenge) — the cycle's actual theme, expressed mechanically.

\* New fx keys for the engine; nearest existing fallbacks until then:
`spellSaphonWindow`→`spellBolt` (loses lane+draw), `artYagarrish`→
`artTrisula` pattern (verify its faction check isn't Sea-hardcoded),
`athiratuIntercede`→`healCrystal` (loses lane +1 HP; or `freyaBless` if
the Norse/Egypt/Japan module is integrated), `anatuMot`→`execute`
(loses flying; composite flying+execute needs engine support).

## 4. Hero power, arena, voice, fusion

- **Hero power** (faction `Ugaritic`, display "Ugarit", god Baʿlu,
  colour `#3e7ea6`): **Suara dari Jendela Ṣapān**, 2 energy — 2 damage to
  one enemy unit; if it dies, rain falls: heal your weakest crystal 1.
  No enemy unit: 2 damage to weakest enemy crystal. (Weaker raw damage
  than Petir Zeus 3/5, compensated by the conditional heal.)
- **Arena `saphon`** — "Istana Baʿlu di Gunung Ṣapān", unlock: beat the
  Ugarit faction. Palette fields match `arenas.js` exactly (cold storm
  sky, pale-limestone pillars with cedar/lapis trim, gold capitals).
  Props: cedar palace facade with **one open window** behind the
  opponent crystals (rain shaft through it), mountain-over-sea rim band
  (stele base motif), crossed club standards (names UI-typeset only),
  rain particles in the Badai lane. Pillars on the rim following the
  lanes, plinths sunk into the floor, never in a lane/crystal sightline.
- **Voices** (`audio.js` `{f,t}` shape): `baalu-ugarit` 92 Hz sawtooth
  (young storm baritone), `anatu-ugarit` 233 Hz triangle (fierce alto),
  faction fallback `Ugaritic` 139 Hz triangle.
- **Fusion recipes** into the existing 6-card pool (no new fusion card):
  `griffin-badai` = Maryannu Ugarit + Pegasus (min combined cost 5);
  `ksatria-eclipse` = Rapiʾu Leluhur + Charon (min combined cost 7).
  Both +1 energy, same shape as `cards.js` FUSIONS.

## 5. 2D art spec (per card, in `ART_SPECS`)

Flat 2D hand card facing screen, painterly, one clear subject/story
moment, correct anatomy/hands/weapons, one light source, restrained
glow, text/numbers typeset by UI (never baked), `artFocus` per card so
the crop keeps the subject. Canonical anchors: Baʿlu in exact stele pose
(raised club, vegetation-lightning spear point-down, horned conical
helmet, braided locks, striped kilt, dagger belt, mountain/sea base —
**no bull**); ʿAnatu winged with atef crown, spear+shield, sword at sash,
bow on back, murex sash (no gore, no sexualised armour, no Athena
helmet); ʾAṯiratu as dignified matriarch with spindle, gold
branch-pendant, tree+ibex behind, sea shore; Kôṯaru at bellows/tongs
casting silver and pouring gold, cedar beams + Aqhat bow on the bench;
maryannu two-horse chariot (driver + archer, composite bow, scale
armour — no Roman quadriga); Rapiʾu translucent royal ancestor with
banquet cup at a threshing floor (no giant/skeleton); spell = cedar
palace window bursting open with rain shaft over green fields and sea;
artefact = the two named clubs crossed on a cedar stand (clubs, not a
hammer/axe). Each `ART_SPECS` entry carries `pose / canonical / palette /
avoid` for the illustrator. **Art panels do not exist yet** — `art` /
`cardArt` paths (`assets/art/<slug>.jpg`, `assets/cards/<slug>.jpg`) are
placeholders for the coordinator to commission; this task was limited to
the two files.

## 6. 3D spec & builder (in `MODEL_SPECS` + `buildModel`)

Every card emerges alive from its card, matching the 2D spec (same
figure, pose language, colours, weapons); rarity scales drama via
`emergenceFor` (Common simple 0.85 / Rare clear 1.1 / Epic dramatic 1.3 /
Legendary cinematic 1.6 + zoom-shake, `legendaryArrival` on both
legendaries). Procedural Three.js, no boxes: ellipsoid bodies, tapered
limbs, lathe robes/kilts, tube reins/braids/branches/horns, layered
feather wings, torus wheels/crowns. Signature builds: Baʿlu on a
mountain-cone + sea-band base with horned helmet, raised club,
sprouting lightning spear and rain particles; ʿAnatu with flapping
wings, atef crown, spear/shield/bow; ʾAṯiratu with spindle, pendant,
stylised tree and ibex pair; Kôṯaru with hammer/tongs, glowing forge,
bellows and spark particles; maryannu full chariot (2 horses, spoked
wheels that rotate, reins, driver + archer); Rapiʾu translucent shade
with crown band and cup; spell as cedar palace tower with one glowing
open window, thrown shutters and rain; artefact as twin clubs crossed
on a cedar stand over a subdued sea band. All have `userData.idle(t)`
(breathing bob, head/arm sway, wing flap, particles), `userData.parts`,
`userData.meta`. Verified in Node against the repo's
`game/vendor/three.min.js`: all 8 build and idle without error
(8–82 meshes each), `registerModels({})` yields 8 builders.

## 7. Integration checklist (coordinator)

1. Append `CARDS` to the catalogue; merge `FACTIONS.Ugaritic` into
   `data.js` FACTIONS; merge `VOICES` into `audio.js`; add arena
   `saphon` palette + props to `arenas.js`; add the 2 `FUSIONS` recipes;
   `registerModels()` into the model registry.
2. Implement the 4 new fx keys (or ship the fallbacks in §3).
3. Commission 8 art panels per `ART_SPECS`, then framed cards; QC each
   at full size and hand size before acceptance.
4. Draft pool: 8 cards is thinner than the 12–13-card base factions —
   a pure-Ugaritic 24-card deck needs ×3 copies or cross-mythology
   drafting; coordinator's call. No AI-vs-AI sim was run for this set
   (formula balance only, like the other myth modules at hand-off);
   run `game/sim.mjs` after integration before retuning anything.

## 8. Limits & uncertainties (honest)

- Tablets are fragmentary; several readings are disputed and flagged
  above (ʿAnatu as consort, ʾAṯiratu "of the Sea", tree/ibex = Athirat,
  Kaphtor = Crete, club vs axe in retellings). The design follows the
  mainstream reading and avoids building mechanics on disputed points.
- Baʿlu's stele is uninscribed; Kôṯaru and ʾAṯiratu have no canonical
  portrait — their faces/dress are invention within period dress.
- Rare pair = spell + artefact, so the set has **no Rare unit** (same
  trade-off as the base factions' spell/artefact slots, compressed to 8).
- Balance is formula-verified only; hero-power and `anatuMot`
  flying+execute are the two effects most likely to need sim tuning.

## 9. Sources

- Baal Cycle overview / three movements / named clubs / palace window:
  EBSCO Research Starters, "The Baal Myth from Ugarit" —
  https://www.ebsco.com/research-starters/religion-and-philosophy/baal-myth-ugarit/
- Baal-with-Thunderbolt stele (Louvre AO 15775, pose, helmet, kilt,
  mountain/sea base): https://en.wikipedia.org/wiki/Baal_with_Thunderbolt
- ʿAnatu (Ugaritic *ʿnt*, warrior/huntress, sword/bow, atef crown,
  wings, disputed consort status): https://en.wikipedia.org/wiki/Anat
- Anat/Astarte iconography, winged Ugarit ivory, inscribed-image
  problem: *Iconography of Deities and Demons*, Astarte entry —
  http://www.religionswissenschaft.uzh.ch/idd/prepublications/e_idd_astarte.pdf
- ʾAṯiratu/Asherah iconography, gold pendants, tree+ibex, Lachish ewer:
  Ruth Hestrin, "Understanding Asherah", *BAR* 17:05 (1991) —
  https://cojs.org/understanding_asherah-exploring_semitic_iconography-_ruth_hestrin-_bar_17-05-_sep-oct_1991/
- Kôṯaru-wa-Ḫasīsu (clubs, palace, Aqhat bow, Kaphtor/Memphis):
  https://the-epoch-institute.org/god/kothar-wa-khasis
- Standard text editions relied on for KTU references: Smith, *The
  Ugaritic Baal Cycle*; Wyatt, *Religious Texts from Ugarit*; Coogan &
  Smith, *Stories from Ancient Canaan* (KTU = Dietrich/Loretz/Sanmartín
  tablet numbering).
