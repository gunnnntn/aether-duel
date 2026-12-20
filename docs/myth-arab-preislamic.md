# Aether Duel — Arab Pra-Islam (expansion, 8 kartu)

Modul: `game/src/myth-arab-preislamic.js` (plain script, `window.AD.MYTH_ARAB_PREISLAMIC`
di browser, `module.exports` di Node — pola sama dengan `myth-norse-egypt-japan.js`).
Koordinator yang mengintegrasikan; modul ini tidak mengubah `data.js`/`cards.js`/`arenas.js`/`audio.js`.
Art belum dilukis: jalur sudah disiapkan `assets/art/<slug>.jpg` + `assets/cards/<slug>.jpg`,
spesifikasi 2D di bawah adalah brief lukisnya, `artFocus` sudah diisi per kartu.

## Batas hormat (keras, keputusan desain utama)

Pra-Islam **saja**. Yang **tidak** dipakai, sengaja:

- Figur Islam apa pun: Allah, Nabi Muhammad, nabi/rasul, sahabat, malaikat.
- Ka'bah, Hajar Aswad, dan batu baetyl/berhala sebagai objek kartu/arena.
- Hubal (asosiasi Ka'bah) dan al-Lāt / al-ʿUzzā / Manāt (disebut dalam Al-Qur'an) —
  secara historis memang pra-Islam, tapi memakainya sebagai unit game adalah
  sensitivitas yang tidak perlu untuk audiens Indonesia. Roster dibangun dari
  dewa Arab Selatan yang terattestasi prasasti (Athtar, Almaqah, Shams),
  penyair-ksatria pra-Islam Antarah, folklor gurun (ghul), dan kehidupan karavan generik.
- Teks Al-Qur'an, kaligrafi Arab, adegan ibadah/kurban/pemujaan, altar.
- Jinn/marid/ifrit sebagai unit (konsepnya berlanjut ke dalam Islam; ghul dipakai
  sebagai folklor gurun pra-Islam, bukan doktrin).
- Ratu Saba/Bilqis (figur Qur'ani juga) — tidak dipakai meski Saba adalah latarnya.

Catatan kejujuran sumber: dewa-dewa Arab Selatan **tidak punya potret manusia
kanonis yang selamat**. Bentuk manusia mereka di sini adalah interpretasi artistik
bermartabat yang dibangun **hanya** dari simbol terattestasi (sabit-dan-cakram,
senjata melengkung + gugus petir, banteng/ibex, mata tombak, cakram matahari)
dan pakaian patung Saba (jubah panjang berlipit + selendang bahu). Ini ditulis
eksplisit di `RESEARCH[id].limits` agar tidak diklaim sebagai bentuk asli.

## Roster (Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

| id | Nama | Rarity/Type | Cost | ATK/HP | effectValue | Rasio | Efek |
|---|---|---|---|---|---|---|---|
| ghul-gurun | Ghul Gurun | Common Unit | 2 | 3/2 | 0.4 | 1.042 | Pindah jalur sekali (`moveOnce`) |
| penjaga-karavan | Penjaga Karavan | Common Unit | 2 | 1/5 | 0.1 | 1.063 | Perisai −1 damage pertama (`shield`) |
| antarah | Antarah ibn Shaddad | Rare Unit | 4 | 4/4 | 1.6 | 0.978 | Serangan ganda sekali (`doubleOnce`) |
| badai-samum | Badai Samum | Rare Spell | 3 | – | 7.0 | 1.014 | Musuh segaris −2 ATK 1 ronde (`spellFog`) |
| athtar | Athtar | Epic Unit | 6 | 5/6 | 2.4 | 0.924 | Hujan badai 2 damage satu jalur (`aththarRain`*) |
| standar-sabit | Standar Sabit Almaqah | Epic Artefact | 4 | – | 8.5 | 0.944 | Unit Arab Pra-Islam +1 ATK (`artStandarSabit`*) |
| almaqah | Almaqah | Legendary Unit | 8 | 6/7 | 4.6 | 0.931 | Sembuhkan kristal 3, unit segaris +1 HP (`almaqahBless`*) |
| shams | Shams | Legendary Unit | 8 | 5/8 | 4.6 | 0.920 | 1 damage semua musuh, sembuhkan kristal 2 (`shamsSun`*) |

Balance: `value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`.
Semua rasio 0.920–1.063, di dalam band 0.90–1.10; `validate()` mengembalikan `[]`
(dijalankan di Node, bukan diklaim). Common di puncak band (efisien-rapuh),
Legendary di dasar band (membayar efek penentu), konsisten dengan katalog Yunani.

\* `fx` baru untuk engine; fallback terdekat sampai diimplementasikan:
`aththarRain`→`zeusLane` (turunkan ke 2 damage), `artStandarSabit`→`artTrisula`
(perilaku sama, hanya filter faksi), `almaqahBless`→`healCrystal` (+buff jalur menyusul),
`shamsSun`→`poseidonWave` (turunkan damage, tambah heal).

Identitas faksi: ketahanan gurun + berkah astral/irigasi — heal/buff kristal dan
unit, debuff ATK lewat samum, mobilitas ghul. Bukan faksi damage langsung;
satu-satunya damage area adalah Athtar (jalur) dan Shams (1 ke semua).

## Hero power, arena, voice, fusion

- **Hero power** (cost 2, benchmark setara Zeus/Poseidon/Hades): *Hujan Athtar* —
  sembuhkan kristal terlemah 2 + unit terlemah +1 HP; tanpa unit, kristal +3.
  Faksi `Arab Pra-Islam`, god Almaqah, warna `#c98a3c`.
- **Arena** `marib` — *Oasis Ma'rib & Tiang Awwam*: palet format `arenas.js`
  (sky/fog/hemi/sun/fill/stone/marble/rock/trim/rune/heart/flame/clouds/ambient/
  pillarH/lintel) + `props`/`pillars`. Delapan tiang persegi reruntuhan Kuil Awwam
  di belakang rim lawan, kurma + kolam oasis, dinding Bendungan Ma'rib di horizon,
  pita frieze ibex abstrak di tiang, standar sabit-cakram perunggu di lintel.
  Tanpa altar, tanpa berhala, tanpa teks musnad terbaca (pita geometris abstrak saja).
  Tiang tetap di koordinat rim/plinth yang sama, tidak pernah di jalur/depan kristal.
- **Voice** (`VOICES`, bentuk `{f,t}` audio.js + catatan timbre): almaqah 98Hz triangle,
  shams 220Hz sine, athtar 147Hz triangle, antarah 110Hz sawtooth, ghul 330Hz sine
  (bisikan terlalu manis yang meleset nada, bukan jeritan), fallback faksi 139Hz triangle.
- **Fusion** (resep ke pool fusion lama, tanpa kartu baru): Griffin Badai =
  Ghul Gurun + Pegasus (minCombinedCost 5); Titan Aether = Antarah + Hercules (9).
  Keduanya +1 energi, pola sama dengan modul Norse/Mesir/Jepang.

## Riset per kartu (bentuk kanonis → 2D + 3D)

Ringkasan; sheet lengkap per kartu ada di `RESEARCH` dalam modul
(form/head/body/limbs/clothing/weapons/symbols/colours/variants/limits/mustNotChange).
Art 2D dan `buildModel()` mengikuti sheet yang sama persis.

- **Ghul Gurun** — ghul perempuan pengubah wujud folklor Arab pra-Islam/awal;
  tradisi syair Ta'abbata Sharran melawannya; memikat musafir dengan meniru suara
  orang dikenal, berubah jadi perempuan/hyena/unta. Panel: perempuan berkerudung
  jubah gelap sopan, telinga hyena menembus kerudung, bagian bawah jubah larut jadi
  kaki belakang hyena (satu bentuk transisi saja), tangan bercakar, qifr kosong,
  akasia mati, api karavan jauh. Warna indigo malam, abu pasir, cokelat hyena.
  Varian kuku keledai (folklor belakangan) tidak dipakai. Bukan zombie, bukan iblis
  bertanduk generik, tanpa gore/kanibalisme, tanpa umpan seksual.
- **Penjaga Karavan** — *diciptakan generik* (dilabeli begitu): pengawal karavan
  kemenyan Arab Selatan; perdagangan kemenyan/mur yang membuat Saba/Ma'in kaya.
  Manusia kurus tunik wol tak diwarnai + jubah cokelat, kain kepala lilit polos
  (tanpa pola agal/keffiyeh modern), tombak + perisai bundar kulit, unta dromedari
  di samping dengan karung resin kemenyan. Tanpa insignia suku yang disalin.
- **Antarah ibn Shaddad** (trad. 525–608 M) — penyair-ksatria pra-Islam Banu Abs,
  penulis salah satu Mu'allaqat; putra Shaddad dan Zabibah dari Ethiopia, lahir
  diperbudak, meraih kebebasan dalam pertempuran. Panel: pria berkulit gelap
  (**tidak boleh diputihkan**), rambut/janggut hitam pendek, baju zirah rantai
  (dir') di atas tunik, jubah merah tua, tombak panjang + pedang lurus + perisai
  bundar, kuda hitam di samping, gurun Najd. Romance Sirat Antar belakangan
  melebih-lebihkan; kartu memakai penyair-ksatria, bukan manusia super romance.
  Tanpa karikatur perbudakan, tanpa perlu menggambarkan Abla.
- **Badai Samum** — samum/simoom: angin gurun panas menyesakkan + dinding debu
  (fenomena alam, bukan dewa). Panel spell tanpa figur: dinding debu oranye
  menelan bukit pasir dan satu akasia bengkok, langit putih-panas. Khamsin adalah
  sepupu Mesirnya; samum yang Arab.
- **Athtar** (ʿAthtar) — dewa Venus Arab Selatan, kepala pantheon, dewa badai
  petir/hujan dan irigasi alami; sebagai Shariqān "Yang Timur" (bintang pagi)
  dipanggil sebagai pembalas. **Laki-laki** di Arab Selatan (kognat Ishtar
  Mesopotamia yang perempuan — bentuknya tidak boleh disalin). Panel: pria muda
  berjanggut rambut keriting gaya patung Saba, jubah panjang berlipit + selendang,
  tombak terangkat (mata tombak adalah simbol terattestasinya), bintang Venus
  delapan sudut di atas, ibex/antelop (hewan sucinya) di kaki, awan hujan.
  Tanpa sayap, tanpa adegan pemujaan.
- **Standar Sabit Almaqah** — *artefak diciptakan dari emblem terattestasi*
  (dilabeli begitu, bukan relik sejarah): sabit memeluk cakram yang diukir di
  altar/stela Arab Selatan, dipasang sebagai standar perunggu di tiang kayu,
  kain panji polos teal tua di bawahnya, pita frieze ibex abstrak di pangkal.
  Bukan berhala/baetyl, bukan altar, tanpa teks musnad terbaca, bukan kubus mirip Ka'bah.
  Makna emblem masih diperdebatkan (bulan/matahari, bulan baru/lama).
- **Almaqah** (Ilmuqah) — dewa nasional Saba, pelindung Ma'rib dan irigasi buatan;
  Kuil Awwam tempat orakelnya; orang Saba menyebut diri keturunannya. Lama disebut
  dewa bulan, kini diperdebatkan (citra banteng/anggur mengarah kesuburan/badai/
  sifat surya) — kartu menyebutnya pelindung Saba, bukan "dewa bulan" mutlak.
  Panel: pria matang berjanggut keriting gaya patung perunggu Saba, jubah berlipit
  + selendang, senjata melengkung mirip sabit dikelilingi gugus petir (emblem
  monumennya), emblem sabit-cakram di atas, banteng (suci baginya) + ibex di
  samping, saluran irigasi/kurma/bendungan Ma'rib. Tanpa altar/kurban/pemuja.
- **Shams** (Shamsum, Dhat-Ba'dhanum) — dewi matahari Arab Selatan, pelindung/
  dewi nasional Himyar, peran minor di Saba; padanan utara Nuha; *shams* (matahari)
  feminin dalam bahasa Arab. **Perempuan** (tidak boleh jadi salinan Shamash
  laki-laki). Panel: perempuan rambut hitam panjang berkerudung kain polos,
  cakram matahari bersinar di belakang kepala, jubah panjang emas fajar/putih +
  selendang, perhiasan emas polos, satu tangan terangkat ke fajar di atas
  dataran tinggi Himyar, siluet kurma. Sopan, bermartabat, bukan pin-up.

## Spesifikasi 2D (brief lukis) + 3D

2D: panel raw tinggi tanpa teks terbakar, subjek di tengah frame sesuai `artFocus.y`
(ghul 0.42, penjaga 0.40, antarah 0.34, samum 0.48, athtar 0.34, standar 0.42,
almaqah 0.34, shams 0.34), warna persis kolom colours di sheet, senjata/pakaian/
simbol persis mustNotChange. Tidak ada kaligrafi, tidak ada huruf Arab/musnad
terbaca, tidak ada kubus/altar/berhala di latar mana pun.

3D: `buildModel(id, THREE)` prosedural pola models.js — Group base y=0, menghadap
+Z, `userData.idle(t)/parts/meta`, tanpa BoxGeometry (badan ellipsoid, segmen
tungkai meruncing, jubah lathe berlipit, leher/ekor tube). Teruji di Node dengan
THREE vendor asli: 8/8 kartu terbangun, 0 box, idle(1.23) jalan; mesh per kartu
ghul 33, penjaga 47 (+unta), antarah 52 (+kuda hitam), samum 22 (dinding debu),
aththar 56 (+bintang Venus, ibex, partikel hujan), standar 9 (sabit-cakram),
almaqah 72 (+banteng, ibex, senjata melengkung + petir), shams 41 (cakram + 12 sinar).
`emergenceFor`: Common simple 0.85, Rare clear 1.1, Epic dramatic 1.3,
Legendary cinematic 1.6. `registerModels(registry)` tersedia untuk koordinator.

## Sumber

- Encyclopaedia Britannica, "Arabian religion — Pre-Islamic deities"
  (https://www.britannica.com/topic/Arabian-religion/Pre-Islamic-deities) —
  Shams "Sun", Athtar dewa Venus/badai/hujan, Shariqan bintang pagi pembalas,
  Almaqah dewa nasional Saba pelindung irigasi di Ma'rib, Shams dewi nasional Himyar,
  penolakan triad bulan-matahari-Venus yang eksklusif.
- Almaqah (https://en.wikipedia.org/wiki/Almaqah) — dewa nasional Saba, Kuil Awwam
  tempat orakel sejak abad ke-7 SM, banteng suci, emblem gugus petir mengelilingi
  senjata melengkung mirip sabit, perdebatan dewa bulan vs sifat surya/kesuburan
  (Ryckmans/Garbini/Pirenne), "Lord of the ibexes" di Sirwah.
- Shams (deity) (https://en.wikipedia.org/wiki/Shams_(deity)) — dewi matahari,
  pelindung Himyar, padanan selatan Nuha utara, pasangan Athtar, antelop suci
  Athtar dan simbol mata tombaknya.
- Antarah ibn Shaddad (https://en.wikipedia.org/wiki/Antarah_ibn_Shaddad) —
  525–608 M, penyair-ksatria pra-Islam Banu Abs, Mu'allaqat, ibu Ethiopia Zabibah,
  lahir diperbudak, meraih kebebasan saat invasi Tayy, syairnya memerinci
  pertempuran/zirah/senjata/kuda/gurun.
- Ahmed Al-Rawi, "The Mythical Ghoul in Arabic Culture", Cultural Analysis 8 (2009)
  (https://www.ocf.berkeley.edu/~culturalanalysis/volume8/vol8_article3.html) —
  ghul lebih tua dari Islam, al-Mas'udi mengutip sumber lama: ghul menghuni
  belantara; asal Mesopotamia gallu sebagai kemungkinan pinjaman.
- List of pre-Islamic Arabian deities
  (https://en.wikipedia.org/wiki/List_of_pre-Islamic_Arabian_deities) —
  pantheon Arab Selatan (Almaqah, Athtar, Shams, Wadd, dll.), prasasti Saba
  menyebut Athtar, Almaqah, Dhat-Himyam, Dhat-Badan, Wadd.

Yang tidak terverifikasi dari sumber primer di sesi ini: detail pakaian patung
Saba (jubah berlipit + selendang) dan zirah rantai Antarah dipakai sebagai
interpretasi artistik umum, bukan klaim arkeologis per item; keduanya dilabeli
interpretasi di sheet. Nasnas/si'lat dipertimbangkan lalu ditolak: attestasi
tekstualnya abad pertengahan, bukan pra-Islam yang bersih.
