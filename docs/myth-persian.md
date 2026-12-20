# Aether Duel — Mythology Expansion: PERSIAN

Files (only these two, per assignment): `docs/myth-persian.md` +
`game/src/myth-persian.js`. Coordinator wires the module in; nothing else
was modified, no commit/push. Schema matches `game/src/cards.js` and the
sibling myth modules (`myth-norse-egypt-japan.js`,
`myth-celtic-meso-slavic-poly.js`): `CARDS` fields, `FUSIONS`,
`HERO_POWERS`, `VOICES` (`{f,t}` audio.js shape), `ARENAS` palette shape
(arenas.js field names), `RESEARCH`, `ART_SPECS`, `MODEL_SPECS`,
`buildModel(id, THREE)` (Group, base y=0, faces +Z,
`userData {idle(t), parts, meta}`, no BoxGeometry),
`validateExpansion(existingIds)`.

## Roster — 8 faction cards + 2 cross-mythology fusions

Common 2 / Rare 2 / Epic 2 / Legendary 2, including 1 Spell + 1 Artefact.
Faction identity: dawn, covenant, water/rain healing, shields, rallying —
strong sustain and control, modest direct damage (counterpoint to Olympus
burst and Underworld drain/revive; overlaps Sea healing but via rain/dawn
buffs, not freeze/draw).

| Card | Rarity/Type | Cost | ATK/HP | Effect | Ratio |
|---|---|---|---|---|---|
| Immortal Persia | Common Unit | 2 | 2/3 | shield −1 first damage | 1.042 |
| Peri Taman | Common Unit | 2 | 1/3 | flying, heal crystal 2 | 0.958 |
| Tishtrya | Rare Unit | 4 | 3/5 | rain: lane units + crystal heal 1 | 0.978 |
| Bulu Simurgh | Rare **Spell** | 3 | — | heal a unit 3, draw 1 | 1.014 |
| Anahita | Epic Unit | 6 | 4/7 | water aura: lane +1 HP, heal 1 | 0.985 |
| Derafsh Kaviani | Epic **Artefact** | 4 | — | your units +1 ATK | 0.944 |
| Rostam | Legendary Unit | 8 | 7/7 | ox-headed mace: attack 2 targets | 0.977 |
| Simurgh | Legendary Unit | 7 | 4/7 | flying, all your units heal 2 | 0.954 |
| Pahlawan Dua Dunia | Epic Fusion (invented) | 6 | 6/6 | shield, crystal damage | 1.015 |
| Simurgh Fajar | Legendary Fusion (invented) | 7 | 5/6 | flying, heal 2 + shield | 0.987 |

Balance: `value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`.
All 10 ratios inside 0.90–1.10 (min 0.944 Derafsh, max 1.042 Immortal;
commons efficient-but-fragile, legendaries pay for swing effects, per
catalogue convention). `validateExpansion()` recomputes; see QA below.
New `fx` keys for the coordinator/engine: `rainHeal`, `spellHealDraw`,
`waterAura`, `artBanner`, `simurghHeal`, `simurghDawn` (existing keys
reused where semantics match: `shield`, `healCrystal`, `multi2`).

**Hero power** — *Sumpah Fajar Mithra* (cost 2, god Mithra, colour
`#d9a441`): strongest enemy unit −2 ATK for 1 round + heal weakest crystal
2; no enemy unit → draw 1. Benchmarked against Zeus (3 dmg), Poseidon
(wave + heal 2), Hades (token): comparable swing, control+heal not burst.

**Fusions (invented, labelled)** — Pahlawan Dua Dunia = Rostam + Hercules;
Simurgh Fajar = Simurgh + Phoenix (`minCombinedCost` 8/7, +1 energy,
engine fallback as in cards.js). Simurgh Fajar is explicitly **not**
rebirth-from-ashes (see limits).

**Arena** — *Teras Apadana Persepolis* (unlock: beat Persian): dawn sky,
sandstone + teal trim, slender fluted Achaemenid columns on bell bases with
**double-bull protome capitals** back-to-back over volutes, lotus/palmette
band, cypress-relief plinths, plain lotus-bowl lamps. Same rim coordinates
and footprint rules as arenas.js (lanes x −4.9/0/+4.9, mirrored pairs on
two-step plinths sunk into the floor, never in a lane/before a crystal);
lane colours unchanged. No Faravahar, no fire altar, no ritual props.

**Voice** — Persian faction 139 Hz triangle (warm dawn herald); Rostam 98
sawtooth, Simurgh 523 sine great-bird cry, Anahita 220 sine, Tishtrya 174
triangle, Peri 330 sine, Immortal 131 square. No caricature accent.

## Research first — canonical forms (per card)

Full machine-readable sheet: `RESEARCH` in the JS (form / head / body /
limbs / clothing / weapons / symbols / colours / variants / limits /
must-not-change), with `ART_SPECS` (2D panel) and `MODEL_SPECS` +
`buildModel` (3D) following it exactly. Summary of the decisions that
matter:

- **Immortal Persia** — historical Achaemenid elite corps (Herodotus
  7.61/7.83), kept at exactly 10,000, hence "Immortals" — **not undead**.
  Soft felt tiara, embroidered sleeved tunic, fish-scale coat, trousers;
  short spear with round silver butt (gold for officers), large bow, cane
  arrows, quiver, dagger at right thigh, tall **wicker spara shield**.
  Ceremonial relief dress is richer than battle kit; card uses battle kit.
- **Peri Taman** — later Persian *peri/parī*: beautiful **winged** being of
  tale and poetry, modest long dress by garden water. Documented moral
  reversal: Avestan *pairikā* was a harmful female demon/sorceress; the
  benevolent peri is the Islamic-era literary form. No erotic/seductress
  framing, no houri conflation, no tiny-fairy/butterfly wings.
- **Tishtrya** — yazata of Sirius and rain (Yasht 8). Three forms over 30
  nights (youth of 15, golden-horned bull, white horse); card locks the
  famous third: **white horse, golden ears, golden caparison** (Yasht
  8.18–20), battling Apaosha the black horse of drought. **No wings, no
  rider** — neither is in the text.
- **Bulu Simurgh** (spell) — Shahnameh: Simurgh gives Zal a feather;
  burning it in a censer summons her aid. One great iridescent feather over
  a small bronze censer, Alborz dawn. Literary summoning, **explicitly not
  sacred temple fire**.
- **Anahita** — Aredvi Sura Anahita, yazata of waters (Aban Yasht, Yasht
  5): tall, strong, high-girdled maid; **golden crown with 100 stars and
  8 rays**, streaming fillets, square gold earrings, gold necklace, mantle
  fully embroidered with gold; chariot horses wind/rain/cloud/sleet (not
  modelled); ewer from the Taq-e Bostan relief reading. The Yasht 5
  description may reflect a cult statue (Boyce); relief identification is
  debated. Modest and dignified; **barsom ritual twigs omitted**; the
  beaver/otter-skin garment is rendered as rich cloak trim, no pelts shown.
- **Derafsh Kaviani** (artefact) — Kaveh the blacksmith raised his leather
  apron on a spear against Zahhak; Fereydun adorned it with gold, brocade,
  gems and **red/yellow/violet tassels** until it shone like the sun
  (Shahnameh; Encyclopaedia Iranica). Sources give **no secure central
  device** — modern purple lotus/star reconstructions are modern. Card:
  violet-gold jewelled apron-banner, abstract jewel dots, **no lion-and-sun,
  no Faravahar, no modern flag, no fake inscription**.
- **Rostam** — Shahnameh hero of Sistan, son of Zal and Rudaba, Seven
  Labours. Recognised in Persian painting by the spotted **babr-e bayan**
  hide cuirass (tiger in translation, *palangina*/leopard also used —
  animal uncertain, stated honestly) over mail, beard, **ox-headed mace**;
  bow/sword/lasso are his other weapons. White-Div-head helmet is later
  popular art, not locked; no gore.
- **Simurgh** — benevolent great bird of Alborz (Avesta Saēna, Pahlavi
  Sēnmurw): foster-mother and healer of Zal, aids Rostam's birth and
  healing, scatterer of seeds. Card uses the later Persian miniature bird
  form: crested bird head, copper/gold + teal plumage, long peacock-like
  flowing tail. The Sasanian dog-headed/lion-clawed composite popularly
  called senmurv is a **disputed identification** (Iranica/V&A caution) and
  is not presented as canon. **Never phoenix self-immolation/rebirth** —
  no Persian source has her burn; what burns is her feather, to call her.
- **Fusions** — invented combinations, labelled as such in epithet, docs
  and research sheet; neither source figure is mocked, and Simurgh Fajar
  keeps the guardian/healer nature (dawn light on feathers, body not on
  fire, no ashes).

## Sacred limits — Zoroastrianism is a living faith

- **Ahura Mazda and Zarathustra are not cards and are never depicted.**
  In Zoroastrian understanding Ahura Mazda is not worshipped through an
  image; fire is a sign of light/purity/truth prayed *before*, not a god
  prayed *to* — "fire-worshipper" is a disparaging misnomer and is never
  used.
- **No sacred fire / atash, no fire-temple interior, no ritual scene, no
  priest, no barsom, no kusti, no Avestan scripture text** baked into art
  or models. The only flame is the Shahnameh literary feather-censer.
- **Faravahar is not used** as artefact, loot, logo or arena prop. Its
  ancient meaning is genuinely unsettled (Ahura Mazda / royal khvarenah /
  fravashi readings; no Achaemenid text glosses it) and it is a living
  Zoroastrian symbol today — using it as a game item would be both
  inaccurate and disrespectful.
- Yazata cards (Anahita, Tishtrya) and hero-power name (Mithra, covenant
  and dawn — he precedes the sun, he is not simply "the sun") are dignified,
  modest, non-caricature; no prayer/sacrifice gameplay, no "summoning a
  god" framing in flavour text.
- No modern Iran politics/flags/military, no orientalist harem/seductress
  tropes, no fake Persian calligraphy in art (UI typesets all text).

## 2D art + 3D model spec (per card)

`ART_SPECS[id]`: composition, pose, background, palette, negative list —
flat 2D painted panel facing screen, one clear subject, correct
anatomy/hands/weapons, one light source (dawn), restrained glow, no baked
text/numbers, inspected at full and hand size before acceptance (Gun's
anti-AI-slop rules). Art paths follow convention:
`assets/art/<id>.jpg` + `assets/cards/<id>.jpg`, `artFocus` focal point
supplied so the UI crop does not chop the subject. **No art files were
generated in this assignment** (files-only scope); specs are ready for the
art builder.

`MODEL_SPECS[id]` + `buildModel(id, THREE)`: living procedural 3D form
matching the art (same creature, pose language, colours, weapon/armour),
rarity scale Common 0.78 / Rare 0.95 / Epic 1.18 / Legendary 1.45
(fusion ×1.09), idle animation per card (wing flap, banner/tassel wave,
rain fall, water arc, feather smoke, horse gallop bob, bird hover).
Plans: humanoid (Immortal/Anahita/Rostam/fusion hero, with tiara+wicker
shield+spear, eight-ray crown+ewer, spotted hide+ox-mace variants),
winged (Peri), horse (Tishtrya), bird (Simurgh/fusion), spell-feather,
artefact-banner (curved cloth segment, jewel dots, three-colour tassels).
Ellipsoid/lathe/tube/segment forms only — no BoxGeometry, never a flat
artwork plane.

## Sources

Primary texts in translation: Avesta Yasht 5 (Aban Yasht) and Yasht 8
(Tishtar Yasht), Darmesteter, *Sacred Books of the East* 23 (1883);
Ferdowsi, *Shahnameh* (completed 1010), Warner & Warner translation;
Herodotus, *Histories* 7.61, 7.83.
Reference: Encyclopaedia Iranica — Schmidt, "SIMORḠ"; Khaleghi-Motlagh,
"DERAFŠ-E KĀVĪĀN"; Duchesne-Guillemin, "ANTHROPOMORPHISM"; "PAIRIKĀ";
Boyce on Anahita/yazata. UNESCO World Heritage listing 114, Persepolis
(Apadana double-bull capitals). World History Encyclopedia, "Ancient
Persian Gods, Heroes, and Creatures" and "Faravahar". Livius, "Immortals".
Achaemenica, "The Winged Symbol" (Faravahar identification unsettled).
Zoroastrian Library (zoroastrian.org.uk), "The Faravahar" (community
reading: Ahura Mazda abstract/transcendent, no image).

URLs consulted (verbatim from search results):
- https://www.iranicaonline.org/articles/anthropomorphism/?generate_pdf=1
- https://www.iranicaonline.org/articles/derafs-e-kavian/?generate_pdf=1
- https://www.avesta.org/ka/yt8sbe.htm
- https://archive.sacred-texts.com/zor/sbe23/sbe2310.htm
- https://www.worldhistory.org/article/1488/ancient-persian-gods-heroes-and-creatures---the-co/
- https://www.livius.org/articles/concept/immortals
- https://whc.unesco.org/en/list/114
- https://achaemenica.org/articles/the-winged-symbol
- http://www.zoroastrian.org.uk/lib/cca/the-faravahar.html
- https://en.wikipedia.org/wiki/Simurgh
- https://en.wikipedia.org/wiki/Par%C4%AB
- https://en.wikipedia.org/wiki/Apaosha

## QA

- `validateExpansion()` — roster counts (8 = 2/2/2/2), spell+artefact
  present, 2 fusions, hero power, voice, arena, keywords in controlled
  vocabulary, research/art/model spec present for all 10 cards, every
  balance ratio recomputed inside 0.90–1.10. Result recorded in the
  delivery report (Node run).
- `buildModel` smoke-tested for all 10 ids with a stub THREE (idle(t)
  executed, mesh counts > 0); real-THREE visual QA is the coordinator's
  gallery step, as with sibling modules.
- Honest limits: no art JPGs generated (specs only, files-only scope);
  new `fx` keys need engine implementation; balance is formula-checked,
  not sim-tested (sibling sims showed formula alone cannot prove win
  rates — watch heal-stacking vs Underworld in the real engine sim).
