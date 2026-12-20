# Aether Duel — Hungarian (Magyar) Expansion

Module: `game/src/myth-hungarian.js` (plain script, `window.AD.MYTH_HUNGARIAN`
/ Node `module.exports`). No existing file edited; coordinator wires it in.
8 cards: **Common 2 / Rare 2 / Epic 2 / Legendary 2**, 6 Units + 1 Spell +
1 Artefact. Schema matches `game/src/cards.js`; art paths are
`assets/art/<id>.jpg` + `assets/cards/<id>.jpg` (art not generated here —
2D spec per card is in `RESEARCH[id].art2d`, summarised below).

## Research first — what the sources actually support

Hungarian mythology is **fragmentary**: much is believed lost; knowledge comes
from folklore, medieval chronicles, outside accounts, and archaeology, with
heavy 19th-century reconstruction (Arnold Ipolyi, *Magyar Mythologia*, 1854).
So every card separates *attested form / later variant / game invention* in
`RESEARCH[id]`. Cosmology used for arena/identity: three worlds
(Felső/Középső/Alsó világ) around the Világfa/Életfa (World Tree), Turul at
its crown, golden apples in some stories, sky as a tent held by the tree.

Canonical decisions (and rejected alternatives):

- **Isten** — most important Upper-World god: controls the world, shapes
  fate, watches the Middle World, warns by lightning (*mennykő*), created
  the world with Ördög's help; older name Arany Atyácska (Golden Father).
  No canonical portrait exists, and *Isten* is also the modern Hungarian
  word for God → dignified elder sky-father, **no halo/cross/church/crown**,
  lightning answers at a distance, never held like Zeus's bolt.
  Boldogasszony/Istenanya was later identified with the Virgin Mary, so she
  is deliberately **not** a card here (conflation risk); reserve only.
- **Hadúr** (Hodúr, short for Hadak Ura, "Lord of Armies") — fire then war
  god, third son of Arany Atyácska & Hajnal Anyácska, smith of the gods in
  the Copper Forest on the World Tree, long hair, armour/weapons of **pure
  copper** (sacred metal), forged Isten kardja. Name is partly 19th-c.
  literary reconstruction (Ipolyi/Vörösmarty/Arany); concept is older.
  White-stallion sacrifice custom is noted in text, **never depicted**.
  Horse-archer modern variant rejected; smith form is the distinctive one.
- **Turul** — bird of prey, **mostly depicted as a falcon** (saker-like;
  word from Turkic *toğrïl*), not an eagle. Emese's dream (Gesta
  Hungarorum / Chronicon Pictum), protector of infant Álmos, dwells atop
  the Világfa. Rakamaz 10th-c. disc: bird holding small birds, leafy
  branch in beak → card/model use **branch in talons**. Crown-headed and
  flaming-sword forms are later heraldic/emblem tradition → excluded.
  National symbol: no flag, no coat of arms, no Emese scene.
- **Csodaszarvas** — two different animals merged by tradition, kept
  honest: Simon of Kéza (1280s) has an **antlerless hind** with no special
  appearance leading Hunor & Magor to the Maeotis marshes; regös midwinter
  songs have the antlered *csodafiúszarvas* with a thousand antler
  branches, candles on the tips, sun on brow, moon on side, stars on
  flank; János Arany's 1863 ballad fixed the white-stag image. Card uses
  the **regös/Arany white stag, labelled as that variant**; chronicle hind
  recorded in `RESEARCH`. Guide/omen only — never shown hunted or killed.
- **Táltos** — chosen before birth (teeth, extra bone/finger, caul),
  *révülés* trance, heals/foretells, fights rival táltos as bull/stallion/
  flame for the weather; Ipolyi 1854 is the classic collection. **No drum,
  no antler headdress, no Siberian shaman costume** — scholarship (Pócs on
  Diószegi) finds no serious evidence for a Hungarian shaman drum. Plain
  cloak + tree + pale bull-flame aura; extra finger is text-only.
- **Tündér** — fairies: beautiful young female beings, purity or playful,
  aid humans, grant wishes. **No insect wings** (modern fairy art, not
  folklore form); modest flowing dress, three wish-motes.
- **Mennykő** (Spell) — Isten's lightning warning; also folk thunderstone
  name → bolt splitting a standing stone, empty steppe, no deity portrait.
- **Isten Kardja** (Artefact) — Sword of God forged by Hadúr, found by
  Attila; root in Jordanes' Sword of Mars with later Hungarian reception.
  Upright still-life, copper fittings, unlit blade, no Holy Crown/insignia.

Reserve (not in the 8, for a later wave): Boldogasszony (see caution
above), Napkirály/Szélkirály, Sárkány (1–7-headed dragon), Sellő, Ördög,
Hunor & Magor, Álmos/Árpád.

## Roster & balance

`value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`, target
0.90–1.10. Recomputed by importing the module in Node (`validate()` → `[]`):

| Card | Rarity/Type | Cost | ATK/HP | EffVal | Value | Budget | Ratio | Effect |
|---|---|---|---|---|---|---|---|---|
| Táltos | Common Unit | 2 | 2/3 | 0.6 | 5.0 | 4.8 | **1.042** | Révülés: draw 1 on death |
| Tündér | Common Unit | 2 | 1/3 | 1.2 | 4.6 | 4.8 | **0.958** | Heal crystal 2 |
| Mennykő | Rare Spell | 3 | 0/0 | 7.0 | 7.0 | 6.9 | **1.014** | 3 damage to one unit |
| Isten Kardja | Rare Artefact | 4 | 0/0 | 8.5 | 8.5 | 9.0 | **0.944** | Hungarian units +1 ATK |
| Hadúr | Epic Unit | 6 | 6/6 | 2.2 | 13.0 | 13.2 | **0.985** | Copper armour −1 first damage, enrage |
| Csodaszarvas | Epic Unit | 5 | 3/6 | 3.4 | 11.2 | 11.1 | **1.009** | Move lane once, heal crystal 2 |
| Turul | Legendary Unit | 7 | 6/5 | 5.0 | 15.0 | 15.3 | **0.980** | Flying, hunt weakest |
| Isten | Legendary Unit | 8 | 5/8 | 5.0 | 16.4 | 17.4 | **0.943** | 2 damage one lane, heal crystal 2 |

Mean ratio **0.984**, min 0.943 (Isten), max 1.042 (Táltos) — commons
efficient-but-fragile, legendaries pay for game-ending effects, spell
tempo premium inside `effectValue`. Identity: guidance/mobility (Turul
flying+hunt, Csodaszarvas lane-shift), warning lightning, copper-forge
buff; no revive/drain (Underworld) and no freeze (Sea) overlap.
New `fx` keys needing engine work, with nearest existing fallback:
`spellMennyko`→`zeusLane` single-target, `artIstenKardja`→`artMjolnir`,
`hadurForge`→`enrage`, `csodaGuide`→`moveOnce`, `turulHunt`→`huntWeak`,
`istenSky`→`zeusLane`; `drawOnDeath`/`healCrystal` follow existing naming.

## Hero power, arena, voice, fusion

- **Hero power — Mennykő Isten** (2 energy, once/turn): 2 damage to one
  enemy unit; no enemy unit → heal weakest crystal 2. Benchmarked against
  Zeus/Poseidon/Hades powers: comparable swing, never strictly better.
- **Arena — Puszta & Pohon Dunia** (`ARENA`, arenas.js palette fields):
  steppe dusk, Világfa behind opponent crystals with gold/silver/copper
  canopy tiers, golden apples, small static Turul at crown, reed beds,
  plain yurt silhouette (no flags), three braziers for the three worlds.
  Pillars: carved dark wood on two-step stone plinths sunk into the floor,
  mirrored pairs following lanes, abstract tulip/heart-leaf band, copper
  capital rings — never in a lane or before a crystal, no coat of arms.
  Unlock: beat the Hungarian faction. Visual only, no balance effect.
- **Voices** (`VOICES`, audio.js `{f,t}` shape): Hungarian 139 Hz triangle;
  Isten 92 sine (vast calm), Turul 523 sawtooth (falcon cry, no speech),
  Hadúr 110 square (forge baritone), Csodaszarvas 330 sine (bell call),
  Táltos 165 triangle, Tündér 392 sine.
- **Fusion recipes** (invented cross-mythology, into existing pool, no new
  card): Griffin Badai = Turul + Pegasus (min combined 7, +1 energy);
  Titan Aether = Hadúr + Hercules (min combined 8, +1 energy).

## 2D art spec (flat hand cards, anti-AI-slop)

Painterly epic fantasy, one clear subject/story moment per card, correct
anatomy/hands/weapons, one light source, restrained glow/saturation,
text/numbers typeset by UI (never baked lettering), inspected full-size
and hand-size. Per card (`RESEARCH[id].art2d` is authoritative): Táltos
plain cloak at lone tree, translucent white bull-flame behind; Tündér
dawn meadow releasing three wish-motes, no wings; Mennykő one bolt
splitting a standing stone; Isten Kardja upright sword still-life at
dawn; Hadúr hammer raised at anvil in copper-leaf forest; Csodaszarvas
white stag leaping reeds, candle antlers, sun between antlers, moon on
flank; Turul saker falcon wings spread above canopy, branch in talons;
Isten elder in blue-gold robe in dawn sky, open hand, distant bolt.
`artFocus.y` per card (0.34–0.48) must be applied as object-position.

## 3D emergence spec (implemented, not just specified)

`buildModel(id, THREE)` → Group base y=0, faces +Z,
`userData {idle(t), parts, meta}`; rarity scale Common .78 / Rare .95 /
Epic 1.18 / Legendary 1.45; no BoxGeometry (lathe robe, ellipsoid,
tapered cylinder limbs, cone, torus). Living idle: breathing, head
scanning, Turul wing flap, stag leap-bob + candle flicker + tail,
Tündér wish-motes orbiting, Hadúr forge sparks, lightning flicker
(Mennykő/Isten), aura ring. Form/colours/clothing/weapons match the 2D
spec exactly (falcon not eagle, copper armour, candle antlers, branch
in talons, no drum/wings/halo). Spell/artefact manifest as 3D
effect/object. Verified with a mock-THREE Node run: all 8 models build,
`idle(0)`/`idle(2.5)` run, mesh counts 6–45, unknown id → `null`.
Not verified in a real browser/Three.js scene — coordinator should
screenshot each model beside its art panel before shipping.

## Sources

- Hungarian mythology (cosmology, Isten, Hadúr, tündérek, Világfa,
  mennykő, source limits): https://en.wikipedia.org/wiki/Hungarian_mythology
- Hadúr (copper armour, Copper Forest, Isten kardja):
  https://en.wikipedia.org/wiki/Had%C3%BAr
- Turul (falcon, Emese, Rakamaz, later emblem forms):
  https://en.wikipedia.org/wiki/Turul ·
  https://budapestcity.org/egyeb/hungaricum/magyar-hagyomany/turul/index-en.html
- Emese's dream (Gesta Hungarorum text): https://en.wikipedia.org/wiki/Emese
- Hunor & Magor / Csodaszarvas chronicle form:
  https://en.wikipedia.org/wiki/Hunor_and_Magor ·
  https://godsandmonsters.info/csodaszarvas/ ·
  https://dergipark.org.tr/en/download/article-file/3506931
  (regös candle/sun/moon/stars variants, Sebestyén 1902)
- Táltos (birth signs, révülés, Ipolyi 1854):
  https://en.wikipedia.org/wiki/T%C3%A1ltos ·
  https://borntobefree.net/2026/11/05/the-taltos-tradition/
  (Pócs/Diószegi drum-evidence critique)

Limits: no primary pre-Christian Hungarian text survives; chronicle and
folklore material is centuries later and partly reconstructed, so
"canonical" here means *best-attested form with variants labelled*, not
certainty. Art panels and in-browser 3D screenshots are coordinator work.
