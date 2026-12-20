# Aether Duel — Hurrian Expansion (8 cards)

Module: `game/src/myth-hurrian.js` (plain script, browser `window.AD.MYTH_HURRIAN`
+ Node `module.exports`, same contract as `myth-norse-egypt-japan.js`).
Exports: `FACTIONS` (hero power), `VOICES`, `CARDS`, `byId`, `FUSIONS`,
`ARENAS`/`ARENA_LIST`, `ART_SPECS` (2D brief), `MODEL_SPECS`,
`buildModel`/`registerModels` (procedural living 3D), balance helpers,
`validate()` → `[]` (verified in Node; all 8 `buildModel` also run against a
THREE stub and `idle(t)` executes).

## Research first — canonical forms used

Hurrian myth survives mainly in Hittite copies/translations from Hattusa
(Boğazköy) of Hurrian originals, plus the Yazılıkaya rock sanctuary reliefs
(13th c. BCE), where Hurrian-named gods process in two rows meeting at the
centre. That split drives the design: **reliefs = what they look like,
Kumarbi Cycle songs = what they do.**

- **Teshub (Teššub)** — Hurrian weather god, head/king of the pantheon;
  thunder, lightning, rain and wind are his weapons; bearded, armed, short
  skirt/kilt and pointed shoes, sometimes holding a (three-pronged)
  lightning bundle, standing on a bull, mountains or mountain gods, or in a
  chariot drawn by the bulls Šeri and Ḫurri. At Yazılıkaya he heads the male
  procession, stands on two mountain gods (Namni/Nanni and Ḫazzi), club
  shouldered, facing Hebat. City Kumme/Kummiya, also Aleppo.
- **Hebat (Ḫepat/Ḫepatu)** — chief/queen goddess, consort of Teshub, cult
  centres Kummanni and Aleppo (Ḥalab); matronly figure standing on a lion
  (or leopard/panther — sources differ) or seated on a throne; long pleated
  robe, tall cylindrical/battlement crown; heads the female procession at
  Yazılıkaya. Later identified with the Hittite Sun Goddess of Arinna —
  the sun disc is that later syncretism, so art keeps it subtle/omitted.
- **Kumarbi** — senior "father of the gods", former king in myth, cult
  centre Urkesh; ear of grain is his Yazılıkaya identifier (grain/prosperity
  association is debated, not settled); long pleated robe, pointed cap,
  sceptre. In the *Song of Kumarbi / Kingship in Heaven* (CTH 344) kingship
  passes Alalu → Anu → Kumarbi, who bites/swallows Anu's genitals and is
  pregnant with Teshub, who deposes him. (The game keeps this dignified:
  no gore, flavour only hints at birth from the old king.)
- **Ullikummi** — *Song of Ullikummi* (CTH 345), best-preserved Kumarbi
  Cycle song: Kumarbi fathers a deaf, blind, sentient stone (diorite/basalt)
  giant on a great rock/cliff, names him "Destroy Kumme!", hides him on the
  shoulder of Upelluri, the world-bearer standing in the sea; he grows until
  his head reaches heaven and he blocks Kummiya's gates. Teshub's thunder
  and rain cannot harm him; Ea retrieves the ancient copper cutting tool
  that once separated heaven and earth and cuts Ullikummi's feet from
  Upelluri's shoulder. The ending is lost/broken — Teshub's final victory
  is implied, not preserved.
- **Sharruma (Šarruma)** — son of Teshub and Hebat, protective/intercessor
  god, mountain associations; human form standing/riding on a leopard at
  Yazılıkaya and Malatya (also bull form elsewhere), short kilt, pointed
  cap, axe shouldered, leash in hand; one text arms him with a golden
  lance. Personal god of Tudḫaliya IV (Chamber B embrace relief).
- **Šeri & Ḫurri** — the two sacred bulls drawing Teshub's chariot, names
  glossed "Day" and "Night"; hence one pale + one dark bull, yoke, no rider.
- **Copper cutter** — not a named relic with a cult; it is the primordial
  toothed copper tool from the Former Gods' storehouse in *Ullikummi*.
  Artefact design therefore says "Pemotong Tembaga Purba" (ancient copper
  cutter), copper with patina, never a steel/modern saw.
- **Shaushka (Šauška) and Hedammu are deliberately NOT in this 8** (see
  Limits): Shaushka, Teshub's winged lion-attended sister, goddess of love,
  war and healing, queen of Nineveh, is the obvious wave-2 Epic; Hedammu,
  Kumarbi's insatiable sea-serpent son by the Sea's daughter Šertapšuruḫi
  (*Song of Hedammu*, CTH 348, very fragmentary, ending lost), is the
  obvious wave-2 monster. Including either here would have displaced one of
  Teshub/Hebat/Kumarbi/Ullikummi or the required spell/artefact.

### Sources (consulted 2026-12-21)

- Teshub overview/iconography: https://en.wikipedia.org/wiki/Teshub ·
  https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/teshub
- Hebat: https://www.Britannica.Com/print/article/258989 ·
  https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/hurrian-religion
- Kumarbi: https://en.wikipedia.org/wiki/Kumarbi
- Ullikummi: https://en.wikipedia.org/wiki/Ullikummi ·
  https://mythicremembering.com/works/the-song-of-ullikummi/
- Sharruma: https://en.wikipedia.org/wiki/%C5%A0arruma
- Shaushka (wave-2 note): https://www.worldhistory.org/Sauska/
- Hedammu (wave-2 note): https://mythicremembering.com/works/song-of-hedammu/
- Hurrian deity list / Yazılıkaya as iconography source:
  https://en.wikipedia.org/wiki/List_of_Hurrian_deities
- Scholarly anchors named in those sources: Hoffner, *Hittite Myths* (1998)
  translations of the Kumarbi Cycle; Güterbock (1951–52) *Song of Ullikummi*
  edition; Haas (1994) on Hurrian religion; Seeher (2011) on Yazılıkaya.
  No direct quotation is used in card text; flavour lines are original.

## Roster (Common 2 · Rare 2 · Epic 2 · Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

Faction identity: **storm kingship contested** — lane storm damage, a
protective royal family (Hebat/Sharruma shield+heal), and Kumarbi's
scheming debuff/draw against a spell-immune growing stone. Distinct from
Olympus (direct burst/buff) by the lane-wide hero power and the
anti-big-unit artefact; distinct from Underworld (no revive/drain).

| Card | Rarity/Type | Cost | ATK/HP | Effect (fx) |
|---|---|---|---|---|
| Seri & Hurri — Lembu Siang dan Malam | Common Unit | 2 | 2/3 | Serangan pertama +1 damage (`firstStrike`, existing) |
| Sharruma — Pelindung di Atas Leopard | Common Unit | 3 | 3/3 | Perisai: -1 damage pertama (`shield`, existing) |
| Badai Kumme — Hujan Raja Langit | Rare Spell | 3 | — | 2 damage ke satu jalur musuh (`spellKummeStorm`, new) |
| Pemotong Tembaga Purba — Pemisah Langit dan Bumi | Rare Artefact | 4 | — | Unitmu +2 ATK melawan Epic/Legendary/Fusion (`artCopperCutter`, new) |
| Hebat — Ratu Langit di Atas Singa | Epic Unit | 6 | 4/7 | Sembuhkan kristal 3, unit segaris +1 HP (`hebatBless`, new) |
| Kumarbi — Bapak Para Dewa yang Digulingkan | Epic Unit | 6 | 5/6 | Musuh segaris -1 ATK, tarik 1 kartu (`kumarbiScheme`, new) |
| Teshub — Raja Badai Kumme | Legendary Unit | 8 | 7/7 | Petir: 3 damage ke satu jalur (`zeusLane`, existing) |
| Ullikummi — Raksasa Batu Penghancur Kumme | Legendary Unit | 8 | 6/10 | Kebal spell; tumbuh +1 HP tiap ronde (`ullikummiGrow`, new) |

Rarity is deck frequency, not lore rank: Sharruma the god is Common (young
protector, cheap shield body); the bulls are one pair-card, not two cards.

**Hero power** — Hurrian, god Teshub, colour `#c98a3d`:
*Kereta Seri-Hurri* (2 energi): 1 damage ke semua unit musuh di jalur
terpadat, unitmu di jalur itu +1 ATK ronde ini; tanpa unit musuh,
sembuhkan kristalmu terlemah 2. (Lane-shaped, unlike Zeus single-target 3
and Poseidon wave+heal; not sim-tested — see Limits.)

**Fusion** (into existing pool, no new fusion card):
Griffin Badai = Seri & Hurri + Pegasus (min combined cost 5);
Titan Aether = Kumarbi + Hercules (min combined cost 12). Both +1 energy,
same shape as `cards.js` FUSIONS.

**Arena** — `yazilikaya`, *Sanktuari Batu Yazilikaya*, unlock "Menang
melawan kubu Hurrian". Palette fields match `arenas.js` exactly (limestone
stone/rock, bronze trim, warm dusk sky, storm fill light). Props: two
converging relief processions on rim rock walls meeting behind opponent
crystals, limestone crags + pines, paired bull statues at the lintel,
leopard statue at each lane end (rim only), restrained lightning flicker
in a far storm band. Pillars: weathered limestone, horned-cap capitals,
ear-of-grain trim, bronze braziers; plinths sunk into floor, pillars on
the rim following lanes, never in a lane or before a crystal. Arena is
cosmetic only, no balance change.

**Voices** (`audio.js` `{f,t}` shape): teshub 98 Hz sawtooth (storm
baritone), ullikummi 55 Hz square (stone rumble), hebat 196 Hz triangle
(matronly queen), kumarbi 82 Hz sine (old father), Hurrian fallback
123 Hz triangle.

## Balance

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`,
target ratio 0.90–1.10. Recomputed by `validate()`/Node, not hand-copied:

| Card | Value | Budget | Ratio |
|---|---|---|---|
| Seri & Hurri | 5.0 | 4.8 | 1.042 |
| Sharruma | 6.4 | 6.9 | 0.928 |
| Badai Kumme | 6.6 | 6.9 | 0.957 |
| Pemotong Tembaga Purba | 8.4 | 9.0 | 0.933 |
| Hebat | 12.2 | 13.2 | 0.924 |
| Kumarbi | 12.6 | 13.2 | 0.955 |
| Teshub | 16.4 | 17.4 | 0.943 |
| Ullikummi | 17.0 | 17.4 | 0.977 |

All 8 in band; min 0.924, max 1.042, mean 0.957 — in line with the base
catalogue mean 0.955 (`docs/catalogue-balance.md`): Common bulls efficient
but fragile, legendaries paying for lane damage / spell immunity + growth.

Watch items for the real engine sim: Ullikummi 6/10 spell-immune with
uncapped +1 HP/round growth is the highest-variance card (cap growth or
make growth require surviving combat if it stalls games); Pemotong
Tembaga is dead weight vs Common/Rare boards by design (anti-big tech);
hero power value swings with lane density. No AI-vs-AI sim was run for
this expansion — ratios only, same caveat as other myth modules.

## 2D art spec (`ART_SPECS` in module)

Flat 2D painted panel per card, `assets/art/<slug>.jpg` +
`assets/cards/<slug>.jpg`, text typeset by UI, **no baked lettering,
glyphs or pseudo-cuneiform**. Each spec gives composition, palette, must /
mustNot. Key canonical locks: Teshub bearded + short kilt + pointed horned
cap + upturned shoes + three-pronged lightning bundle + club, on two
mountain gods (not a Greek toga); Hebat mature/matronly, tall battlement
crown, ankle-length pleated robe, on lioness (leopard acceptable — pick
one per painting, four legs); Sharruma beardless youth on spotted leopard,
one weapon (shouldered axe or golden lance); Kumarbi aged, ear of grain +
sceptre, long pleated robe; Ullikummi blank blind/deaf stone face, sea at
waist, no flesh/glowing eyes/weapon; bulls exactly two, pale + dark, yoke,
no wings/rider; cutter toothed copper with patina, no modern saw handle.
Anti-AI-slop per BLUEPRINT: one subject, correct anatomy/hands/weapons,
one light source, restrained glow (electric blue only on lightning),
varied composition, inspect full-size + hand-size before acceptance.
`artFocus.y` per card (0.36–0.48) must be applied as object-position when
cropping, same as base catalogue. **Art files do not exist yet** — specs
are the generation brief.

## 3D spec (`MODEL_SPECS` + `buildModel` in module)

Every card emerges as a living procedural form matching its art spec:
same dress, animals, weapons, colours; rarity scales size/drama via
`emergenceFor` (Common 0.85 simple, Rare 1.1 clear, Epic 1.3 dramatic,
Legendary 1.6 cinematic zoom-shake). Builders: humanoid (horned cap with
bronze horns, beard, pleated robe with pleat ridges vs short kilt +
upturned shoes, tall battlement crown, leopard with spots / lioness mount
in relief profile, mountain-god pair under Teshub, club + emissive
three-pronged lightning bundle, grain ear, sceptre, shouldered axe),
bull-pair (pale/dark, horns, yoke bar), stone-giant (diorite column from
sea disc, blank face, rock facets, slow growth-pulse idle), spell-storm
(cloud mass, three-pronged bolt, falling rain, flicker), artefact-cutter
(toothed copper blade with patina on basalt plinth, split-horizon glow
line, hovering rotation). Idle: breathing bob, head turns, tail sway,
lightning flicker, rain fall, growth pulse. Contract: `THREE.Group` base
y=0, faces +Z, `userData.idle(t)/parts/meta`. Verified headlessly with a
THREE stub (mesh counts 19–66, idle executes); **not** visually QA'd in
the real renderer — proportions (esp. mounted Hebat/Sharruma total height
vs legendaries) need a screenshot pass by the coordinator.

## Engine integration notes / limits

- New `fx` keys needing engine work, with nearest existing fallback:
  `spellKummeStorm` → `zeusLane` scaled to 2; `artCopperCutter` →
  `artTrisula` (+1 ATK all, weaker vs big units); `hebatBless` →
  `laneAura` + `healCrystal` combo; `kumarbiScheme` → `sirenAura`
  (drops the draw); `ullikummiGrow` → `shield` (drops spell immunity +
  growth — do not ship that fallback silently, it guts the card).
- Keywords stay inside the controlled vocabulary from `cards.js`
  (buff, shield, poison, execute, heal, draw, spell-immune).
- Only these two files were created; nothing was wired into
  `data.js`/`cards.js`/`arenas.js`/`audio.js`, no art generated, no
  commit/push. Coordinator merges FACTIONS/VOICES/ARENAS/FUSIONS and
  appends CARDS.
- Historical honesty: Hurrian religion has no single canon; texts are
  fragmentary Hittite copies, endings of *Ullikummi*/*Hedammu* are lost,
  Hebat's animal (lion vs leopard) and Kumarbi's grain role are debated,
  and several "forms" above are relief conventions, not portraits. Card
  text avoids presenting debated points as fact.
- Wave-2 candidates if Hurrian expands: Shaushka (Epic, winged + lion,
  love/war/healing), Hedammu (Epic/Legendary sea serpent), Tashmishu
  (Teshub's brother/attendant), Upelluri (world-bearer), Namni & Hazzi
  (mountain gods), Ninatta & Kulitta (Shaushka's attendants).
