# Aether Duel — Mythology Expansion: ROMAN (8 cards)

Module: `game/src/myth-roman.js` (plain script, `window.AD.MYTH_ROMAN` /
`module.exports`, same contract as `myth-norse-egypt-japan.js`).
Exports: `FACTION`/`FACTIONS`, `VOICES`, `CARDS`, `byId`, `FUSIONS`,
`ARENA`/`ARENAS`, `ARENA_LIST`, `ART_SPECS`, `MODEL_SPECS`, `buildModel`,
`registerModels`, balance helpers, `validate()` (returns `[]`, verified in
Node; all 8 procedural models also built + idled against a THREE stub).

**Design decision first:** Rome overlaps Greece, and Olympus already has
Zeus/Athena/Poseidon. So this roster is built from what is *distinctively
Roman and institutional*, not Greek re-skins: the legion, the Vestal fire,
the founding she-wolf, Janus (no Greek equivalent), Fortuna, the aquila
standard, Mars the disciplined field-guardian, and Jupiter of oaths/state.
Minerva, Neptune, Venus, Diana, Mercury, Vulcan were deliberately excluded
as Athena/Poseidon/etc. duplicates. Only Jupiter and Mars are Legendary —
"not everything legendary" is honoured by making the working institutions
(legionary, Vestal) Common, because rarity = deck frequency, not lore rank.

## Roster & balance

Formula: `value = ATK + HP×0.8 + effectValue`, `budget = cost×2.1 + 0.6`,
target ratio 0.90–1.10. Recomputed from the module, not copied:

| Card | Rarity | Type | Cost | ATK/HP | fxVal | Value | Budget | Ratio | Effect (fx) |
|---|---|---|---|---|---|---|---|---|---|
| Legionarius | Common | Unit | 2 | 2/3 | 0.6 | 5.00 | 4.80 | **1.042** | Perisai: −1 damage pertama (`shield`) |
| Vestal Api Suci | Common | Unit | 2 | 1/4 | 0.6 | 4.80 | 4.80 | **1.000** | Sembuhkan kristal 2 (`healCrystal`) |
| Lupa Capitolina | Rare | Unit | 3 | 3/4 | 1.0 | 7.20 | 6.90 | **1.043** | Serangan pertama +1 damage (`firstStrike`) |
| Gerbang Janus | Rare | Spell | 3 | 0/0 | 6.6 | 6.60 | 6.90 | **0.957** | Pindahkan unitmu ke jalur lain, +1 ATK (`spellJanus`*) |
| Fortuna | Epic | Unit | 5 | 3/6 | 2.6 | 10.40 | 11.10 | **0.937** | Tarik 1 kartu, unit segaris +1 ATK (`fortunaTurn`*) |
| Aquila Legiun | Epic | Artefact | 4 | 0/0 | 8.5 | 8.50 | 9.00 | **0.944** | Unit Romawi +1 ATK (`artAquila`*) |
| Mars | Legendary | Unit | 7 | 6/6 | 3.4 | 14.20 | 15.30 | **0.928** | Amuk: +1 ATK saat terluka (`enrage`) |
| Jupiter | Legendary | Unit | 8 | 6/7 | 4.4 | 16.00 | 17.40 | **0.920** | Petir: 3 damage ke satu jalur (`zeusLane`) |

Counts: Common 2 / Rare 2 / Epic 2 / Legendary 2; Unit 6 / Spell 1 /
Artefact 1. Ratio range 0.920–1.043, mean 0.971 — same shape as the base
catalogue (commons efficient at top of band, legendaries ~0.92 paying for
game-ending effects; see `docs/catalogue-balance.md`).

\* New fx keys needing engine implementation, with nearest existing
fallback until then: `spellJanus` (move friendly unit to another lane +
1 ATK; fallback: treat as `moveOnce` granted + lane aura — do **not** map
to `spellFog`, wrong side), `fortunaTurn` (draw 1 + lane +1 ATK; fallback
`laneAura` without draw, ratio then drops to ~0.85 so implement the draw),
`artAquila` (Roman units +1 ATK; fallback pattern is `artTrisula` but that
hard-codes Sea — parametrise faction, don't reuse as-is).

Identity: Rome wins by **formation and endurance** — shields, hearth
healing, lane repositioning (Janus), a faction-wide standard buff, and two
heavy late gods. Weakness by design: no direct burn/poison, no flying, no
revive; early ATK is low (2/1/3), so it must survive to the standard.

## Hero power, arena, voice, fusion

- **Hero power — Sumpah Capitoline** (cost 2): weakest friendly unit +1 HP
  and shield (−1 first damage); no unit → heal weakest crystal 2. Fits
  Jupiter as oath-keeper and the formation identity; deliberately not
  another lightning button (Jupiter card already does that).
- **Arena — Forum Capitolinum** (`ARENA.forum`, palette fields match
  `arenas.js` exactly): travertine forum at storm-lit dusk, Capitoline
  temple podium on the far rim, round Temple of Vesta tholos with one
  steady flame on the side rim, two aquila standards flanking the lintel,
  Tyrian-purple/madder-red banners **without any text or SPQR**, laurel +
  oak on plinths, basalt paving. Pillars on rim, plinths sunk, nothing in
  a lane or before a crystal.
- **Voice profile** (`VOICES`, audio.js `{f,t}` shape): Jupiter 82 Hz
  triangle — deep oath-keeper bass, slow, distant thunder underneath, no
  shouting; Mars 98 Hz sawtooth — clipped drill-command baritone, iron and
  marching feet, never screaming (discipline is the point); Roman faction
  fallback 110 Hz triangle — formal, civic, bronze-and-marble.
- **Cross-myth fusion** (recipes into the existing 6-card pool, no new
  fusion cards): Griffin Badai = Lupa Capitolina + Pegasus (Roman×Olympus,
  beast+wings, minCombinedCost 6); Ksatria Eclipse = Legionarius + Charon
  (Roman×Underworld, min 5); Titan Aether = Mars + Hercules
  (Roman×Olympus, min 10, deliberately late-game). All `energyCost: 1`.

## Canonical research per card

Full machine-readable 2D spec (`ART_SPECS`: subject/body/head/clothing/
weapons/symbols/colours/setting/mustNotChange/negative) and 3D spec
(`MODEL_SPECS` + procedural `buildModel`) live in the JS module and match
this section field-for-field. Summary of the research behind each:

### Legionarius (Common)
Early-imperial heavy infantryman. Kit: wool tunic, *lorica segmentata*
(horizontal iron bands + shoulder plates, c. 1st c. CE–c. 250), *galea*
helmet with cheek/neck guards, curved rectangular *scutum* with central
boss, short thrusting *gladius* on the right hip, *pilum* with long iron
shank, studded *balteus* straps, *caligae*. **Must-not-change:** segmentata
bands horizontal; scutum curved-rectangular (never Greek round hoplite
shield); gladius short/right side; **no crest** (crests mark officers),
no cape, no Corinthian helmet, no muscle cuirass, no SPQR/lettering on the
shield (wing/thunderbolt motif only). Ordinary soldier build, not a god.

### Vestal Api Suci (Common)
Priestess of Vesta, keeper of Rome's sacred hearth flame in the round
Temple of Vesta; six in office, 30-year service. Dress: long white woollen
*stola* to the feet, linen *palla*, white *suffibulum* veil with purple
border pinned under the chin, *infula* headband with red-and-white ribbons
(red = fire, white = purity) over braided hair (*seni crines*).
**Sacred limit:** Vesta herself had **no cult statue — the flame was the
goddess**; so the card shows the priestess tending a round brazier, never
a bodied Vesta, never fire-magic from her hands. Adult, fully covered,
dignified; never sexualised, never a child, never a nun-habit copy.

### Lupa Capitolina (Rare)
The Capitoline she-wolf, emblem of Rome's founding (she suckled Romulus
and Remus, sons of Mars). Bronze in the Capitoline Museums: lean, alert,
head turned watchfully, visible flank/ribs; the twins are a Renaissance
addition and the wolf's own date (Etruscan vs medieval) is debated.
**Must-not-change / limit:** she-wolf alone on a plinth, head turned to
viewer, four legs, closed mouth, no collar/armour, **no infant twins**
(founding emblem, not a nursery scene; also avoids depicting infants in a
combat card), not a werewolf/dog/monster.

### Gerbang Janus (Rare, Spell)
Janus, god of doorways/beginnings/transitions, **no Greek equivalent**,
first in Roman prayer. Two faces looking opposite ways (past/future);
Ovid *Fasti* 1 gives him a staff in the right hand and a key in the left,
watching both ways like a doorkeeper. His forum gates stood open in war,
closed in peace — hence the move-to-another-lane spell. **Must-not-change:**
two faces back-to-back on **one** head (never two heads, never side-by-side
horror), key + staff present, doors opening opposite ways, dawn/dusk split
light. Both faces mature (young/old pairing is a later variant).

### Fortuna (Epic)
Goddess of luck/chance. Canonical attributes together: *gubernaculum*
(ship's rudder — she steers lives), cornucopia of plenty, wheel (*rota*,
already proverbial by Cicero) and globe/ball of instability. Long chiton +
himation, diadem/kalathos, calm adult woman. **Must-not-change:** rudder +
cornucopia + wheel all readable; **eyes open — the blindfold is medieval**,
not Roman; no scales (that's Justitia), no tarot/casino styling, draped
and serene, never seductive.

### Aquila Legiun (Epic, Artefact)
The legionary eagle standard, retained alone after Marius (104 BCE):
gilded eagle, wings up-stretched, thunderbolt of Jupiter in its talons, on
a **plain pole**, carried by the *aquilifer*; quasi-religious emblem whose
loss was a legion's disgrace. **Must-not-change / honesty limit:** **no
original aquila survives**, so this is a reconstruction — keep it generic:
no banner, no SPQR, no legion numerals, **no signum discs** (those belong
to century *signa*, not the aquila), never double-headed (later heraldry),
no human bearer on the artefact card.

### Mars (Legendary)
God of war **and** agricultural guardian — the combination is
characteristically early-Roman and is what separates him from Ares.
Iconography: helmet (plumed neo-Attic type on the Ara Pacis), cuirass with
gorgoneion, *paludamentum* cloak, spear (*hasta*, laurel-garlanded on the
Ara Pacis = peace won by victory), shield; sacred animals wolf and
woodpecker (*picus*); sacred spears/shields (*ancilia*) kept in the Regia.
**Must-not-change:** helmet + spear + shield together, covered torso
(cuirass variant chosen over the nude/seminude variant for this card),
calm discipline not berserk rage, wolf/woodpecker/wheat as quiet symbols
at frame edge — not mascots. No blood, no horned helmet, no gladiator kit.

### Jupiter (Legendary)
*Iuppiter Optimus Maximus*, sky/thunder god, king of gods, guardian of
oaths, good faith and the Roman state; Capitoline temple with Juno and
Minerva. Shown as a mature bearded man, enthroned/in state, thunderbolt
and sceptre, eagle at his side (eagle holding thunderbolt is the combined
emblem, ancestor of the aquila), sacred oak. **Must-not-change:** full
beard + oak crown (oak, not laurel), thunderbolt **and** sceptre **and**
eagle, purple state drapery, **no armour/helmet** (war is Mars' lane),
calm severe authority — not a shouting storm tantrum, no lightning-eyes,
not a bare-chested Zeus beach-pose copy. The oath/state role is the Roman
differentiation from the existing Zeus card.

## Sacred / respectful limits (apply to art, 3D, voice, flavour)

1. No caricature or mockery of any deity; Jupiter/Mars/Fortuna dignified.
2. Vestal and Fortuna: adult, fully draped, never sexualised.
3. Vesta is never given a body — flame only. No real ritual text/prayer
   quoted in flavour or baked into art; no SPQR or any lettering in panels
   (UI typesets all text, per catalogue convention).
4. No infant twins on the Lupa; no blood/gore on Mars; Janus two-faced,
   never horror two-headed.
5. Honest reconstruction flags: aquila (no surviving original), Lupa
   bronze dating debate, Fortuna blindfold = medieval (excluded), Mars
   bearded/cuirassed variant chosen among attested variants.
6. Colours are material-led (madder red, Tyrian purple, travertine,
   bronze/gilt, white wool, oak/laurel green) — no neon, no modern
   national-flag styling, no fascist-era Roman revival imagery.

## Sources

Ancient-source anchors cited via the references below: Ovid *Fasti* 1
(Janus key/staff, two faces), Pliny *Natural History* 10 (eagle as
Jupiter's armour-bearer; five standards, Marius retaining the eagle),
Livy (Capitoline Jupiter, founding wolf), Cicero (Fortuna's wheel,
Vestal fire), Ara Pacis relief (Mars plumed helmet, cuirass, laurel spear).

- Jupiter iconography (bearded, throne, thunderbolt/eagle/sceptre, oak):
  https://www.britishmuseum.org/learn/schools/ages-7-11/ancient-rome/gods-and-goddesses-roman-britain
  · https://en.wikipedia.org/wiki/Jupiter_(god)
  · https://www.worldhistory.org/jupiter/
- Mars (spear/shield symbols, wolf + woodpecker, Ara Pacis helmet/cuirass/
  cloak/laurel spear, bearded-or-young variants):
  https://en.wikipedia.org/wiki/Mars_(god)
  · https://www.romanmythology.com/symbols/mars-symbols/
- Janus / Minerva / symbol table (two faces, key, staff; owl/helmet/aegis
  as the Athena-overlap reason Minerva was excluded):
  https://www.romanmythology.com/symbols/gods-and-symbols/
  · https://www.romanmythology.com/gods/all-roman-gods/
- Legionary kit (segmentata, galea, scutum, gladius right side, pilum,
  balteus, caligae): https://museum.wales/media/52073/Barrack-Room-and-Roman-Armour.pdf
  · https://imperiumromanum.pl/en/roman-army/equipment-of-roman-legionary/
- Vestals (white stola, suffibulum purple border, infula red/white
  ribbons, seni crines, flame as goddess, round temple, six priestesses):
  https://www.nationalgeographic.com/history/history-magazine/article/vestal-virgins-of-ancient-rome
  · https://www.edgepedia.org/vestal-virgin
- Capitoline Wolf (bronze, lean alert pose, twins Renaissance addition,
  dating debate, founding emblem): https://smarthistory.org/capitoline-she-wolf
  · https://www.romanmythology.com/symbols/capitoline-wolf/
- Fortuna (rudder, cornucopia, wheel, globe; blindfold later):
  https://en.wikipedia.org/wiki/Fortuna
  · https://www.romanmythology.com/gods/fortuna/
- Aquila (Marius 104 BCE, gilded eagle + thunderbolt, plain pole,
  aquilifer, no surviving exemplar; ancilia/Salii context):
  https://en.wikipedia.org/wiki/Aquila_(Roman)
  · https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/battle-standards-cult

## Integration checklist for coordinator

1. Append `CARDS` to catalogue; merge `FACTION.Roman` (hero power) into
   `data.js FACTIONS`; merge `VOICES` into `audio.js`.
2. Implement `spellJanus`, `fortunaTurn`, `artAquila` (fallbacks above);
   hero power `Sumpah Capitoline` needs a hero-fx branch.
3. Paint 8 raw panels to `ART_SPECS` (no baked text), framed cards with
   `artFocus` crop; register models via `registerModels`.
4. Add `ARENA.forum` palette + props; add 3 `FUSIONS` recipes.
5. Watchlist: commons already sit at the band top (1.00–1.04), so if
   Roman <45% in engine sim, buff only via in-band levers: Fortuna
   HP 6→7 (ratio 1.009), Mars HP 6→7 (0.980), or hero-power fallback
   heal 2→3. If Roman >55%, Jupiter lane damage 3→2 first, mirroring
   the Olympus watchlist rule — not unit stats.
