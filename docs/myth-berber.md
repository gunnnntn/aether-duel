# Aether Duel — Mitologi Berber (Amazigh / Imazighen)

Modul: `game/src/myth-berber.js` (`window.AD.MYTH_BERBER` / `module.exports`).
8 kartu kubu Berber (Common 2 · Rare 2 · Epic 2 · Legendary 2; 6 Unit +
1 Spell + 1 Artefact) + 2 kartu Fusion lintas-mitologi ciptaan game.
Skema kartu sama persis `cards.js`; koordinator yang mengintegrasikan
(modul ini tidak mengubah `data.js`/`cards.js`). Art belum dibuat:
`assets/art/<slug>.jpg` + `assets/cards/<slug>.jpg` mengikuti
`ART_SPECS` + `RESEARCH` di modul, teks/angka typeset UI.

## Kejujuran riset (baca dulu)

Amazigh adalah budaya **hidup** (bahasa Tamazight, aksara Tifinagh,
identitas Imazighen), bukan mitologi mati yang bebas dikarang. Sumber
kuno tipis dan tidak seragam: tidak ada satu pantheon/scripture Berber.
Karena itu roster ini membedakan tegas: (1) figur/rite teratestasi,
(2) tokoh sejarah, (3) hewan/institusi nyata, (4) ciptaan game berlabel.

- **Anzar** = personifikasi hujan (kata maskulin; *agellid n ugfur*,
  "raja hujan" dalam sebagian tuturan). Legenda Kabylie: Anzar
  menginginkan gadis di sungai, sungai mengering saat ditolak, lalu
  hujan/pelangi datang; pelangi disebut *tislit n unzar*, "pengantin
  Anzar". Sarjana berhati-hati: Laoust "personifies the Rain",
  Westermarck memperingatkan personifikasi ≠ pendewaan. Tradisi tidak
  menggambar Anzar sebagai manusia → kartu berbentuk **kolom awan
  hujan hidup + lengkung pelangi**, bukan raja langit berjanggut.
- **Gurzil/Agurzil**: Corippus, *Iohannis* (abad ke-6) — Laguatan
  Tripolitania membawa citranya **berbentuk banteng** ke pertempuran
  melawan Romawi (546 M), menganggapnya keturunan Ammon dan seekor
  sapi; ketua-imam Ierna tewas menyelamatkan citra itu. Sebutan
  "dewa banteng" diperdebatkan sarjana; relief dewa bertanduk di
  Volubilis/Banasa hanya identifikasi tentatif (diragukan Camps);
  pusat kultus Ghirza adalah dugaan. Kartu = banteng utuh, bukan
  manusia berkepala banteng, tanpa tanduk domba Ammon, tanpa adegan
  pengorbanan.
- **Taslit n Anzar / Taghonja**: rite meminta hujan — sendok kayu
  besar (*agenja*) didandani pengantin, diarak perempuan+anak sambil
  bernyanyi, diperciki air. Nama/bentuk beda per daerah (taghonja,
  talgunja, om tangou; di sebagian tempat gadis yang didandani).
  Ditampilkan hormat sebagai boneka sendok-pengantin + hujan pertama,
  bukan bahan lelucon, tanpa teks suci karangan.
- **Dihya (al-Kahina)** = ratu/pemimpin militer Amazigh abad ke-7 dari
  Aurès yang melawan penaklukan Umayyah dan mengalahkan Hasan ibn
  al-Nu'man lebih dari sekali; wafat ±702–705. Dikenal terutama lewat
  sejarawan Arab belakangan; asal/agamanya diperdebatkan dan
  dipolitisasi. Kartu = panglima perempuan dewasa bermartabat,
  **bukan dewi/penyihir**, tanpa klaim agama, tanpa kostum seksual.
- **Yaz ⵣ** = huruf Tifinagh untuk bunyi "z", lambang modern manusia
  merdeka (figur berdiri, lengan terbuka), pusat bendera Amazigh
  (diadopsi 1997; biru laut/langit, hijau gunung, kuning Sahara, merah
  kehidupan/perlawanan). Makna "manusia merdeka" adalah reapropriasi
  modern, bukan terbukti makna kuno. Dipakai **sekali, digambar
  benar**; dilarang kata Tifinagh palsu. Presentasi batu berdiri
  adalah ciptaan game.
- **Agadir** (jamak igoudar) = lumbung bersama berbenteng masyarakat
  Amazigh Atlas/Anti-Atlas, dijaga *amin* terpilih; ksar Aït
  Benhaddou (UNESCO 1987) contoh arsitektur tanahnya. Penjaga di
  kartu adalah individu generik ciptaan, institusinya nyata.
- **Singa Atlas/Barbary** (*izem* = singa): singa Afrika Utara yang
  punah di alam liar (terakhir ditembak tercatat 1942 di Maroko;
  mungkin bertahan sampai 1960-an), dulu hidup di pegunungan/gurun
  dari Maroko sampai Mesir. Dignified, tanpa framing trofi/perburuan.
- **Fennec**: hewan nyata Sahara bertelinga sangat besar; tanpa klaim
  mitos.
- Yang **sengaja tidak dipakai**: Tanit/Baal Hammon (Punik/Kartago,
  bukan murni Berber), Atlas/Athena/Poseidon/Triton (klaim asal Libya
  dari penulis Yunani seperti Herodotus — menarik, tapi akan
  mengaburkan kubu Yunani yang sudah ada), Tafukt/Ayyur (matahari/
  bulan yang menurut Herodotus disembah Libya kuno — layak ekspansi
  berikutnya, roster ini memilih figur yang lebih khas), Mastiman/
  Sinifere (nama perang Corippus yang terlalu tipis + kaitan
  pengorbanan manusia yang tidak pantas dijadikan kartu).

## Roster & balance

Rumus blueprint: `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target rasio 0,90–1,10. Dihitung ulang
dari modul (`validateExpansion()` → `[]`, terverifikasi Node +
Three.js vendor untuk semua `buildModel` + `idle(t)`).

| Kartu | Rarity | Tipe | Cost | ATK/HP | Eff | Rasio | Efek |
|---|---|---|---|---|---|---|---|
| Penjaga Agadir | Common | Unit | 2 | 1/4 | 0,6 | 1,000 | Perisai: −1 damage pertama |
| Fennec Sahara | Common | Unit | 2 | 3/2 | 0,4 | 1,042 | Lacak: serang unit terlemah |
| Singa Atlas | Rare | Unit | 4 | 5/4 | 1,0 | 1,022 | Amuk: +1 ATK saat terluka |
| Taslit n Anzar | Rare | Spell | 3 | – | 6,6 | 0,957 | Sembuhkan kristal 3, unit segaris +1 HP |
| Dihya | Epic | Unit | 5 | 4/6 | 2,4 | 1,009 | Tarik 1 kartu, musuh segaris −1 ATK |
| Batu Yaz | Epic | Artefact | 4 | – | 8,5 | 0,944 | Unit Berber +1 HP, kebal dibekukan |
| Anzar | Legendary | Unit | 8 | 5/8 | 4,6 | 0,920 | 2 damage satu jalur, sembuhkan kristal 3 |
| Gurzil | Legendary | Unit | 8 | 7/7 | 3,8 | 0,943 | 2 damage ke kristal di jalurnya |
| Singa Hujan Atlas | Epic | Fusion | 5 | 4/5 | 2,8 | 0,973 | Terbang lewati unit darat |
| Raja Hujan Samudra | Legendary | Fusion | 8 | 6/8 | 4,6 | 0,977 | 2 damage semua jalur musuh |

Rasio min 0,920 (Anzar), maks 1,042 (Fennec), rata-rata 0,976.
Legendary membayar efek penentu permainan; common efisien tapi rapuh —
sejalan pola katalog Yunani. Identitas kubu: **hujan yang menyembuhkan
+ ketahanan komunitas** (heal/buff/shield), diimbangi satu penyerbu
kristal (Gurzil) agar tidak pasif total.

`fx` baru yang perlu implementasi engine (fallback terdekat):
`spellTaghonja` (→ `healCrystal` + buff segaris), `artYaz` (→ buff HP
kubu), `dihyaForesight` (→ draw + `sirenAura`), `anzarRain` (→
`zeusLane` + `healCrystal`), `gurzilCharge` (→ crystal-damage segaris).
`shield`/`huntWeak`/`enrage`/`flying` memakai kunci yang sudah ada.

## Hero power, arena, voice, fusion

- **Hero power — Hujan Anzar** (2 energi): 1 damage ke unit musuh di
  jalur terpadat + sembuhkan kristal terlemah 2; tanpa unit musuh:
  sembuhkan kristal 3. Setara Poseidon, tidak strictly-better.
- **Arena — Ksar & Agadir Atlas** (unlock: menang melawan Berber):
  palet format `arenas.js` persis; menara ksar tanah liat berturret
  meruncing di batu tepi, siluet agadir di puncak belakang kristal
  lawan, punggungan Atlas bersalju + pelangi samar, palem kurma/argan,
  wadi kering. Pilar tanah rammed-earth berkapital crenellated
  bertahap, satu Yaz ⵣ merah benar di tengah lintel, plinth menyatu
  lantai, tidak pernah di jalur/depan kristal. Motif belah ketupat
  abstrak saja — **tidak menyalin pola tato/karpet**.
- **Voice** (`audio.js` `{f,t}` + karakter): Berber 147 Hz triangle
  (nyanyian gunung hangat), Anzar 98 Hz sine (gemuruh hujan, bukan
  klaim suara manusia), Gurzil 73 Hz sawtooth (lenguh rendah + drum),
  Dihya 196 Hz triangle (alto panglima tegas), Singa Atlas 82 Hz.
- **Fusion** (ciptaan, berlabel): Singa Hujan Atlas = Singa Atlas +
  Pegasus (min combined cost 5, +1 energi); Raja Hujan Samudra =
  Anzar + Poseidon (min 8, +1 energi). Fusion kedua tetap tanpa wajah
  manusia demi batas Anzar.

## Spesifikasi 2D + 3D (wajib cocok dengan riset)

Per kartu ada `RESEARCH[id]` (form/kepala/badan/anggota/pakaian/
senjata/simbol/warna/varian/batas/mustNotChange), `ART_SPECS[id]`
(subjek/pose/palet/yang dihindari), `MODEL_SPECS[id]` +
`buildModel(id, THREE)` prosedural hidup (base y=0, hadap +Z,
`userData.idle(t)/parts/meta`, tanpa BoxGeometry; skala rarity
0,78/0,95/1,18/1,45; legendary+fusion kedatangan sinematik).
Art 2D: satu subjek jelas, painterly terkendali, anatomi/tangan/
senjata benar, satu sumber cahaya, glow ditahan, teks typeset UI.
Yang tidak boleh berubah: Anzar tanpa wajah/badan manusia; Gurzil
banteng utuh; Dihya panglima bermartabat; Yaz ⵣ tunggal dan benar;
boneka sendok-pengantin Taghonja; singa bersurai gelap di mata air;
fennec bertelinga raksasa; penjaga berbusana polos di depan agadir.
Dilarang: kata Tifinagh palsu, pola tato/karpet salinan, kostum
"eksotis", karikatur penyihir, adegan pengorbanan/ritual sebagai
tontonan, klaim agama Dihya, trofi singa.

## Sumber

- Anzar/Taghonja: Laoust, *Mots et choses berbères* (1920);
  Westermarck, *Ritual and Belief in Morocco* (1926); Plantade,
  "Pluie", *Encyclopédie berbère*; Camps & Chaker, entri Anzar,
  *Encyclopédie berbère*. Ringkasan: https://afromythos.com/gods/anzar
  · https://sudestmaroc.com/en/taghonja-the-berber-bride-of-rain/
  · https://sudestmaroc.com/en/amazigh-rain-rites-anzar-taghonja/
- Gurzil: Corippus, *Iohannis* (abad ke-6); Camps (1999),
  *Encyclopédie berbère* vol. 21, hlm. 3258–3259. Ringkasan:
  https://en.wikipedia.org/wiki/Gurzil
- Agama Berber kuno/Tafukt/Ayyur: Herodotus, *Histories* IV;
  https://en.wikipedia.org/wiki/Ancient_Berber_religion
- Dihya: Modéran (2005), "Kahena (Al-Kâhina)", *Encyclopédie
  berbère* 27: 4102–4111; https://www.worldhistory.org/Kahina/
- Agadir/ksar: UNESCO, Ksar of Ait-Ben-Haddou (1987).
- Singa Barbary: https://www.britannica.com/animal/Barbary-lion
  (Black et al. 2013, *PLoS ONE*, soal kepunahan).
- Yaz/Tifinagh: standar IRCAM (diadopsi Maroko 2003; Tamazight bahasa
  resmi 2011); bendera Amazigh diadopsi Kongres Amazigh Dunia 1997.
  Ringkasan: https://sudestmaroc.com/en/yaz-amazigh-symbol-free-man/

## Batasan / belum dikerjakan

Art 2D belum digenerate (spesifikasi siap di modul); `fx` baru belum
diimplementasikan di engine (fallback di atas); modul belum
diintegrasikan ke `data.js`/draft/tangga lawan; belum ada simulasi
AI-vs-AI untuk kubu ini — rasio kertas saja, bukan bukti winrate.
Tidak ada commit/push.
