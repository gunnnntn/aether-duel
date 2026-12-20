# Aether Duel — Vietnamese mythology expansion (8 cards)

Module: `game/src/myth-vietnamese.js` (`window.AD.MYTH_VIETNAMESE` in browser,
`module.exports` under Node; plain script like `data.js`/`models.js`).
Coordinator wiring: append `CARDS` to the catalogue (fields match
`game/src/cards.js`), merge `FACTIONS` (hero power) into `data.js`, `VOICES`
into `audio.js`, drop `ARENAS['tan-vien']` palette into `arenas.js` + build its
`props`, add `FUSIONS` recipes to the fusion pool, and
`registerModels(registry)` / `buildModel(slug, THREE)` for 3D emergence.
No engine/catalogue files were touched; no art files exist yet (paths in
`CARDS` are the painting spec — see 2D spec below).

## Canonical research (what the roster is built on)

These are living folk-religion / national-origin traditions, not a dead
pantheon: Hùng Kings worship was inscribed by UNESCO (2012) as Intangible
Cultural Heritage, Sơn Tinh is worshipped as Tản Viên Sơn Thánh, and Pháp Vũ
belongs to the Tứ Pháp rain cult still honoured in the Red River delta.
Depictions are therefore dignified, never caricature.

- **Lạc Long Quân & Âu Cơ** — *con Rồng cháu Tiên* ("children of the Dragon,
  grandchildren of the Fairy"), the origin legend of the Vietnamese people.
  Dragon lord Lạc Long Quân (son of Kinh Dương Vương and Thần Long, daughter
  of the Dragon King of Động Đình) marries the immortal Âu Cơ; she bears a sac
  of a hundred eggs hatching a hundred sons (Bách Việt). Dragon (water) and
  fairy (land) part: 50 sons follow their father to the sea, 50 follow their
  mother to the mountains; the eldest mountain son becomes Hùng Vương of
  Văn Lang. Earliest full tellings: *Lĩnh Nam chích quái* (Hồng Bàng clan tale;
  14th c. compilation, surviving Lê-era recensions 1492/1493) and *Đại Việt sử
  ký toàn thư* (1479). Variants matter: Âu Cơ is Đế Lai's daughter in the
  *Toàn thư*, his concubine/servant in *Lĩnh Nam chích quái*; the crane
  transformation is a later popular retelling, used here only as a motif.
  Game translation: both Legendary; his tide = sea half + draw, her blessing
  = mountain half (heal/buff). The hundred children are shown as symbolic
  lights, never a literal egg sac.
- **Sơn Tinh & Thủy Tinh** — Mountain Spirit of Tản Viên (three
  parasol-rounded peaks, Ba Vì) vs Water Spirit, rival suitors for Mỵ Nương,
  daughter of the 18th Hùng king. Sơn Tinh arrives first with the bride gifts
  (nine-tusk elephant, nine-spur cockerel, nine-mane horse in the textbook
  version); Thủy Tinh raises storm, rain and sea; Sơn Tinh raises the
  mountains and builds dikes/barriers. The yearly floods are Thủy Tinh's
  unending return. Sources: *Việt điện u linh tập* (preface 1329), *Lĩnh Nam
  chích quái* ("Tản Viên sơn truyện"), *Đại Việt sử ký toàn thư*; Sơn Tinh is
  first among the Four Immortals. Game translation: Epic pair — he shields a
  lane (raised mountain/dike), Thủy Tinh blasts a lane (flood wave); the
  annual flood is also the Rare spell. Thủy Tinh is proud/grieving, not a
  demon, and carries no trident (not his attribute).
- **Kim Quy (Thần Kim Quy)** — the Golden Turtle, Envoy of Thanh Giang
  (Thanh Giang sứ giả), who helps An Dương Vương finish the Cổ Loa citadel,
  then sheds a claw to be made the trigger of the magic crossbow
  **Linh Quang Kim Trảo Thần Nỏ** (built by Cao Lỗ; one shot fells hundreds in
  the telling). The claw-trigger appears in the 15th-century texts (*Lĩnh Nam
  chích quái* "Kim Quy truyện", *Toàn thư*); older notices have a divine
  craftsman and no turtle. Kim Quy later reclaims Lê Lợi's Thuận Thiên sword
  at Hoàn Kiếm lake. Game translation: Common defensive body (rarity = deck
  frequency, not lore rank — he is a revered envoy, depicted large and
  speaking, never a cute pet) + the crossbow as the Rare artefact.
- **Pháp Vũ** — Rain goddess of the **Tứ Pháp** (Four Dharmas: Pháp Vân cloud,
  Pháp Vũ rain, Pháp Lôi thunder, Pháp Điện lightning), daughters of Phật Mẫu
  Man Nương in folk legend, worshipped at Dâu-region pagodas (Bắc Ninh) where
  Buddhism merged with older wet-rice weather worship. Game translation:
  Common support unit whose rain heals/buffs her lane — agriculture, not a
  storm weapon. Dress is layered robes; the modern áo dài is not passed off
  as ancient clothing, and she is not a copy of a Buddha statue.

Deliberately excluded (8-card cap): Thánh Gióng (iron horse), Chử Đồng Tử,
Mỵ Châu/Trọng Thủy (tragedy/betrayal arc, poor fit for a summon), Mother
Goddess (Đạo Mẫu) figures (living religion, needs its own careful treatment).

## Roster & balance

Formula (same as catalogue): `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target ratio 0.90–1.10. Recomputed by
`validate()` in Node — returns `[]`.

| Card | Rarity | Type | Cost | ATK/HP | Eff | Ratio | Effect (ID) |
|---|---|---|---|---|---|---|---|
| Kim Quy | Common | Unit | 2 | 1/4 | 0.8 | 1.042 | Perisai: -1 damage pertama (`shield`) |
| Pháp Vũ | Common | Unit | 2 | 2/2 | 1.0 | 0.958 | Hujan berkah: unit segaris +1 HP (`phapVuRain`*) |
| Banjir Tahunan | Rare | Spell | 3 | – | 6.4 | 0.928 | 2 damage + dorong mundur satu jalur (`spellWave`) |
| Nỏ Thần Kim Quy | Rare | Artefact | 4 | – | 8.2 | 0.911 | Unit Vietnam +1 ATK (`artKimQuyCrossbow`*) |
| Sơn Tinh | Epic | Unit | 6 | 4/8 | 2.2 | 0.955 | Naikkan gunung: unit segaris perisai (`sonTinhWall`*) |
| Thủy Tinh | Epic | Unit | 6 | 6/5 | 2.4 | 0.939 | Gelombang: 2 damage satu jalur (`nagaBlast`) |
| Lạc Long Quân | Legendary | Unit | 8 | 6/7 | 4.4 | 0.920 | Pasang naga: 2 damage satu jalur, tarik 1 kartu (`lacLongTide`*) |
| Âu Cơ | Legendary | Unit | 8 | 5/8 | 4.6 | 0.920 | Berkat seratus anak: sembuh kristal 3, unitmu +1 HP (`auCoBless`*) |

Mean ratio 0.947; commons top of band, legendaries ~0.92 (paying for
game-swing effects), matching the base catalogue's shape. Identity: lane
protection + healing/buffs (mountain/rain/mother) against lane flood damage
(water/dragon) — the mountain-vs-sea duality is the faction mechanic.

\* New `fx` keys needing engine cases. Fallbacks until implemented:
`phapVuRain`→`tritonBuff`-style lane +1 HP; `artKimQuyCrossbow`→existing
faction +1 ATK artefact passive; `sonTinhWall`→lane shield flag;
`lacLongTide`→`nagaBlast` + draw 1; `auCoBless`→`healCrystal` (3) + all
friendly +1 HP. `shield`, `spellWave`, `nagaBlast` already exist in engine.

**Hero power** (cost 2): *Con Rồng Cháu Tiên* — heal weakest crystal 2 and
weakest friendly unit +1 HP; no unit → heal crystal 3. Comparable to Sea's
wave+heal hero, defensive instead of damaging.

**Fusion recipes** (into existing pool, no new cards): Leviathan Es =
Thủy Tinh + Kraken (minCombinedCost 8); Griffin Badai = Âu Cơ + Pegasus (8).

**Voice** (`VOICES`, audio.js `{f,t}` shape): Lạc Long Quân 98 Hz triangle
(deep sea-lord), Âu Cơ 220 Hz sine (warm maternal), faction fallback 165 Hz.

## Arena — Tản Viên & Sungai Merah (`tan-vien`)

Palette fields match `arenas.js` exactly (jade/mist/bronze, warm dawn sun).
Props to build on the rim/plinth system (never in a lane or before a crystal):
three parasol-rounded Tản Viên peaks beyond the opponent rim, terraced rice
steps + flooded mirror paddies at the floor edge, Đông Sơn bronze-drum disc
(geometric ring motif only, no text) on the lintel, bamboo clusters, dike
walls, river band behind the player crystals. Pillars: mossy grey-green
stone, bronze trim, warm braziers.

## 2D art spec

Per-card composition/palette/motifs/don'ts live in `ART_SPECS` in the module.
Global rules: tall painted panel, subject at `artFocus` (y 0.36–0.48), no
baked text/letters/sacred script, UI typesets the card. Hard don'ts: western
winged dragon (Lạc Long Quân's dragon is wingless, whiskered, serpentine);
literal egg sac; cute-pet Kim Quy; demon Thủy Tinh or trident; modern áo dài
as ancient dress; Buddha-statue copy for Pháp Vũ; flood victims in the spell.

## 3D spec & builder

`MODEL_SPECS` (archetype + colours matching `ART_SPECS`) +
`buildModel(slug, THREE)` / `registerModels(registry)`: Group base at y≈0,
faces +Z, `userData.idle(t)`, `parts`, `meta` (scale by rarity:
Common 0.78 / Rare 0.95 / Epic 1.18 / Legendary 1.45, matching models.js).
Distinct builds: golden turtle with bronze shell rim + raised envoy head +
water ring; rain goddess with falling-rain aura + cloud sash; flood wave wall
with foam crests + rain; bronze crossbow with glowing golden-claw trigger on a
citadel stand; mountain lord with three-peak aura + peak-finial staff; water
lord on rotating wave base + rain; dragon lord with wingless serpent coil,
horns and whiskers behind the human form; Âu Cơ with flapping white crane +
orbiting hundred-children light orbs. Verified in Node against
`game/vendor/three.min.js`: all 8 build, `idle()` runs, 13–52 meshes each.

## Limits

- No art painted yet — `assets/art/<slug>.jpg` / `assets/cards/<slug>.jpg` are
  spec paths only; a painter/generator must follow `ART_SPECS`.
- 5 new `fx` keys + hero power need engine implementation (fallbacks above);
  balance is formula-checked only, not simmed in the real engine.
- 3D models are procedural primitives (same contract as models.js), not
  sculpted; bbox base sits within ±0.04 of y=0 under idle bob.
- Tradition variants exist (Âu Cơ's parentage, crane motif, crossbow numbers
  300 vs thousands); the doc notes which telling each choice follows.
  A Vietnamese cultural reviewer should sanity-check final art/names before
  public release.

## Sources

- Lạc Long Quân / Âu Cơ: https://vietpedia.vn/en/works/the-legend-of-lac-long-quan-and-au-co-children-of-the-dragon-and-the-fairy ·
  https://en.wikipedia.org/wiki/L%E1%BA%A1c_Long_Qu%C3%A2n ·
  https://en.wikipedia.org/wiki/%C3%82u_C%C6%A1
- Sơn Tinh – Thủy Tinh: https://en.wikipedia.org/wiki/S%C6%A1n_Tinh_%E2%80%93_Th%E1%BB%A7y_Tinh ·
  https://vietpedia.vn/en/works/the-legend-of-son-tinh-and-thuy-tinh ·
  https://vietpedia.vn/en/people/son-tinh-tan-vien-son-thanh
- Kim Quy / crossbow: https://en.wikipedia.org/wiki/Kim_Quy ·
  https://en.wikipedia.org/wiki/Th%E1%BB%A5c_dynasty ·
  https://arcana.asbn.jp/en/vietnam/an-duong-vuong-and-my-chau
- Tứ Pháp / Pháp Vũ: https://nhatnguyet.org/en/kien-thuc/bai-viet/tin-nguong-tho-tu-phap-may-mua-sam-chop-o-chua-dau-690509 ·
  https://VIETNAMESE-CULTURE.COM/articles/chua-dau/
- Hùng Kings worship (UNESCO 2012): https://vietpedia.vn/en/arts/the-hung-kings-worship-in-phu-tho
