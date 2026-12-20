# Aether Duel — Ekspansi Mitologi Hindu, Tiongkok, Aztek-Maya

Modul mandiri `game/src/myth-hindu-china-aztec.js` (`AD.MYTH_HCA` di browser, `module.exports` di Node). Belum terhubung ke engine: koordinator menggabungkan kartu/faksi/hero power/voice/arena/fusion/model ke `data.js`/`cards.js`/`models.js`/`audio.js`/`arenas.js`. Tidak ada file agen lain yang diubah; tidak commit/push.

## Ringkasan

- 36 kartu: Hindu 10, Tiongkok 10, Aztek-Maya 10, fusion lintas-mitologi 6 (2 per mitologi).
- Per mitologi: Common 2, Rare 3, Epic 3, Legendary 2; tepat 1 Spell (Rare) + 1 Artefact (Epic).
- Aztek/Maya satu faksi gameplay sesuai permintaan, tetapi tiap kartu punya field `origin` (Mexica/Maya/Mesoamerika). Quetzalcoatl dan Kukulkan diperlakukan sebagai tradisi ular-berbulu terkait, **bukan dewa yang sama**.
- Hindu adalah agama yang hidup: epithet bermartabat, fokus pahlawan epik/makhluk/artefak, tanpa ejekan; Hanuman/Garuda reverent, Rakshasa sebagai penjaga hutan mulia, Apsara sopan, Vajra disajikan hormat.
- Art: flat 2D gouache storybook, tanpa teks terbakar/tulisan palsu; kartu berbingkai 420×600 gaya `compose_cards.py` (font DejaVu, warna rarity, permata cost, badge ATK/HP, label Spell/Artefact).
- Model: builder prosedural Three.js di modul yang sama, `buildModel(id, THREE)`, `userData.idle(t)`, `animateModel(root,t,attackT,mode)`, ring aura rarity+faksi, skala rarity Common .78/Rare .95/Epic 1.18/Legendary 1.45 (fusion ×1.09). Geometri sculpted (lathe/tube/membran berlapis), bukan kotak kasar.

## Integrasi yang masih dibutuhkan koordinator

- fx keys kartu: `artMacuahuitl`, `artRuyi`, `artVajra`, `crystalBonus`, `deathDraw`, `doubleOnce`, `drawOnEnter`, `enrage`, `execute`, `firstStrike`, `flyingHeal`, `freezeLane`, `garudaWind`, `griffin`, `hanumanLeap`, `healCrystal`, `healLane`, `huntWeak`, `jadeGuard`, `lifesteal`, `nezhaWheels`, `poison1`, `poisonLane`, `pull`, `qinglongRain`, `quetzalWind`, `root2`, `shield`, `sirenAura`, `spellFog`, `spellMonsoon`, `spellPeach`, `wukongStaff`. Yang belum ada di engine perlu diimplementasikan (antara lain `spellMonsoon`, `artVajra`, `hanumanLeap`, `garudaWind`, `spellPeach`, `nezhaWheels`, `jadeGuard`, `artRuyi`, `wukongStaff`, `qinglongRain`, `drawOnEnter`, `artMacuahuitl`, `quetzalWind`, `heroMonsoon`, `heroCloudStep`, `heroCalendar`).
- Ambient arena `rain` (Kuil Monsun) dan `petals` (Taman Giok) perlu dukungan arena; fallback `clouds`. `embers` untuk Piramida Kalender.
- Fusion memakai bahan Yunani yang sudah ada (`pegasus`, `kraken`, `charybdis`, `minotaur-muda`).

## Hero power (semua cost 2)

- **Hindu** (#e07a2e, arena `kuil-monsun`): **Berkat Monsun** — Sembuhkan kristalmu terlemah 2 dan unit sekutu terlemah 2. (fx `heroMonsoon`)
- **Tiongkok** (#d64541, arena `taman-giok`): **Langkah Awan** — Pindahkan 1 unit sekutu ke jalur sebelah; unit itu mendapat Perisai (-1 damage pertama). (fx `heroCloudStep`)
- **Aztek-Maya** (#2ea88a, arena `piramida-kalender`): **Siklus Kalender** — Tarik 1 kartu; unit sekutu di satu jalur pilihanmu +1 ATK ronde ini. (fx `heroCalendar`)

## Balance

`value = ATK + HP*0.8 + effectValue`, `budget = cost*2.1 + 0.6`, rasio wajib 0.90–1.10. Rentang aktual 0.939–1.043; `validate()` = [].

| Kartu | Faksi | Rarity | Type | Cost | ATK | HP | effectValue | value | budget | rasio |
|---|---|---|---|---|---|---|---|---|---|---|
| Naga Sungai (`naga-sungai`) | Hindu | Common | Unit | 2 | 2 | 3 | 0.4 | 4.80 | 4.80 | 1.000 |
| Penjaga Kuil (`penjaga-kuil`) | Hindu | Common | Unit | 2 | 1 | 4 | 0.6 | 4.80 | 4.80 | 1.000 |
| Apsara (`apsara`) | Hindu | Rare | Unit | 3 | 2 | 4 | 1.7 | 6.90 | 6.90 | 1.000 |
| Rakshasa (`rakshasa`) | Hindu | Rare | Unit | 4 | 4 | 4 | 1.4 | 8.60 | 9.00 | 0.956 |
| Hujan Monsun (`hujan-monsun`) | Hindu | Rare | Spell | 3 | 0 | 0 | 6.9 | 6.90 | 6.90 | 1.000 |
| Arjuna (`arjuna`) | Hindu | Epic | Unit | 5 | 5 | 4 | 2.6 | 10.80 | 11.10 | 0.973 |
| Bhima (`bhima`) | Hindu | Epic | Unit | 6 | 5 | 7 | 2.2 | 12.80 | 13.20 | 0.970 |
| Vajra (`vajra`) | Hindu | Epic | Artefact | 4 | 0 | 0 | 8.6 | 8.60 | 9.00 | 0.956 |
| Hanuman (`hanuman`) | Hindu | Legendary | Unit | 7 | 5 | 7 | 4.2 | 14.80 | 15.30 | 0.967 |
| Garuda (`garuda`) | Hindu | Legendary | Unit | 8 | 6 | 7 | 5 | 16.60 | 17.40 | 0.954 |
| Roh Lentera (`roh-lentera`) | Chinese | Common | Unit | 1 | 1 | 2 | 0.2 | 2.80 | 2.70 | 1.037 |
| Jiangshi (`jiangshi`) | Chinese | Common | Unit | 2 | 3 | 2 | 0.2 | 4.80 | 4.80 | 1.000 |
| Huli Jing (`huli-jing`) | Chinese | Rare | Unit | 3 | 2 | 4 | 2 | 7.20 | 6.90 | 1.043 |
| Qilin (`qilin`) | Chinese | Rare | Unit | 3 | 2 | 5 | 1.2 | 7.20 | 6.90 | 1.043 |
| Persik Keabadian (`persik-keabadian`) | Chinese | Rare | Spell | 3 | 0 | 0 | 6.9 | 6.90 | 6.90 | 1.000 |
| Nezha (`nezha`) | Chinese | Epic | Unit | 5 | 4 | 5 | 2.6 | 10.60 | 11.10 | 0.955 |
| Penjaga Giok (`penjaga-giok`) | Chinese | Epic | Unit | 6 | 3 | 8 | 3 | 12.40 | 13.20 | 0.939 |
| Ruyi Jingu Bang (`ruyi-jingu-bang`) | Chinese | Epic | Artefact | 4 | 0 | 0 | 8.6 | 8.60 | 9.00 | 0.956 |
| Sun Wukong (`sun-wukong`) | Chinese | Legendary | Unit | 8 | 6 | 7 | 5 | 16.60 | 17.40 | 0.954 |
| Naga Qinglong (`naga-qinglong`) | Chinese | Legendary | Unit | 7 | 5 | 7 | 4.4 | 15.00 | 15.30 | 0.980 |
| Prajurit Jaguar (`prajurit-jaguar`) | AztecMaya | Common | Unit | 2 | 3 | 2 | 0.2 | 4.80 | 4.80 | 1.000 |
| Pendeta Kalender (`pendeta-kalender`) | AztecMaya | Common | Unit | 2 | 1 | 4 | 0.6 | 4.80 | 4.80 | 1.000 |
| Prajurit Elang (`prajurit-elang`) | AztecMaya | Rare | Unit | 3 | 3 | 3 | 1.8 | 7.20 | 6.90 | 1.043 |
| Ular Obsidian (`ular-obsidian`) | AztecMaya | Rare | Unit | 3 | 3 | 3 | 1.8 | 7.20 | 6.90 | 1.043 |
| Gerhana Matahari (`gerhana-matahari`) | AztecMaya | Rare | Spell | 3 | 0 | 0 | 6.9 | 6.90 | 6.90 | 1.000 |
| Cipactli (`cipactli`) | AztecMaya | Epic | Unit | 6 | 5 | 6 | 3 | 12.80 | 13.20 | 0.970 |
| Ah Puch (`ah-puch`) | AztecMaya | Epic | Unit | 6 | 4 | 6 | 3.8 | 12.60 | 13.20 | 0.955 |
| Macuahuitl (`macuahuitl`) | AztecMaya | Epic | Artefact | 4 | 0 | 0 | 8.6 | 8.60 | 9.00 | 0.956 |
| Quetzalcoatl (`quetzalcoatl`) | AztecMaya | Legendary | Unit | 8 | 6 | 7 | 5 | 16.60 | 17.40 | 0.954 |
| Kukulkan (`kukulkan`) | AztecMaya | Legendary | Unit | 7 | 5 | 7 | 4.2 | 14.80 | 15.30 | 0.967 |
| Naga Dua Sungai (`naga-dua-sungai`) | Fusion | Legendary | Fusion | 7 | 6 | 7 | 3.2 | 14.80 | 15.30 | 0.967 |
| Elang Garuda Surya (`elang-garuda-surya`) | Fusion | Epic | Fusion | 6 | 5 | 6 | 2.8 | 12.60 | 13.20 | 0.955 |
| Qilin Bersayap (`qilin-bersayap`) | Fusion | Epic | Fusion | 5 | 4 | 5 | 2.6 | 10.60 | 11.10 | 0.955 |
| Naga Laut Timur (`naga-laut-timur`) | Fusion | Legendary | Fusion | 8 | 6 | 8 | 4.2 | 16.60 | 17.40 | 0.954 |
| Cipactli Kedalaman (`cipactli-kedalaman`) | Fusion | Legendary | Fusion | 7 | 5 | 8 | 3.4 | 14.80 | 15.30 | 0.967 |
| Jaguar Bertanduk (`jaguar-bertanduk`) | Fusion | Epic | Fusion | 5 | 5 | 5 | 2 | 11.00 | 11.10 | 0.991 |

## Fusion

- `naga-dua-sungai` (Hindu): `naga-sungai` + `naga-qinglong`, minCombinedCost 6, energyCost 1
- `elang-garuda-surya` (Hindu): `garuda` + `prajurit-elang`, minCombinedCost 6, energyCost 1
- `qilin-bersayap` (Chinese): `qilin` + `pegasus`, minCombinedCost 5, energyCost 1
- `naga-laut-timur` (Chinese): `naga-qinglong` + `kraken`, minCombinedCost 7, energyCost 1
- `cipactli-kedalaman` (AztecMaya): `cipactli` + `charybdis`, minCombinedCost 7, energyCost 1
- `jaguar-bertanduk` (AztecMaya): `prajurit-jaguar` + `minotaur-muda`, minCombinedCost 5, energyCost 1

## Voice profiles

Format `audio.js` `{f: Hz dasar, t: tipe osilator}` + `syllables`/`desc`. Default faksi dan per kartu ada di `VOICES`. Contoh kunci: Hanuman 147 Hz triangle hangat-heroik (bukan celoteh kera komik), Garuda 523 Hz sawtooth jeritan elang megah, Apsara 392 Hz sine soprano lembut, Sun Wukong 220 Hz triangle tenor cerah bermartabat, Nezha 294 Hz, Ah Puch 73 Hz sine bisik-rendah, Cipactli 65 Hz sawtooth.

| Kartu | f (Hz) | t | deskripsi |
|---|---|---|---|
| Naga Sungai | 110 | sine | low river hiss-blip |
| Penjaga Kuil | 87 | square | stone-deep rumble |
| Apsara | 392 | sine | soft melodic soprano |
| Rakshasa | 98 | sawtooth | fierce forest growl |
| Hujan Monsun | 220 | sine | rain-soft wash |
| Arjuna | 175 | triangle | focused noble tenor |
| Bhima | 92 | square | booming deep bass |
| Vajra | 880 | sawtooth | thunder crackle |
| Hanuman | 147 | triangle | warm heroic, reverent |
| Garuda | 523 | sawtooth | majestic eagle cry |
| Roh Lentera | 659 | sine | gentle flame chime |
| Jiangshi | 82 | square | hollow hopping croak |
| Huli Jing | 330 | sine | silky sly soprano |
| Qilin | 262 | triangle | gentle auspicious chime |
| Persik Keabadian | 440 | sine | sweet heavenly tone |
| Nezha | 294 | triangle | youthful fiery alto |
| Penjaga Giok | 98 | square | jade-stone rumble |
| Ruyi Jingu Bang | 392 | triangle | iron staff ring |
| Sun Wukong | 220 | triangle | bright playful tenor, dignified |
| Naga Qinglong | 123 | sine | deep rain-dragon resonance |
| Prajurit Jaguar | 123 | sawtooth | low jaguar growl |
| Pendeta Kalender | 165 | sine | calm measured chant |
| Prajurit Elang | 349 | sawtooth | sharp eagle screech |
| Ular Obsidian | 104 | sine | glass-dark hiss |
| Gerhana Matahari | 196 | sine | eclipse hush swell |
| Cipactli | 65 | sawtooth | primordial deep bellow |
| Ah Puch | 73 | sine | whisper-low with bell shimmer |
| Macuahuitl | 311 | square | obsidian edge ring |
| Quetzalcoatl | 247 | triangle | dawn-wind tenor |
| Kukulkan | 233 | triangle | rain-wind resonance |
| Naga Dua Sungai | 117 | sine | dual river tones |
| Elang Garuda Surya | 466 | sawtooth | solar eagle cry |
| Qilin Bersayap | 311 | triangle | bright winged chime |
| Naga Laut Timur | 87 | sawtooth | storm-sea bellow |
| Cipactli Kedalaman | 58 | sawtooth | abyssal vortex roar |
| Jaguar Bertanduk | 110 | sawtooth | horned jaguar roar |

## Arena

### Kuil Monsun (`kuil-monsun`)
- Unlock: Menang melawan kubu Hindu; ambient `rain`; pillarH 1.12; lintel True.
- Pilar: carved sandstone temple pillars, lotus-bud capitals, marigold garlands on plinths; material weathered sandstone with moss at base; kapital lotus bud + abacus.
- Penempatan terintegrasi: mirrored rim pairs on sunk two-step plinths, contact-shadow disc, clear of lanes/crystals
- Palet lengkap (sky/fog/hemi/sun/fill/stone/marble/rock/trim/rune/heart/flame/clouds) ada di `ARENAS` modul, format `arenas.js`. Warna lane tetap konstan antar-arena.

### Taman Giok (`taman-giok`)
- Unlock: Menang melawan kubu Tiongkok; ambient `petals`; pillarH 1.08; lintel True.
- Pilar: red lacquered round pillars on pale jade bases, cloud-scroll brackets, hanging red lanterns; material lacquered wood + carved jade stone bases; kapital cloud-scroll bracket set (dougong-inspired).
- Penempatan terintegrasi: mirrored rim pairs on sunk two-step plinths, contact-shadow disc, clear of lanes/crystals
- Palet lengkap (sky/fog/hemi/sun/fill/stone/marble/rock/trim/rune/heart/flame/clouds) ada di `ARENAS` modul, format `arenas.js`. Warna lane tetap konstan antar-arena.

### Piramida Kalender (`piramida-kalender`)
- Unlock: Menang melawan kubu Aztek-Maya; ambient `embers`; pillarH 1; lintel None.
- Pilar: limestone stepped pillars with feathered-serpent heads at bases, turquoise inlay bands; material weathered limestone, obsidian-black trim; kapital stepped calendar-ring disc (plain rings/dots, no fake glyphs).
- Penempatan terintegrasi: mirrored rim pairs on sunk two-step plinths, contact-shadow disc, clear of lanes/crystals
- Palet lengkap (sky/fog/hemi/sun/fill/stone/marble/rock/trim/rune/heart/flame/clouds) ada di `ARENAS` modul, format `arenas.js`. Warna lane tetap konstan antar-arena.

## Art pipeline & QA

- 4 sheet 3×3 (Hindu, Tiongkok, Aztek-Maya, artefak/fusion), panel dipotong deteksi gutter, trim border, lalu `game/assets/art/<slug>.jpg` + kartu berbingkai `game/assets/cards/<slug>.jpg` dengan `artFocus` per kartu.
- Urutan jujur: sheet pertama dibuat sebelum aturan riset susulan Gun, lalu riset dilakukan dan panel diperbaiki; /tmp kemudian terhapus di antara turn sehingga sheet hilang dan **digenerasi ulang** dengan prompt yang sudah mengunci bentuk kanonik hasil riset, kemudian di-QA lagi terhadap lembar riset dan diperbaiki (di bawah). Jadi art final lahir dari prompt berbasis riset + koreksi QA.
- Defek ditemukan & diperbaiki: Prajurit Elang duplikat Jaguar pada sheet pertama → sheet baru elang berbeda jelas; Qilin dua tanduk → satu tanduk dicat hilang, verifikasi close-up; Kukulkan ular polos → fringe/kres bulu zamrud dicat; Quetzalcoatl fringe bulu ditambah; Cipactli tanpa mulut sendi → mulut kecil dicat di sendi kaki; talisman Jiangshi kosong (tanpa glyph palsu); Garuda sayap merah kepala putih; Hanuman wajah hangat-merah; sisa border panel di-trim; nama/epithet panjang dikecilkan agar tidak menyentuh permata cost.
- QA visual contact sheet: `screenshots/myth-hca-all.jpg`, `-hindu`, `-chinese`, `-aztec-maya`, `-fusion`. Tidak ada teks terbakar/glyph terbaca; kepala/sayap/senjata tidak terpotong parah; cost/ATK/HP dan warna rarity benar; label Spell/Artefact benar.
- Batas jujur art: tongkat Wukong/Ruyi merah-emas adalah varian modern, novel hitam-besi; macuahuitl agak berduri; ekor Huli Jing menyatu sehingga hitungan visual kurang tegas; patch awan Qilin masih terbaca sebagai awan/asap kecil di atas kepala.

## Model 3D & QA

- Semua 36 model dibangun headless dengan Three.js vendored + `idle()` + `animateModel()` tanpa exception/NaN; total 2308 mesh.
- QA visual galeri headless Chromium (SwiftShader): `screenshots/myth-hca-models-hindu.jpg`, `-chinese`, `-aztec-maya`, `-fusion`, diperiksa terhadap lembar riset/art.
- Perbaikan dari QA model: torso Rakshasa teal (bukan jubah merah), torso Hanuman bulu + dhoti oranye, torso Garuda emas, scarf Apsara krem lebih sempit/rendah, talisman Jiangshi dilebarkan/dimajukan, ujung ekor Huli Jing pucat, warna/skala Qilin lebih halus dan relief sisik diratakan, ekor singa giok dipendekkan, tongkat Wukong dan tombak Nezha diputar agar terlihat, minY Ah Puch/Cipactli/Huli/Qilin/Penjaga Giok/Ruyi diperbaiki agar duduk di y=0, sayap Garuda/Elang dikecilkan.
- Batas jujur model: gaya prosedural stilasi (proporsi humanoid sederhana, wajah/tangan sederhana); singa giok masih agak mirip anjing; scarf Apsara bisa terbaca seperti sayap kecil; kres bulu Quetzalcoatl/Kukulkan runcing; silinder labirin Jaguar Bertanduk sederhana; quadruped/dragon berorientasi menyamping (kepala +X) sehingga koordinator mungkin perlu rotasi root agar menghadap +Z seperti model lama.

| Kartu | archetype | mesh | tris | idle |
|---|---|---|---|---|
| Naga Sungai | `naga-hooded` | 34 | 11076 | breathing, head turn, wings/tail sway, particles |
| Penjaga Kuil | `dwarapala-statue` | 70 | 20244 | breathing, head turn, wings/tail sway, particles |
| Apsara | `apsara-dancer` | 62 | 19588 | breathing, head turn, wings/tail sway, particles |
| Rakshasa | `rakshasa-guardian` | 57 | 12051 | breathing, head turn, wings/tail sway, particles |
| Hujan Monsun | `spell-monsoon` | 59 | 7198 | float + spin + particles |
| Arjuna | `arjuna-archer` | 71 | 15706 | breathing, head turn, wings/tail sway, particles |
| Bhima | `bhima-mace` | 45 | 12446 | breathing, head turn, wings/tail sway, particles |
| Vajra | `artefact-vajra` | 33 | 12144 | float + spin + particles |
| Hanuman | `hanuman-hero` | 64 | 18888 | breathing, head turn, wings/tail sway, particles |
| Garuda | `garuda-sovereign` | 75 | 10254 | breathing, head turn, wings/tail sway, particles |
| Roh Lentera | `lantern-spirit` | 26 | 9834 | breathing, head turn, wings/tail sway, particles |
| Jiangshi | `jiangshi-hopper` | 43 | 10802 | breathing, head turn, wings/tail sway, particles |
| Huli Jing | `huli-jing-fox` | 59 | 19852 | breathing, head turn, wings/tail sway, particles |
| Qilin | `qilin-beast` | 74 | 24791 | breathing, head turn, wings/tail sway, particles |
| Persik Keabadian | `spell-peach` | 65 | 14504 | float + spin + particles |
| Nezha | `nezha-prince` | 67 | 16592 | breathing, head turn, wings/tail sway, particles |
| Penjaga Giok | `jade-lion` | 60 | 18300 | breathing, head turn, wings/tail sway, particles |
| Ruyi Jingu Bang | `artefact-ruyi` | 18 | 8416 | float + spin + particles |
| Sun Wukong | `sun-wukong-king` | 58 | 17986 | breathing, head turn, wings/tail sway, particles |
| Naga Qinglong | `qinglong-dragon` | 57 | 9630 | breathing, head turn, wings/tail sway, particles |
| Prajurit Jaguar | `jaguar-warrior` | 98 | 30566 | breathing, head turn, wings/tail sway, particles |
| Pendeta Kalender | `calendar-priest` | 76 | 22816 | breathing, head turn, wings/tail sway, particles |
| Prajurit Elang | `eagle-warrior` | 79 | 18028 | breathing, head turn, wings/tail sway, particles |
| Ular Obsidian | `obsidian-serpent` | 21 | 8518 | breathing, head turn, wings/tail sway, particles |
| Gerhana Matahari | `spell-eclipse` | 75 | 7752 | float + spin + particles |
| Cipactli | `cipactli-monster` | 105 | 15441 | breathing, head turn, wings/tail sway, particles |
| Ah Puch | `ah-puch-lord` | 119 | 41102 | breathing, head turn, wings/tail sway, particles |
| Macuahuitl | `artefact-macuahuitl` | 37 | 7436 | float + spin + particles |
| Quetzalcoatl | `quetzalcoatl-serpent` | 37 | 8120 | breathing, head turn, wings/tail sway, particles |
| Kukulkan | `kukulkan-serpent` | 38 | 6264 | breathing, head turn, wings/tail sway, particles |
| Naga Dua Sungai | `fusion-naga-dragon` | 74 | 15004 | breathing, head turn, wings/tail sway, particles |
| Elang Garuda Surya | `fusion-garuda-eagle` | 86 | 14910 | breathing, head turn, wings/tail sway, particles |
| Qilin Bersayap | `fusion-winged-qilin` | 95 | 28081 | breathing, head turn, wings/tail sway, particles |
| Naga Laut Timur | `fusion-sea-dragon` | 58 | 17210 | breathing, head turn, wings/tail sway, particles |
| Cipactli Kedalaman | `fusion-deep-cipactli` | 109 | 17571 | breathing, head turn, wings/tail sway, particles |
| Jaguar Bertanduk | `fusion-horned-jaguar` | 104 | 32270 | breathing, head turn, wings/tail sway, particles |

## Lembar riset per karakter

Sumber adalah sumber sekunder yang dapat diakses plus rujukan epik/kodeks bila tersedia; bukan tinjauan akademik menyeluruh. Setiap kartu juga membawa `canonicalForm` + `mustNotChange` di modul agar art 2D dan model 3D terkunci ke bentuk ini.

### Naga Sungai — Penjaga Arus Suci (`naga-sungai`, Hindu/Hindu, Common Unit)
- **Sumber:** https://mendel-qa.dev-ext.britannica.com/print/article/401527
- **Bentuk kanonik:** Semi-divine cobra being: hooded cobra form with 1–7+ heads fanned as a canopy, coiled serpent body, tied to waters and treasure-guarding.
- **Badan/kepala/anggota:** Hooded cobra, five hoods fanned as canopy, coiled serpent body, no legs
- **Pakaian:** None; gold-edged scales
- **Senjata/artefak:** Venomous bite (effect)
- **Simbol:** Waters, rivers, treasure-guarding; lotus
- **Warna:** Emerald green, gold, cream belly
- **Varian:** Half-human/half-cobra and 1-7+ head forms exist; chosen wholly serpentine
- **Batas sakral/hormat:** Semi-divine being: dignified, not a monster caricature
- **Tidak boleh diubah:** multi-hood cobra canopy; coiled serpent body, no legs; river/lotus setting
- **QA art vs riset:** Match: multi-hood canopy, river, lotus
- **QA model vs riset:** Match: hood canopy + coil, no legs
- **Flavour:** Sungai mengingat siapa yang menjaganya. Efek: Gigitan bisa: racun 1 (fx `poison1`, keywords poison)

### Penjaga Kuil — Dwarapala Gerbang (`penjaga-kuil`, Hindu/Hindu (Jawa), Common Unit)
- **Sumber:** https://en.wikisource.org/wiki/Page:South-Indian_Images_of_Gods_and_Goddesses.djvu/271
- **Bentuk kanonik:** Dvarapala door-guardian statue at a shrine entrance: massive stone figure, club/mace in hand, fierce guardian face, temple steps and pillars.
- **Badan/kepala/anggota:** Massive stone dwarapala statue, fierce guardian face, two arms
- **Pakaian:** Carved stone attire, marigold garland
- **Senjata/artefak:** Heavy mace/club
- **Simbol:** Temple gate, steps, pillars
- **Warna:** Weathered grey stone, moss, marigold orange
- **Varian:** Javanese dwarapala giant stone guardians; regional styles vary
- **Batas sakral/hormat:** Must read as statue, not living flesh
- **Tidak boleh diubah:** stone statue, not living flesh; mace/club in hand; temple gate setting
- **QA art vs riset:** Match: stone statue, mace, gate steps, garlands
- **QA model vs riset:** Match: grey stone, garland, mace; moss blobs stylised
- **Flavour:** Gerbang ini tidak pernah tidur. Efek: Perisai: -1 damage pertama (fx `shield`, keywords shield)

### Apsara — Penari Langit (`apsara`, Hindu/Hindu, Rare Unit)
- **Sumber:** https://mendel-preview.dev-ext.britannica.com/print/article/30851; https://en.wikipedia.org/wiki/Bidadari
- **Bentuk kanonik:** Celestial singer-dancer of Indra's court: youthful, elegant, graceful dance pose, flowing celestial garments, gold jewellery, lotus petals/clouds.
- **Badan/kepala/anggota:** Youthful elegant celestial dancer, graceful dance pose
- **Pakaian:** Modest flowing celestial garments, gold jewellery
- **Senjata/artefak:** None
- **Simbol:** Lotus petals, clouds, Indra's court
- **Warna:** Cream/gold dress in art, pink accents
- **Varian:** Celestial singer/dancer variants across Hindu/Buddhist traditions
- **Batas sakral/hormat:** No sexualised depiction; serene expression
- **Tidak boleh diubah:** elegant dance pose; modest flowing attire; gold jewellery, serene expression
- **QA art vs riset:** Match: modest dress, dance pose, petals
- **QA model vs riset:** Cream scarf ribbons can read wing-like at small size; no wings intended
- **Flavour:** Langkahnya membuat awan ikut menari. Efek: Tarian: sembuhkan unit segaris 2 (fx `healLane`, keywords heal, buff)

### Rakshasa — Penjaga Hutan Kuno (`rakshasa`, Hindu/Hindu, Rare Unit)
- **Sumber:** https://en.wikipedia.org/wiki/Rakshasa; https://www.divinityatlas.com/mythical-creatures/rakshasa-demon
- **Bentuk kanonik:** Powerful shape-shifting forest being of the epics: large fierce humanoid, dark skin, fangs/claws in fierce form; not all rakshasa are evil (Vibhishana, Ghatotkacha).
- **Badan/kepala/anggota:** Tall powerful humanoid, deep teal skin, small fangs, two arms (major figures may have more)
- **Pakaian:** Gold ornaments, dark lower cloth, bare torso
- **Senjata/artefak:** Curved sword lowered
- **Simbol:** Ancient forest
- **Warna:** Deep teal skin, gold
- **Varian:** Not all evil: Vibhishana is moral ally, Ghatotkacha fights for Pandavas; shape-shifters
- **Batas sakral/hormat:** Framed as noble forest guardian, never generic demon caricature
- **Tidak boleh diubah:** noble fierce humanoid, not caricature demon; dark teal skin + gold ornaments; curved sword lowered, forest setting
- **QA art vs riset:** Match: teal skin, fangs, sword, banyan forest
- **QA model vs riset:** Match after fix: teal torso (was red robe), fangs, sword
- **Flavour:** Hutan tua punya penjaganya sendiri. Efek: Amuk: +1 ATK saat terluka (fx `enrage`, keywords enrage, buff)

### Hujan Monsun — Berkat Musim Hujan (`hujan-monsun`, Hindu/Asia Selatan, Rare Spell)
- **Sumber:** https://whc.unesco.org/document/152004; https://thehistoryprofessor.com/article/the-connection-between-climate-and-the-development-of-early-southeast-asian-kingdoms/
- **Bentuk kanonik:** Seasonal monsoon rain over rice terraces and a distant temple: dark storm clouds, rain streaks, flooded green terraces.
- **Badan/kepala/anggota:** No figure: seasonal rain over rice terraces, temple silhouette
- **Pakaian:** -
- **Senjata/artefak:** -
- **Simbol:** Life-giving agricultural rain + storm
- **Warna:** Green terraces, grey storm sky
- **Varian:** Regional monsoon landscapes vary
- **Batas sakral/hormat:** No deity figure; rain as blessing and force (damage+heal effect)
- **Tidak boleh diubah:** rain + terraces + temple silhouette; no people; no deity figure
- **QA art vs riset:** Match: terraces, rain streaks, distant temple, no people
- **QA model vs riset:** Match: rain cloud, terraced mound, temple spire
- **Flavour:** Hujan datang, sawah bernapas lagi. Efek: 1 damage jalur musuh + sembuh kristal 2 (fx `spellMonsoon`, keywords heal)

### Arjuna — Pemanah Gandiva (`arjuna`, Hindu/Mahabharata, Epic Unit)
- **Sumber:** https://sacred-texts.com/book/the-mahabharata-book-4-virata-parva/section-xliii; https://itihasa.io/mahabharata/4/42
- **Bentuk kanonik:** Pandava archer prince: great golden bow Gandiva (gold-embellished, famed in Virata Parva), quiver of arrows, crown and armour, noble determined expression.
- **Badan/kepala/anggota:** Pandava archer prince, noble determined expression
- **Pakaian:** Gold crown and armour, quiver on back
- **Senjata/artefak:** Gandiva, great gold-embellished bow
- **Simbol:** Dawn battlefield
- **Warna:** Gold armour
- **Varian:** Gandiva obtained via Varuna/Agni tradition (Virata Parva)
- **Batas sakral/hormat:** No peacock feather (Krishna-associated)
- **Tidak boleh diubah:** large golden bow drawn; quiver on back; crown + gold armour
- **QA art vs riset:** Match: golden bow drawn, quiver, crown, no peacock feather
- **QA model vs riset:** Match: bow, quiver, crown, armour
- **Flavour:** Satu sasaran. Satu napas. Satu panah. Efek: Gandiva: serangan ganda sekali (fx `doubleOnce`, keywords double, hunt)

### Bhima — Kekuatan Pandawa (`bhima`, Hindu/Mahabharata, Epic Unit)
- **Sumber:** https://gitachat.in/characters/bhima; https://sanatana.ekatantra.com/deities/bhima
- **Bentuk kanonik:** Second Pandava, strongest of the brothers: huge broad-chested heavy-limbed man, long thick arms, great iron gada mace resting on shoulder.
- **Badan/kepala/anggota:** Huge broad-chested heavy-limbed human hero, long thick arms, fully human face
- **Pakaian:** Simple warrior attire
- **Senjata/artefak:** Great iron gada mace on shoulder
- **Simbol:** Forest clearing, calm strength
- **Warna:** Warm brown skin
- **Varian:** Fair like heated gold in some texts; Kathakali green pacha makeup for noble heroes
- **Batas sakral/hormat:** Human hero, never ape-like
- **Tidak boleh diubah:** massive broad build, biggest Pandava; heavy round-headed gada on shoulder; human hero, no animal features
- **QA art vs riset:** Match: massive human build, mace on shoulder, human face
- **QA model vs riset:** Match: bulky humanoid, big mace
- **Flavour:** Gunung pun minggir kalau ia lewat. Efek: Kuat: damage ke kristal +2 (fx `crystalBonus`, keywords crystal-damage, enrage)

### Vajra — Petir Indra (`vajra`, Hindu/Weda, Epic Artefact)
- **Sumber:** https://tricycle.org/article/himalayan-buddhist-art-101-vajra-scepter-part-1/; https://mandalaatlas.org/objects/vajra-and-bell/
- **Bentuk kanonik:** Indra's thunderbolt: short double-ended sceptre, central sphere/hub, prongs at each end curving inward to meet the central axis (five-pronged form), metal, symmetrical.
- **Badan/kepala/anggota:** Short double-ended symmetrical ritual object, central sphere/hub, prongs curving inward at both ends, no blade
- **Pakaian:** -
- **Senjata/artefak:** Indra's thunderbolt; five-pronged form chosen
- **Simbol:** Lotus pedestal, rays of light
- **Warna:** Gold
- **Varian:** Nine-pronged variant exists; later ritual sceptre form
- **Batas sakral/hormat:** Sacred object: respectful presentation, not loot/joke
- **Tidak boleh diubah:** symmetrical double-ended form; central sphere; inward-curving prongs, no blade
- **QA art vs riset:** Match: symmetrical prongs, lotus pedestal
- **QA model vs riset:** Match: lathe prongs both ends, lotus base
- **Flavour:** Petir yang tidak pernah patah. Efek: Unit Hindu +1 ATK (fx `artVajra`, keywords buff)

### Hanuman — Utusan Setia Rama (`hanuman`, Hindu/Ramayana, Legendary Unit)
- **Sumber:** https://www.britannica.com/question/How-does-Hanuman-appear-in-images-and-iconography; https://www.hinduofuniverse.com/hou/idols.html
- **Bentuk kanonik:** Revered vanara hero: monkey form standing erect like a human, red face in temple iconography, heroic build, gada mace, crown, leaping over the ocean to Lanka. Living deity — dignified only.
- **Badan/kepala/anggota:** Revered vanara hero, monkey form standing erect like a human, heroic build, warm red face
- **Pakaian:** Gold crown, orange sash/dhoti
- **Senjata/artefak:** Gada mace
- **Simbol:** Leap over ocean to Lanka
- **Warna:** Golden-brown fur, orange, gold
- **Varian:** Panchamukha five-faced form; carrying Sanjeevani mountain; chest torn revealing Rama/Sita - chosen single-faced leap
- **Batas sakral/hormat:** Living deity: dignified epithet, no cartoon monkey, no mockery/defeat jokes
- **Tidak boleh diubah:** erect heroic vanara, never cartoon monkey; gada mace + crown + orange sash; red-warm face, reverent pose; no mockery, no defeat jokes
- **QA art vs riset:** Match: erect leap over waves, mace, crown, sash
- **QA model vs riset:** Match after fix: fur torso (was orange robe), mace, tail, wave rings
- **Flavour:** Kesetiaan bisa melompati samudra. Efek: Terbang: lewati unit darat, Perisai (fx `hanumanLeap`, keywords flying, shield)

### Garuda — Raja Burung Langit (`garuda`, Hindu/Hindu, Legendary Unit)
- **Sumber:** https://www.hinduofuniverse.com/hou/idols.html; https://faith.shareyourgroup.com/devta/guide/symbols-and-vehicles/
- **Bentuk kanonik:** Divine eagle, vahana of Vishnu: eagle head and vast wings, humanoid golden body, white head, red wings in classic description, crown and gold ornaments.
- **Badan/kepala/anggota:** Divine eagle: white eagle head, vast red wings, golden humanoid torso
- **Pakaian:** Gold ornaments, crown
- **Senjata/artefak:** Wing wind (effect)
- **Simbol:** Vahana of Vishnu; sunrise clouds; no rider
- **Warna:** White head, red wings, golden body
- **Varian:** Classic description white head/red wings/golden body; regional variants
- **Batas sakral/hormat:** Reverent, awe-inspiring; no rider
- **Tidak boleh diubah:** eagle head + vast wings; white head, red-gold wings, golden body; crowned, reverent, no rider
- **QA art vs riset:** Match: white head, red-gold wings, golden torso
- **QA model vs riset:** Match after fix: golden torso, white head, red layered wings
- **Flavour:** Sayapnya membuka jalan di langit. Efek: Angin sayap: 2 damage satu jalur (fx `garudaWind`, keywords flying, multi-attack)

### Roh Lentera — Cahaya Festival (`roh-lentera`, Chinese/Tiongkok, Common Unit)
- **Sumber:** https://harperhe.com/chinese-lanterns-meaning/; https://eathealthy365.com/understanding-different-types-of-red-lantern/
- **Bentuk kanonik:** Round red paper lantern over a bamboo frame, gold tassels, warm flame inside; red = good fortune and warding off evil, round = wholeness/reunion.
- **Badan/kepala/anggota:** Round red paper/silk lantern over bamboo frame, flame inside, gold tassels
- **Pakaian:** -
- **Senjata/artefak:** -
- **Simbol:** Red = good fortune/warding evil; round = wholeness/reunion/full moon
- **Warna:** Red, gold
- **Varian:** Many regional lantern shapes; chosen round palace style
- **Batas sakral/hormat:** No readable characters
- **Tidak boleh diubah:** round red lantern + gold tassels; flame glow inside; no readable characters
- **QA art vs riset:** Match: round red lantern, flame, tassels, blank
- **QA model vs riset:** Match: ribbed red lantern, tassels, glow
- **Flavour:** Cahaya kecil pun bisa menuntun pulang. Efek: Saat mati: tarik 1 kartu (fx `deathDraw`, keywords draw)

### Jiangshi — Lompatan Malam (`jiangshi`, Chinese/Tiongkok, Common Unit)
- **Sumber:** https://storytellingdb.com/chinese-mythological-creatures/
- **Bentuk kanonik:** Reanimated corpse that hops with outstretched arms, drains qi (not blood), wears Qing-dynasty burial/official clothes with a paper talisman on the forehead.
- **Badan/kepala/anggota:** Hopping reanimated corpse, arms outstretched forward, stiff bounce
- **Pakaian:** Qing-dynasty official robe and hat, plain blank yellow talisman on forehead
- **Senjata/artefak:** Drains qi, not blood
- **Simbol:** Misty courtyard, night
- **Warna:** Dark teal robe, pale skin, yellow talisman
- **Varian:** Folk variants; talisman text in tradition but rendered blank to avoid fake writing
- **Batas sakral/hormat:** Spooky storybook, no gore; talisman must stay blank
- **Tidak boleh diubah:** arms stretched forward, hopping pose; Qing robe + hat; blank talisman on forehead
- **QA art vs riset:** Match: Qing robe/hat, blank talisman, hopping pose
- **QA model vs riset:** Match after fix: talisman widened/forward, arms forward, hop idle
- **Flavour:** Dengar lompatannya? Itu tandanya menjauh. Efek: Hisap qi: sembuh sebesar damage (fx `lifesteal`, keywords lifesteal, heal)

### Huli Jing — Rubah Sembilan Ekor (`huli-jing`, Chinese/Tiongkok, Rare Unit)
- **Sumber:** https://storytellingdb.com/chinese-mythological-creatures/; https://cathaypedia.com/beasts
- **Bentuk kanonik:** Fox spirit (huli jing / nine-tailed fox): elegant fox with exactly nine flowing tails, moonlight, plum blossoms; morally ambiguous, not purely evil.
- **Badan/kepala/anggota:** Elegant fox form with exactly nine flowing tails
- **Pakaian:** None; small collar in model
- **Senjata/artefak:** Charm aura (effect)
- **Simbol:** Moon, plum blossom, lanterns
- **Warna:** White/gold fox
- **Varian:** Morally ambiguous: early nine-tailed fox auspicious; later shapeshifter lore; also guardians
- **Batas sakral/hormat:** Fox form only, never sexualised human form
- **Tidak boleh diubah:** exactly nine tails; fox form, elegant; moon + plum blossom
- **QA art vs riset:** Match: white fox, nine-tail fan, blossoms
- **QA model vs riset:** Match: nine tails; tips recoloured pale (were gold balls)
- **Flavour:** Sembilan ekor, seribu cerita. Efek: Pesona: musuh segaris -1 ATK (fx `sirenAura`, keywords buff)

### Qilin — Pembawa Keberuntungan (`qilin`, Chinese/Tiongkok, Rare Unit)
- **Sumber:** https://cathaypedia.com/beasts; https://artsandculture.google.com/story/TQWxaaQ-UN1VyQ
- **Bentuk kanonik:** Gentle chimerical beast: deer-like body, single horn, dragon scales, ox tail, horse hooves; benevolent omen that avoids trampling living things.
- **Badan/kepala/anggota:** Deer-like gentle beast, exactly ONE curved horn, dragon/fish scales, ox tail, horse hooves
- **Pakaian:** -
- **Senjata/artefak:** None; benevolent, avoids trampling living things
- **Simbol:** Peonies, clouds, auspicious omen
- **Warna:** Green-gold scales, cream belly/mane
- **Varian:** Some sources describe antlers; canonical lock here is single horn
- **Batas sakral/hormat:** Gentle auspicious beast, not a war mount caricature
- **Tidak boleh diubah:** single horn; scales + hooves, no claws; gentle expression, mane
- **QA art vs riset:** Two horns generated; one painted out, verified single horn close-up
- **QA model vs riset:** Match: single horn, scales, hooves, beard; scale relief flattened after QA
- **Flavour:** Ia melangkah tanpa menginjak yang hidup. Efek: Aura lembut: sembuhkan kristal 2 (fx `healCrystal`, keywords heal, buff)

### Persik Keabadian — Buah Taman Langit (`persik-keabadian`, Chinese/Tiongkok, Rare Spell)
- **Sumber:** https://tattooclues.com/chinese-mythology-tattoo-ideas/
- **Bentuk kanonik:** Peach of Immortality from the Queen Mother of the West's garden: large ripe glowing peach on a gnarled branch, blossoms, cranes; grants longevity/immortality.
- **Badan/kepala/anggota:** Giant ripe peach on gnarled heavenly branch, blossoms, cranes
- **Pakaian:** -
- **Senjata/artefak:** -
- **Simbol:** Peaches of Immortality, Queen Mother of the West's garden
- **Warna:** Pink peach/blossom, dawn sky
- **Varian:** Bloom/ripen over thousands of years in variants; grant longevity/immortality
- **Batas sakral/hormat:** No people
- **Tidak boleh diubah:** one giant ripe peach on branch; blossoms + cranes; no people
- **QA art vs riset:** Match: giant peach, branch, cranes
- **QA model vs riset:** Match: peach, branch, cranes, petals
- **Flavour:** Satu gigitan, seribu tahun. Efek: Sembuhkan unit 3 + Perisai (fx `spellPeach`, keywords heal, shield)

### Nezha — Pangeran Teratai (`nezha`, Chinese/Tiongkok, Epic Unit)
- **Sumber:** https://mythsofchina.com/mythology/weapons
- **Bentuk kanonik:** Youthful lotus-reborn deity: hair in two buns, red Armillary Sash (Huntian Ling), Wind-Fire Wheels under feet, Fire-Tipped Spear, golden Universe Ring (Qiankun Circle).
- **Badan/kepala/anggota:** Youthful lotus-reborn deity, hair in two buns
- **Pakaian:** Red attire, red Armillary Sash (Huntian Ling)
- **Senjata/artefak:** Fire-Tipped Spear, Golden Universe Ring (Qiankun Circle), Wind-Fire Wheels under feet
- **Simbol:** Clouds, sea
- **Warna:** Red, gold, flame orange
- **Varian:** Three-heads/six-arms combat form exists; chosen normal youthful form with signature items
- **Batas sakral/hormat:** Youthful but dignified deity
- **Tidak boleh diubah:** two hair buns; red sash flowing; two flaming wheels under feet; spear + golden ring
- **QA art vs riset:** Match: double buns, red sash, fire wheels, spear, ring
- **QA model vs riset:** Match after fix: spear rotated visible, ring, sash, flaming wheels
- **Flavour:** Api kecil yang berani melawan laut. Efek: Roda api: pindah jalur + serangan ganda (fx `nezhaWheels`, keywords move, double, flying)

### Penjaga Giok — Singa Gerbang Kuil (`penjaga-giok`, Chinese/Tiongkok, Epic Unit)
- **Sumber:** https://en.wikipedia.org/wiki/Chinese_guardian_lion; https://www.chinasage.info/symbols/animals.htm
- **Bentuk kanonik:** Guardian lion (shishi): stylised stone lion statue at temple/palace entrance, curled mane, male lion with paw on embroidered ball; protective pair symbolism.
- **Badan/kepala/anggota:** Stylised guardian lion statue, curled mane, male paw on embroidered ball
- **Pakaian:** -
- **Senjata/artefak:** -
- **Simbol:** Temple/palace gate, red pillars, steps
- **Warna:** Pale jade green (game material variant)
- **Varian:** Traditional statues stone/marble/granite/bronze/iron; female with cub - chosen male with ball
- **Batas sakral/hormat:** Jade material is game-specific, documented as variant
- **Tidak boleh diubah:** stone lion statue, curled mane; paw on embroidered ball; seated guardian pose
- **QA art vs riset:** Match: jade lion, curled mane, ball, temple steps
- **QA model vs riset:** Match after fix: shorter tail, ball, plinth; stylised dog-like silhouette remains
- **Flavour:** Batu giok tidak pernah berkedip. Efek: Aura batu: unit segaris -1 damage (fx `jadeGuard`, keywords shield, buff)

### Ruyi Jingu Bang — Tongkat Emas Sakti (`ruyi-jingu-bang`, Chinese/Journey to the West, Epic Artefact)
- **Sumber:** https://mythsofchina.com/mythology/weapons; https://journeytothewestresearch.com/2018/05/
- **Bentuk kanonik:** Sun Wukong's gold-banded staff: iron pillar that changes size at will; novel form is black iron/steel with a golden ring at each end, astronomical charts and inscription (modern art often red-gold).
- **Badan/kepala/anggota:** Long staff floating among clouds and peach blossoms
- **Pakaian:** -
- **Senjata/artefak:** Gold-banded staff, size-changing, originally divine iron pillar measuring Eastern Sea
- **Simbol:** Cloud-scroll gold ends
- **Warna:** Red staff, gold bands (modern depiction)
- **Varian:** Novel form: black iron/steel, golden rings, astronomical charts + inscription - art/model use modern red-gold variant, no readable inscription
- **Batas sakral/hormat:** Documented variant mismatch vs novel; no fake inscription
- **Tidak boleh diubah:** long staff, gold bands at both ends; cloud-scroll ends in art; no readable inscription
- **QA art vs riset:** Match to modern variant; differs from novel black iron
- **QA model vs riset:** Match to art variant; cloud base
- **Flavour:** Kecil jadi jarum, besar jadi tiang langit. Efek: Unit Tiongkok +1 ATK (fx `artRuyi`, keywords buff)

### Sun Wukong — Raja Kera Agung (`sun-wukong`, Chinese/Journey to the West, Legendary Unit)
- **Sumber:** https://journeytothewestresearch.com/2018/05/; https://journeytothewestresearch.com/tag/golden-headband/page/3/
- **Bentuk kanonik:** Monkey King: monkey hero with golden circlet/fillet, golden chainmail armour (phoenix-feather cap in novel; tiger-skin kilt in pilgrim phase), Ruyi Jingu Bang staff, somersault cloud.
- **Badan/kepala/anggota:** Monkey King, monkey form, golden circlet/fillet
- **Pakaian:** Gold/red armour (king phase)
- **Senjata/artefak:** Long red-gold staff (modern depiction)
- **Simbol:** Somersault cloud, peach trees
- **Warna:** Gold armour, brown fur
- **Varian:** Novel: phoenix-feather cap + cloud boots (king), tiger-skin kilt + monk robe (pilgrim); modern depictions combine armour+circlet; novel staff black iron with gold rings
- **Batas sakral/hormat:** Dignified heroic, not cartoonish; staff colour variant documented
- **Tidak boleh diubah:** monkey form, golden circlet; gold armour; long staff, cloud
- **QA art vs riset:** Match: circlet, armour, staff, cloud
- **QA model vs riset:** Match after fix: staff visible across chest, circlet, armour, cloud, tail
- **Flavour:** Langit pun pernah ia tantang. Efek: Tongkat sakti: serangan ganda + pindah jalur (fx `wukongStaff`, keywords double, move)

### Naga Qinglong — Penjaga Timur (`naga-qinglong`, Chinese/Tiongkok, Legendary Unit)
- **Sumber:** https://chinesebestiary.com/creatures/qinglong/; https://storytellingdb.com/chinese-mythological-creatures/
- **Bentuk kanonik:** Azure Dragon of the East, one of Four Symbols: serpentine blue-green scaled body, deer antlers, whiskers, four clawed legs, no wings, spring/wood/rain, pearl.
- **Badan/kepala/anggota:** Serpentine blue-green dragon, deer antlers, whiskers, four clawed legs, NO wings
- **Pakaian:** -
- **Senjata/artefak:** Rain/water association
- **Simbol:** Azure Dragon of East, Four Symbols, spring/wood/rain, pearl
- **Warna:** Blue-green, cream belly
- **Varian:** Composite anatomy: camel/ox head elements, carp scales, eagle claws, tiger paws, ox ears
- **Batas sakral/hormat:** Never add Western wings
- **Tidak boleh diubah:** serpentine body, no wings; antlers + whiskers; blue-green scales, pearl, rain clouds
- **QA art vs riset:** Match: antlers, whiskers, pearl, rain, no wings
- **QA model vs riset:** Match: antlers, whiskers, pearl, clawed legs, no wings
- **Flavour:** Musim semi datang bersama hujannya. Efek: Hujan musim semi: 1 damage semua jalur + sembuh 2 (fx `qinglongRain`, keywords heal, multi-attack)

### Prajurit Jaguar — Ksatria Ocelotl (`prajurit-jaguar`, AztecMaya/Mexica (Aztek), Common Unit)
- **Sumber:** https://en.wikipedia.org/wiki/Jaguar_warrior
- **Bentuk kanonik:** Mexica jaguar warrior (ocelotl): elite warrior in jaguar-pelt suit with jaguar-head helmet (face through open jaws), round chimalli shield, macuahuitl club.
- **Badan/kepala/anggota:** Mexica elite warrior, face through jaguar-head helmet jaws
- **Pakaian:** Jaguar-pelt suit (ocelotl)
- **Senjata/artefak:** Round chimalli shield, macuahuitl (spears/atlatl also used)
- **Simbol:** Stepped pyramid, dawn
- **Warna:** Spotted jaguar gold/brown
- **Varian:** Jaguar associated with Tezcatlipoca and animal strength
- **Batas sakral/hormat:** No captive-sacrifice focus in art/flavour
- **Tidak boleh diubah:** jaguar pelt suit + head helmet; round shield; macuahuitl club
- **QA art vs riset:** Match: pelt suit, helmet, shield, club, pyramid
- **QA model vs riset:** Match: spotted suit, helmet, shield, club
- **Flavour:** Bayangan hutan, langkah tanpa suara. Efek: Lacak: serang unit terlemah (fx `huntWeak`, keywords hunt)

### Pendeta Kalender — Pembaca Bintang (`pendeta-kalender`, AztecMaya/Maya, Common Unit)
- **Sumber:** https://chichenitza-guide.com/what-to-see/el-caracol/; https://fiveable.me/lists/significant-mayan-artifacts
- **Bentuk kanonik:** Maya priest-astronomer/daykeeper: white cotton attire, jade jewellery, quetzal-feather headdress, calendar/codex knowledge, observatory (El Caracol) alignments for Venus/sun.
- **Badan/kepala/anggota:** Maya priest-astronomer/daykeeper
- **Pakaian:** White cotton attire, jade jewellery, quetzal feather headdress
- **Senjata/artefak:** -
- **Simbol:** Plain calendar rings/dots, round observatory, stars; interlocking calendars, Venus/sun tracking, Dresden Codex tables
- **Warna:** White, jade green, quetzal green
- **Varian:** Jade = breath/life/maize, highly precious; quetzal feathers prestigious
- **Batas sakral/hormat:** Scholar framing; no sacrificial stereotypes; no fake glyphs
- **Tidak boleh diubah:** jade + quetzal feather headdress; calendar disc, no fake glyphs; observatory/stars
- **QA art vs riset:** Match: white attire, jade, headdress, plain calendar ring, observatory
- **QA model vs riset:** Match: headdress, calendar disc, white robe
- **Flavour:** Waktu adalah roda, ia membaca putarannya. Efek: Saat masuk: tarik 1 kartu (fx `drawOnEnter`, keywords draw, buff)

### Prajurit Elang — Ksatria Cuauhtli (`prajurit-elang`, AztecMaya/Mexica (Aztek), Rare Unit)
- **Sumber:** https://en.wikipedia.org/wiki/Eagle_warrior
- **Bentuk kanonik:** Mexica eagle warrior (cuauhtli): eagle-feather suit, eagle-head helmet with open beak, feather-adorned round shield, macuahuitl/spear; eagle = sun symbol.
- **Badan/kepala/anggota:** Mexica elite warrior, eagle-head helmet with open beak
- **Pakaian:** Brown/white feathered suit (cuauhtli), feather wings
- **Senjata/artefak:** Round shield, spear/macuahuitl
- **Simbol:** Eagle = sun; pyramid, sky
- **Warna:** Brown/white feathers, yellow beak
- **Varian:** Elite military order like jaguar warriors
- **Batas sakral/hormat:** Distinct from jaguar warrior: no pelt, no spots
- **Tidak boleh diubah:** eagle-head helmet, open beak; feather suit + feather wings; round shield
- **QA art vs riset:** First sheet duplicated jaguar; regenerated sheet distinct eagle warrior verified
- **QA model vs riset:** Match: eagle helmet, feather wings, shield
- **Flavour:** Matahari punya prajuritnya sendiri. Efek: Serangan pertama +1 damage (fx `firstStrike`, keywords buff, flying)

### Ular Obsidian — Sisik Kaca Hitam (`ular-obsidian`, AztecMaya/Mesoamerika, Rare Unit)
- **Sumber:** https://travelmexicosolo.com/toughest-aztec-warriors-of-all-time/
- **Bentuk kanonik:** Invented guardian serpent of black obsidian (volcanic glass) with turquoise inlay bands, coiled on temple stones in jungle; obsidian/turquoise are prized Mesoamerican materials.
- **Badan/kepala/anggota:** Glossy black serpent coiled on temple stones
- **Pakaian:** Turquoise inlay bands
- **Senjata/artefak:** Venom + shield (effect)
- **Simbol:** Obsidian volcanic glass; turquoise prized Mesoamerican material; jungle, red flowers
- **Warna:** Black gloss, turquoise
- **Varian:** Invented/game-original guardian inspired by materials, NOT a named ancient creature - labelled honestly
- **Batas sakral/hormat:** Must not be presented as canonical deity
- **Tidak boleh diubah:** glossy black serpent; turquoise bands; coiled temple-stone pose
- **QA art vs riset:** Match: black gloss, turquoise bands, temple stones
- **QA model vs riset:** Match: black coil, turquoise bands, red eyes
- **Flavour:** Hitam mengkilap seperti malam tanpa bulan. Efek: Gigitan bisa: racun 1, Perisai (fx `poison1`, keywords poison, shield)

### Gerhana Matahari — Siang Menjadi Malam (`gerhana-matahari`, AztecMaya/Maya, Rare Spell)
- **Sumber:** https://archaeologymag.com/2025/10/maya-astronomers-predicted-solar-eclipses/; https://phys.org/news/2025-10-mayans-accurately-solar-eclipses-centuries.html
- **Bentuk kanonik:** Solar eclipse over a stepped pyramid: black moon disc, bright corona, twilight birds; Maya Dresden Codex eclipse tables predicted eclipses centuries ahead.
- **Badan/kepala/anggota:** Black moon disc + corona over stepped pyramid, birds in twilight
- **Pakaian:** -
- **Senjata/artefak:** -
- **Simbol:** Dresden Codex eclipse tables predicted eclipses accurately over centuries
- **Warna:** Black disc, gold corona, twilight
- **Varian:** Eclipse/lunar tables in codex tradition
- **Batas sakral/hormat:** No people/sacrifice imagery
- **Tidak boleh diubah:** black disc + corona ring; pyramid silhouette; no people, no sacrifice imagery
- **QA art vs riset:** Match: eclipse, pyramid silhouette, birds
- **QA model vs riset:** Match: black disc, corona spikes, pyramid, birds
- **Flavour:** Bahkan matahari bisa disembunyikan. Efek: Musuh segaris -2 ATK 1 ronde (fx `spellFog`, keywords freeze, buff)

### Cipactli — Monster Laut Purba (`cipactli`, AztecMaya/Mexica (Aztek), Epic Unit)
- **Sumber:** https://en.wikipedia.org/wiki/Cipactli; https://mexicounexplained.com/cipactli-multipurpose-monster-of-mesoamerica/
- **Bentuk kanonik:** Primordial sea monster: part crocodilian, part fish, part toad/frog, always hungry, an extra mouth at every joint; earth created from its body.
- **Badan/kepala/anggota:** Primordial part-crocodilian, part-fish, part-toad monster; extra toothed mouth at every joint; always hungry
- **Pakaian:** -
- **Senjata/artefak:** Joint mouths
- **Simbol:** Earth created from its body; first day sign Cipactli; primeval ocean
- **Warna:** Green-grey scales, cream belly
- **Varian:** Creation-myth variants
- **Batas sakral/hormat:** Joint mouths are defining trait, must remain
- **Tidak boleh diubah:** crocodile head + fish fins + toad body; extra mouths at joints; primeval ocean
- **QA art vs riset:** Art lacked joint mouths; small mouths painted at leg joints
- **QA model vs riset:** Match: croc head, fins, joint mouths with teeth, belly
- **Flavour:** Dunia dibangun di atas punggungnya. Efek: Pusaran purba: tarik musuh ke jalurnya (fx `pull`, keywords pull, multi-attack)

### Ah Puch — Penguasa Xibalba (`ah-puch`, AztecMaya/Maya, Epic Unit)
- **Sumber:** https://mayan.org/gods/ah-puch/; https://www.divinityatlas.com/deities/ah-puch
- **Bentuk kanonik:** Maya death lord (God A / Yum Kimil): skeletal or bloated corpse form, black decay spots, bells hung on body, percentage-sign closed eyes, moan owl companion, cenote/Xibalba.
- **Badan/kepala/anggota:** Skeletal death lord, bells on body, dark decay spots, owl companion
- **Pakaian:** -
- **Senjata/artefak:** Execute effect
- **Simbol:** Xibalba/Metnal, cenote, marigolds; percentage-sign closed eyes in codices
- **Warna:** Bone white, gold bells, dark spots
- **Varian:** God A/Yum Kimil/Kisin/Cizin regional variants; name/form are scholarly consolidations; bloated-corpse variant exists
- **Batas sakral/hormat:** Eerie, no gore
- **Tidak boleh diubah:** skeletal form + bells; owl companion; decay spots, no gore
- **QA art vs riset:** Match: skeleton, bells, owl, cenote, marigolds
- **QA model vs riset:** Match: skeleton, bells, belly, owl, decay spots
- **Flavour:** Loncengnya berbunyi sebelum ia tiba. Efek: Sentuhan maut: bunuh unit HP<=2 (fx `execute`, keywords execute, revive)

### Macuahuitl — Pedang Kayu Obsidian (`macuahuitl`, AztecMaya/Mexica (Aztek), Epic Artefact)
- **Sumber:** https://travelmexicosolo.com/toughest-aztec-warriors-of-all-time/
- **Bentuk kanonik:** Wooden club/sword lined with sharp obsidian volcanic-glass blades set into the edges, about a metre long, used with round chimalli shield.
- **Badan/kepala/anggota:** Flat wooden paddle club edged with obsidian blades both sides
- **Pakaian:** -
- **Senjata/artefak:** About a metre in many descriptions; larger two-handed versions exist; used with round chimalli shield
- **Simbol:** Woven mat, feather shield, sunlight
- **Warna:** Wood brown, black obsidian
- **Varian:** Blade count/length variants
- **Batas sakral/hormat:** Flat paddle form canonical; art blades somewhat spiky stylisation
- **Tidak boleh diubah:** flat wooden paddle form; obsidian blades along both edges; round feather shield beside it
- **QA art vs riset:** Match: paddle, obsidian edges, shield, mat
- **QA model vs riset:** Match: paddle with obsidian teeth, shield, mat disc
- **Flavour:** Kayu dan kaca gunung, setajam baja. Efek: Unit Aztek-Maya +1 ATK (fx `artMacuahuitl`, keywords buff)

### Quetzalcoatl — Ular Berbulu Fajar (`quetzalcoatl`, AztecMaya/Mexica (Aztek), Legendary Unit)
- **Sumber:** https://mayan.org/myths/feathered-serpent/; https://www.herzwandler.net/en/world-religions/gods/quetzalcoatl/
- **Bentuk kanonik:** Feathered serpent (Nahuatl quetzalli = quetzal feathers + coatl = serpent): great serpent sheathed in iridescent green quetzal plumes, wind/Venus associations; distinct from Maya Kukulkan.
- **Badan/kepala/anggota:** Mexica feathered serpent sheathed in iridescent green quetzal plumes, feather crest
- **Pakaian:** -
- **Senjata/artefak:** Wind (effect)
- **Simbol:** quetzalli+coatl; wind/Venus; dawn clouds, temple city
- **Warna:** Emerald green feathers
- **Varian:** Ehecatl wind aspect: red beak mask, conch ornament, pointed hat - chosen serpent itself; distinct from Kukulkan
- **Batas sakral/hormat:** Related feathered-serpent tradition, NOT identical to Kukulkan
- **Tidak boleh diubah:** serpent body covered in green quetzal feathers; feather crest; dawn wind swirls, temples
- **QA art vs riset:** Feather fringe painted along back after QA
- **QA model vs riset:** Match: green serpent, feather crest/fringe, wind rings
- **Flavour:** Angin pagi membawa namanya. Efek: Angin fajar: 2 damage satu jalur + sembuh kristal 2 (fx `quetzalWind`, keywords flying, heal)

### Kukulkan — Ular Berbulu Maya (`kukulkan`, AztecMaya/Maya, Legendary Unit)
- **Sumber:** https://mayan.org/myths/feathered-serpent/
- **Bentuk kanonik:** Yucatec Maya feathered serpent (k'uk' = quetzal feather, kan = serpent): serpent with quetzal feathers, El Castillo equinox shadow-serpent descending the staircase to carved head; not identical to Quetzalcoatl.
- **Badan/kepala/anggota:** Yucatec Maya feathered serpent, green quetzal feathers, descending pyramid staircase
- **Pakaian:** -
- **Senjata/artefak:** Freeze/rain (effect)
- **Simbol:** k'uk'+kan; wind, rain, Venus; El Castillo equinox shadow serpent to carved head
- **Warna:** Turquoise-green feathers, limestone pyramid
- **Varian:** Regional Maya variants
- **Batas sakral/hormat:** Distinct from Quetzalcoatl despite shared symbolism
- **Tidak boleh diubah:** feathered serpent, turquoise-green; descending pyramid staircase; sun shaft + rain clouds
- **QA art vs riset:** Plain serpent initially; emerald feather fringe/crest painted on
- **QA model vs riset:** Match: feather crest, pyramid steps, turquoise body
- **Flavour:** Bayangannya turun, musim berganti. Efek: Turun piramida: bekukan satu jalur (fx `freezeLane`, keywords freeze, flying)

### Naga Dua Sungai — Fusion Hindu–Tiongkok (`naga-dua-sungai`, Fusion/Hindu × Tiongkok, Legendary Fusion)
- **Sumber:** https://mendel-qa.dev-ext.britannica.com/print/article/401527; https://chinesebestiary.com/creatures/qinglong/
- **Bentuk kanonik:** Fusion of Naga Sungai (multi-hood cobra canopy) + Naga Qinglong (antlers, whiskers, blue-green dragon body, rain).
- **Badan/kepala/anggota:** Fusion: Naga multi-hood canopy + Qinglong antlers/whiskers/blue-green dragon body
- **Pakaian:** -
- **Senjata/artefak:** Poison rain (effect)
- **Simbol:** River mist, rain
- **Warna:** Emerald + blue-green
- **Varian:** Game-original fusion; both ingredient traits must stay recognisable
- **Batas sakral/hormat:** Fusion, not a canonical being
- **Tidak boleh diubah:** cobra hood canopy; dragon antlers + whiskers; river rain
- **QA art vs riset:** Match: hood canopy, antlers, whiskers, rain
- **QA model vs riset:** Match: hood canopy, dragon body, pearl
- **Flavour:** Dua sungai, satu arus. Efek: Hujan bisa: racun 1 satu jalur (fx `poisonLane`, keywords poison, heal)

### Elang Garuda Surya — Fusion Hindu–Aztek (`elang-garuda-surya`, Fusion/Hindu × Mexica, Epic Fusion)
- **Sumber:** https://www.hinduofuniverse.com/hou/idols.html; https://en.wikipedia.org/wiki/Eagle_warrior
- **Bentuk kanonik:** Fusion of Garuda (golden wings, crowned eagle head) + Prajurit Elang (feather armour, round shield).
- **Badan/kepala/anggota:** Fusion: Garuda golden wings/crowned white eagle head + eagle warrior feather armour/shield
- **Pakaian:** Feather armour
- **Senjata/artefak:** Round shield
- **Simbol:** Sunrise
- **Warna:** Gold, red-brown wings, white head
- **Varian:** Game-original fusion
- **Batas sakral/hormat:** Reverent Garuda traits preserved
- **Tidak boleh diubah:** vast golden wings; crowned eagle head; round shield + feather armour
- **QA art vs riset:** Match: crowned eagle head, wings, shield
- **QA model vs riset:** Match: garuda figure + shield
- **Flavour:** Dua langit, satu matahari. Efek: Terbang: lewati unit darat, serangan pertama +1 (fx `griffin`, keywords flying, buff)

### Qilin Bersayap — Fusion Tiongkok–Yunani (`qilin-bersayap`, Fusion/Tiongkok × Yunani, Epic Fusion)
- **Sumber:** https://cathaypedia.com/beasts
- **Bentuk kanonik:** Fusion of Qilin (single horn, scales, hooves) + Pegasus (white feathered wings).
- **Badan/kepala/anggota:** Fusion: Qilin single horn/scales/hooves + Pegasus white wings
- **Pakaian:** -
- **Senjata/artefak:** Heal (effect)
- **Simbol:** Clouds, peonies
- **Warna:** Green-gold, white wings
- **Varian:** Game-original fusion
- **Batas sakral/hormat:** Single horn lock preserved
- **Tidak boleh diubah:** qilin body + single horn; large white wings; clouds + peonies
- **QA art vs riset:** Match: single horn, white wings, scales
- **QA model vs riset:** Match: winged quadruped, single horn; scale relief flattened
- **Flavour:** Keberuntungan kini bisa terbang. Efek: Terbang: lewati unit darat, sembuh kristal 2 (fx `flyingHeal`, keywords flying, heal)

### Naga Laut Timur — Fusion Tiongkok–Yunani (`naga-laut-timur`, Fusion/Tiongkok × Yunani, Legendary Fusion)
- **Sumber:** https://chinesebestiary.com/creatures/qinglong/
- **Bentuk kanonik:** Fusion of Naga Qinglong (azure dragon, pearl, antlers) + Kraken (great tentacles, storm sea).
- **Badan/kepala/anggota:** Fusion: Qinglong azure dragon/pearl/antlers + Kraken tentacles/storm sea
- **Pakaian:** -
- **Senjata/artefak:** Root (effect)
- **Simbol:** Storm sea, pearl
- **Warna:** Azure blue
- **Varian:** Game-original fusion
- **Batas sakral/hormat:** No Western wings
- **Tidak boleh diubah:** azure dragon head + pearl; octopus tentacles below; storm sea
- **QA art vs riset:** Match: antlers, whiskers, tentacles, pearl
- **QA model vs riset:** Match: dragon + tentacles, pearl
- **Flavour:** Badai timur bangun dari kedalaman. Efek: Tentakel badai: kunci 2 unit musuh (fx `root2`, keywords root, multi-attack)

### Cipactli Kedalaman — Fusion Aztek–Yunani (`cipactli-kedalaman`, Fusion/Mexica × Yunani, Legendary Fusion)
- **Sumber:** https://en.wikipedia.org/wiki/Cipactli
- **Bentuk kanonik:** Fusion of Cipactli (crocodile-fish-toad, joint mouths) + Charybdis (whirlpool vortex).
- **Badan/kepala/anggota:** Fusion: Cipactli croc-fish-toad/joint mouths + Charybdis whirlpool
- **Pakaian:** -
- **Senjata/artefak:** Pull + multi-attack (effect)
- **Simbol:** Whirlpool vortex, lightning
- **Warna:** Deep teal
- **Varian:** Game-original fusion
- **Batas sakral/hormat:** Joint mouths preserved
- **Tidak boleh diubah:** crocodile-fish body + dorsal fin; whirlpool around body; lightning storm sea
- **QA art vs riset:** Joint mouths painted; whirlpool clear
- **QA model vs riset:** Match: cipactli body, whirlpool rings
- **Flavour:** Pusaran pun takut padanya. Efek: Pusaran: tarik musuh + serang 2 target (fx `pull`, keywords pull, multi-attack)

### Jaguar Bertanduk — Fusion Aztek–Yunani (`jaguar-bertanduk`, Fusion/Mexica × Yunani, Epic Fusion)
- **Sumber:** https://en.wikipedia.org/wiki/Jaguar_warrior
- **Bentuk kanonik:** Fusion of Prajurit Jaguar (jaguar pelt, shield, obsidian club) + Minotaur Muda (bull horns, labyrinth).
- **Badan/kepala/anggota:** Fusion: jaguar warrior pelt/shield/macuahuitl + Minotaur bull horns/labyrinth
- **Pakaian:** Jaguar pelt
- **Senjata/artefak:** Shield, obsidian club
- **Simbol:** Labyrinth stone walls
- **Warna:** Spotted gold, bone horns
- **Varian:** Game-original fusion
- **Batas sakral/hormat:** No sacrifice focus
- **Tidak boleh diubah:** jaguar pelt + bull horns; round shield + obsidian club; labyrinth walls
- **QA art vs riset:** Match: horns, pelt, shield, labyrinth
- **QA model vs riset:** Match: horns, spotted suit, shield, labyrinth pillars
- **Flavour:** Labirin tidak lagi menahannya. Efek: Amuk: +1 ATK saat terluka, lacak unit terlemah (fx `enrage`, keywords enrage, hunt)

