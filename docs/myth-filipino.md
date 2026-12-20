# Aether Duel — Filipino Mythology Expansion

Module: `game/src/myth-filipino.js` (plain script, `window.AD.MYTH_FILIPINO`
in browser, `module.exports` under Node; modifies nothing else).
Roster: **8 cards — Common 2 / Rare 2 / Epic 2 / Legendary 2 =
6 Units + 1 Spell + 1 Artefact**, plus hero power, arena, voices,
3 fusion recipes into the existing fusion pool (no new fusion cards),
per-card RESEARCH + ART_SPECS (2D brief) + MODEL_SPECS and a procedural
`buildModel(id, THREE)`. No art files ship with this module; card `art` /
`cardArt` paths are the standard placeholders for the art pass.

**Framing first:** "Filipino mythology" is not one system. Bathala and
Mayari are Tagalog (with a Kapampangan sun–moon tale), Apolaki is
Pangasinan/Kapampangan before he is "Tagalog", Bakunawa is Visayan/
Bicolano, and aswang/duwende are widespread folklore layered with Spanish
colonial influence. The roster labels each figure's people and variant
instead of silently merging them into one invented pantheon. Rarity is
deck frequency, not lore rank.

## Roster & balance

Formula (same as `cards.js`): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10. Recomputed by
`validate()` in Node — returns `[]`.

| Card | Rarity/Type | Cost | ATK/HP | effectValue | Value | Budget | Ratio | Effect (fx) |
|---|---|---|---|---|---|---|---|---|
| Duwende | Common Unit | 2 | 1/4 | 0.6 | 4.80 | 4.80 | **1.000** | Heal crystal 2 (`healCrystal`) |
| Aswang | Common Unit | 2 | 2/3 | 0.7 | 5.10 | 4.80 | **1.063** | Lifesteal (`lifesteal`) |
| Gerhana Tujuh Bulan | Rare Spell | 4 | 0/0 | 8.4 | 8.40 | 9.00 | **0.933** | Freeze one enemy lane (`freezeLane`) |
| Anting-Anting | Rare Artefact | 4 | 0/0 | 8.4 | 8.40 | 9.00 | **0.933** | Units can't be spell-targeted (`artHelm`) |
| Mayari | Epic Unit | 6 | 4/7 | 3.0 | 12.60 | 13.20 | **0.955** | Heal crystal 3 + freeze 1 (`mayariMoon`*) |
| Apolaki | Epic Unit | 6 | 6/5 | 2.2 | 12.20 | 13.20 | **0.924** | 2 damage to one lane (`apolakiSun`*) |
| Bathala | Legendary Unit | 8 | 5/8 | 5.0 | 16.40 | 17.40 | **0.943** | Heal crystal 4 + draw 1 (`bathalaCreate`*) |
| Bakunawa | Legendary Unit | 8 | 7/7 | 3.6 | 16.20 | 17.40 | **0.931** | Freeze one enemy lane (`freezeLane`) |

Mean ratio **0.960**, range 0.924–1.063. Commons sit at the top of the
band (efficient, fragile), legendaries pay for game-swinging effects —
same shape as the base catalogue. Identity: sun/moon cycle + eclipse
control + crystal healing; the faction wins by outlasting and freezing
the decisive lane, not by direct burn. Weakness by design: only two
cheap bodies, both low-ATK, so early lane pressure is the counter.

\* New fx keys for the engine: `mayariMoon`, `bathalaCreate`,
`apolakiSun`. Fallbacks until implemented: `mayariMoon` → `healCrystal`
(heal 2, weaker than priced), `bathalaCreate` → `healCrystal`,
`apolakiSun` → do **not** map to `zeusLane` unchanged (that deals 3;
Apolaki is priced for 2 — add a damage parameter or a 2-damage clone).

## Hero power, arena, voice, fusion

- **Hero — Berkat Kaluwalhatian** (Bathala, cost 2): heal weakest crystal
  2 and weakest unit +1 HP; no unit → heal crystal 3. Benchmarked against
  Poseidon (wave + heal 2) / Amaterasu (heal 3 + buff): comparable swing,
  no strictly-better effect.
- **Arena — Langit Kaluwalhatian** (`kaluwalhatian`): palette fields match
  `arenas.js` exactly. Balete tree with hanging roots behind the far
  crystals, rice-terrace steps and a bahay kubo silhouette on the rim,
  bamboo grove at the floor edge, arc of seven moons (seventh eclipsed)
  in the sky band, volcanic-stone pillars with abstract gold banding,
  bamboo-tube braziers. Pillars on the rim following the lanes, plinths
  sunk, never in a lane or before a crystal. No baybayin glyphs, no
  Philippine-flag sun.
- **Voices** (`{f,t}` audio.js shape + character note): Bathala 82 Hz sine
  (deep calm creator), Bakunawa 65 Hz sawtooth (sea-serpent rumble),
  Mayari 220 Hz sine (soft alto), Apolaki 147 Hz triangle (warrior tenor),
  Aswang 98 Hz sine (quiet whisper), Duwende 185 Hz square (small gruff
  elder), Filipino faction fallback 165 Hz triangle. Direction is timbre
  only — no mock accent.
- **Fusion recipes** (invented cross-mythology combinations, labelled):
  Ksatria Eclipse = Mayari + Apolaki (sun + moon reconciled,
  minCombinedCost 10); Leviathan Es = Bakunawa + Kraken (11);
  Naga Aether = Bakunawa + Phoenix (10). All +1 energy, existing pool.

## Research per figure (canonical form → 2D → 3D)

Full machine-readable sheet: `RESEARCH[id]` + `ART_SPECS[id]` +
`MODEL_SPECS[id]` in the module. Summary of what must not change:

- **Bathala** (Legendary) — Supreme creator of the ancient Tagalogs:
  Loarca 1582, Plasencia 1589, Boxer Codex c.1590, Chirino 1604
  ("Bathala Maykapal", the Maker); dwells in Kaluwalhatian, rules through
  anito intermediaries; name from Sanskrit *bhaṭṭāra* "noble lord".
  Early records name **no wife or children** — the famous family is later
  tradition (see Mayari). 2D/3D: serene elder above dawn clouds,
  white-and-gold baro, putong, gold necklaces/armlets, one open hand,
  bamboo below. **Never** a Zeus clone with a lightning bolt in hand,
  never mocked; the tigmamanukan omen-bird link is confused in the
  chronicles, so no bird is claimed canonical.
- **Mayari** (Epic) — Moon. Two labelled variants: Kapampangan tale
  (Fansler, *Filipino Popular Tales*, 1921, from Leopoldo Layug of
  Guagua): daughter of Bathala, sister of Apolaki; they fight over rule,
  her eye is injured, hence the moon's softer light; she rules the night.
  Jocano 1968 Tagalog list: daughter of Bathala by a mortal wife, sisters
  Hana (morning) and Tala (stars), no fight, no injured eye. Early
  Spanish records name no Mayari (Plasencia: moon worshipped, esp. new).
  2D/3D: young woman, long black hair, indigo baro + silver saya/tapis,
  gold kalumbiga armlets, great moon disc; one side of the face in softer
  shadow as a respectful nod to the Kapampangan tale — **no wound, no
  gore**, fully clothed, no copied tattoo patterns.
- **Apolaki** (Epic) — Two early records, often merged: Pangasinan war
  god (Aduarte, *Historia*, 1640; events late 1500s; called on for war,
  voyages, trade; mountain Apo Laki; 1618 Mangaldan report; Sambal
  priestess Bolindauan's patron anito, Bolinao 1684) and Kapampangan sun
  (Fansler 1921) who shares rule with Mayari. Jocano 1968 merges them:
  Tagalog sun god, patron of fighters, son of Dumakulem + Anagolay.
  Card text claims neither parentage. 2D/3D: young warrior, red
  kanggan/baro (red = chief/warrior rank), putong, gold ornaments, short
  bolo at waist, plain sun disc with **generic rays — explicitly not the
  flag's eight-ray sun**; kampilan is Moro/Mindanao and is not borrowed;
  no Greek Apollo armour/laurel (name resemblance is coincidence).
- **Bakunawa** (Legendary) — Visayan/Bicolano giant serpent that swallows
  the moon, causing eclipses: Méntrida's Visayan dictionary (1637)
  "serpent that was swallowing the moon"; people beat bells/pots/drums to
  frighten it into releasing the moon. The **seven moons** (Bathala made
  seven, six swallowed, bamboo planted on the last = moon's dark marks)
  first appear in Fernando Buyser's Cebuano "Ang Bakunawa",
  *Mga Sugilanong Karaan* (1913) — labelled as early-1900s print, not
  precolonial scripture. NCCA/Sagisag Kultura description: giant
  python-like *sawá* in the sea, wings, red tongue, mouth like a lake —
  small wings included as that labelled variant. Tagalog counterpart is
  Laho (from Rahu). 2D/3D: colossal teal serpent coiled **around** the
  moon (never chewing it), red tongue, night sea, tiny village below.
  Majestic, not horror-gore; no human prey.
- **Aswang** (Common) — Umbrella term for feared night beings, strongest
  in the Visayas (Capiz in popular imagination): ordinary person by day,
  shapeshifter/ghoul/witch-like being by night (dog/bird/pig forms;
  manananggal, mandurugo, sigbin are distinct kinds). Card picks **one
  labelled form**: calm neighbour woman at dusk whose long shadow is a
  large black dog with amber eyes; garlic by the door. **No gore, no
  viscera, no pregnant victims, no separated body** (that is the
  manananggal, reserved for a later wave with its own brief); no real
  province or people stigmatised.
- **Duwende** (Common) — Small house/mound spirit; name from Spanish
  *duende* layered over the older *nuno sa punso* (old one of the
  anthill/termite mound, recorded 1700s; food offerings noted 1889).
  Courtesy figure: say *tabi-tabi po* when passing a mound/tree/dark
  corner. Colour temperaments (white helpful / black mischievous) vary
  and even reverse by region — not treated as fixed. 2D/3D: tiny bearded
  elder, wide hat, plain farmer clothes, mound **taller than him**,
  balete roots, fireflies. Not a European garden gnome, not chibi.
- **Gerhana Tujuh Bulan** (Rare Spell) — The Buyser 1913 tale as a spell:
  arc of **exactly seven moons**, sixth dark, seventh half-eclipsed
  copper, tiny crowd below beating pots/drums/gongs/bamboo. Date labelled
  in research/flavour; not presented as ancient scripture.
- **Anting-Anting** (Rare Artefact) — Filipino amulet (*agimat*): flat
  round/triangular/cross pendant, sky-stone, fulgurite fang, mutya, or
  inscribed garment; syncretic folk-Catholic + older Southeast Asian
  ornament tradition; carried by fighters against Spain/US. Living
  practice, so the card is a **generic round gold pendant with an invented
  abstract sun–moon engraving: no Latin prayer text, no cross, no saint
  image, no orasyon book**.

Clothing basis (precolonial lowlander): men — collarless baro/kanggan
(red for chiefs/warriors, blue/black otherwise), bahag/tapis wrap,
putong headcloth, gold necklaces and kalumbiga armlets; women — sleeved
baro, saya/patadyong skirt, tapis overskirt, gold jewellery. Brown skin
tones throughout; no Visayan pintados tattoo patterns copied.

## 2D + 3D spec & verification

- 2D: `ART_SPECS[id]` = composition, palette, must / must-not per card;
  tall raw panel, subject mid-frame, `artFocus.y` 0.32–0.48, text
  typeset by UI (never baked, no fake baybayin/Latin).
- 3D: `buildModel(id, THREE)` — lathe/ellipsoid/tube/segment forms only,
  **zero BoxGeometry**, base y=0, faces +Z, `userData {idle(t), parts,
  meta}` with research + art spec attached; rarity scale Common 0.85 /
  Rare 1.1 / Epic 1.3 / Legendary 1.6; legendaries flagged
  `legendaryArrival` for the cinematic card-spin → 3D emergence.
- Verified in Node with the repo's `game/vendor/three.min.js`:
  `validate()` → `[]`; all 8 models build and idle-step without error
  (mesh counts 8–31 per card, 0 boxes). Not rendered in a browser —
  visual QA of proportions/pose still needed by the coordinator.

## Sources

- Jocano, F. Landa. "Notes on Philippine Divinities." *Asian Studies*
  6(2), 1968 — Tagalog court: Bathala, Mayari/Hana/Tala, Idianali,
  Dumangan, Anitun Tabu, Apolaki as sun god/patron of fighters.
  https://asj.upd.edu.ph/mediabox/archive/ASJ-06-02-1968/jocano-notes-philippine-divinities.pdf
- Bathala / Mayari / Apolaki / Bakunawa / creatures / duwende source
  histories (early records vs later retellings, Fansler 1921, Buyser 1913,
  Aduarte 1640, Méntrida 1637): https://www.juantamad.com/mythology/bathala/
  · https://www.juantamad.com/mythology/mayari/
  · https://www.juantamad.com/mythology/apolaki/
  · https://www.juantamad.com/mythology/bakunawa/
  · https://www.juantamad.com/mythology/creatures/
  · https://www.juantamad.com/mythology/duwende/
- Bakunawa overview + seven-moons documentation:
  https://en.wikipedia.org/wiki/Bakunawa · https://arcana.asbn.jp/en/philippines/bakunawa
- Apolaki regional sources: https://www.aswangproject.com/apolaki/
- Philippine figures list (regional pantheons, variants):
  https://en.wikipedia.org/wiki/List_of_Philippine_mythological_figures
- Agimat/anting-anting forms and syncretism:
  https://en.wikipedia.org/wiki/Agimat
- Precolonial clothing (baro, bahag, putong, saya/tapis, gold):
  https://en.wikipedia.org/wiki/Fashion_in_the_Philippines

## Limits / open items for coordinator

1. **No art generated** — ART_SPECS is the brief; generate panels, then
   check anatomy/hands, seven-moon count, sun-ray count (not eight),
   and that no text/script appears in any panel.
2. **Engine fx** `mayariMoon`, `bathalaCreate`, `apolakiSun` need
   implementation (fallbacks above); hero power needs a Filipino branch
   in engine/AI like the other factions.
3. **No browser render** — models verified structurally in Node only;
   pose/scale/colour vs art needs a gallery pass once art exists.
4. **Reserved for wave 2** (own briefs): Kapre, Tikbalang, Manananggal,
   Tala/Hana, Idianale/Dumangan, Anitun Tabu — omitted to keep the
   roster at 8 with the named figures, not for lack of material.
5. Balance is formula-only (no sim): if the faction over-performs via
   freeze + heal stall, first lever is Gerhana cost 4→5 or Mayari
   heal 3→2, not unit stats.
