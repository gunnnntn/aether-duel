# Aether Duel — Ekspansi Mitologi Guarani (8 kartu)

Modul: `game/src/myth-guarani.js` (`window.AD.MYTH_GUARANI` di browser,
`module.exports` di Node — pola yang sama dengan `myth-norse-egypt-japan.js`
dan `myth-celtic-meso-slavic-poly.js`). Dokumen ini adalah lembar riset +
balance + spesifikasi integrasi. **Tidak ada file lain yang diubah**;
koordinator yang memasang modul ini ke katalog/engine/arena/audio.

Isi: 8 kartu (Common 2 / Rare 2 / Epic 2 / Legendary 2 = 6 Unit + 1 Spell
+ 1 Artefact), 1 hero power, 1 arena, profil suara, 2 resep fusion ke pool
fusion yang sudah ada, brief art 2D per kartu (`ART_SPECS`), dan builder
3D prosedural hidup per kartu (`buildModel(id, THREE)`, kontrak models.js:
Group base y=0, menghadap +Z, `userData.idle(t)/parts/meta`, tanpa
BoxGeometry).

## Roster + balance

Rumus blueprint: `value = atk + hp×0.8 + effectValue`,
`budget = cost×2.1 + 0.6`, target rasio 0,90–1,10. Dihitung ulang dari
modul (`validate()` → `[]`, terverifikasi di Node):

| Kartu | Rarity/Tipe | Cost | ATK/HP | EffVal | Value | Budget | Rasio | Efek |
|---|---|---|---|---|---|---|---|---|
| Pombero | Common Unit | 2 | 2/3 | 0,6 | 5,0 | 4,8 | **1,042** | Siulan malam: pindah jalur sekali |
| Jasy Jatere | Common Unit | 2 | 1/3 | 1,6 | 5,0 | 4,8 | **1,042** | Siesta: tidurkan 1 unit musuh 1 ronde |
| Ao Ao | Rare Unit | 4 | 5/4 | 0,8 | 9,0 | 9,0 | **1,000** | Buru tanpa henti: serang unit terlemah |
| Ka'a Yerba Mate | Rare Artefact | 3 | 0/0 | 6,9 | 6,9 | 6,9 | **1,000** | Unit Guarani +1 HP, sembuh 1/turn |
| Kurupi | Epic Unit | 5 | 4/6 | 1,8 | 10,6 | 11,1 | **0,955** | Sulur hutan: kunci 1 unit, heal kristal 2 |
| Yvy Marã E'ỹ | Epic Spell | 5 | 0/0 | 10,6 | 10,6 | 11,1 | **0,955** | Heal kristal 4, unit perisai 1 ronde |
| Arasy | Legendary Unit | 7 | 4/7 | 5,0 | 14,6 | 15,3 | **0,954** | Bekukan satu jalur, heal kristal 3 |
| Tupã | Legendary Unit | 8 | 6/7 | 4,4 | 16,0 | 17,4 | **0,920** | 3 damage satu jalur, hujan heal kristal 2 |

Pola sama dengan katalog inti: common di puncak band (efisien, rapuh),
legendary di dasar band (membayar efek penentu), spell/artefact di tengah.
Identitas kubu: **hutan + cuaca + kendali lembut** — tidur siesta, kunci
sulur, bekukan cahaya bulan, heal hujan/daun; damage langsung hanya dari
Tupã/Ao Ao. Ini membedakannya dari Olympus (burst), Laut (freeze/draw),
Dunia Bawah (revive/drain) tanpa meniru salah satunya.

Catatan kejujuran balance: rasio adalah cek kertas, bukan simulasi.
Belum ada sim AI-vs-AI untuk kubu ini (engine belum mengenal fx barunya);
angka tidak boleh diklaim teruji sebelum koordinator menjalankannya di
`game/sim.mjs`. Watchlist: Jasy Jatere (freeze di cost 2) dan Yvy Marã E'ỹ
(heal 4 + perisai massal) adalah dua efek dengan varians tertinggi.

## Riset bentuk kanonik (sebelum art/model — aturan Gun)

Tradisi Guarani adalah tradisi **hidup dan lisan** (Mbyá, Paĩ Tavyterã,
Ava Guarani, plus folklor Paraguay yang lebih luas); tidak ada satu kanon
tertulis kuno, dan hampir semua catatan awal melewati penulis kolonial/
misionaris. Karena itu tiap kartu memilih **satu varian yang dinyatakan
eksplisit** di `RESEARCH[id]`, bukan campuran semua versi. Tiga jebakan
utama yang sengaja dihindari:

1. **Tupã bukan Zeus versi Guarani.** Dalam tradisi Mbyá/Apapocuva, Tupã
   adalah kuasa guntur/hujan dari barat: duduk di bangku berbentuk kano
   gali yang bergulir melintasi langit (gemuruhnya = guntur), perhiasan
   bibir resin kuningnya berkilat sebagai kilat (catatan Nimuendajú atas
   Apapocuva, 1914). Dalam penceritaan populer Paraguay, Tupã adalah
   pencipta yang turun bersama dewi bulan Arasy ke bukit di Areguá dan
   menciptakan dunia/manusia. Di atas Tupã, teologi Mbyá menempatkan
   Ñamandu sebagai pencipta tertinggi (teks Cadogan, *Ayvu Rapyta*,
   1959) — jadi kartu ini **tidak** melabeli Tupã "mahakuasa/tertinggi".
   Misionaris Yesuit mengadopsi kata "Tupã" untuk Tuhan Kristen (kamus
   Montoya, 1639) — lapisan itu dicatat di sini, bukan diam-diam dijadikan
   kanon. Visual: tanpa toga/jenggot/petir di tangan/ikonografi Kristen.
2. **Jasy ≠ Jasy Jatere.** *Jasy* = bulan (Tupi: Jaci); Arasy adalah dewi
   bulan pendamping pencipta dalam penceritaan Paraguay. *Jasy Jatere*
   ("sepotong kecil bulan") adalah anak keempat dari tujuh anak Tau dan
   Kerana, satu-satunya yang tidak berwujud monster: sosok kecil berambut
   emas dengan tongkat emas, penguasa siesta dan pelindung yerba mate.
   Keduanya jadi kartu berbeda dan tidak pernah digabung. Sisi gelap
   Jasy Jatere (memancing anak yang tidak tidur siang) **tidak**
   digambarkan/di-flavour; yang dipakai sisi penjaga siesta/yerba mate.
3. **Kurupi digambarkan tanpa konten seksual.** Sumber kanoniknya adalah
   roh seksualitas/kesuburan dengan ciri eksplisit dan lore predatori.
   Kartu ini hanya memakai pembacaan penjaga kesuburan hutan: sosok kecil
   berbulu, **sabuk sulur melingkar** (bukan anatomi), kaki terbalik
   (varian jejak menyesatkan), kanopi daun, tunas baru. Tidak ada lore
   penculikan/kehamilan di art, flavour, atau efek. Curupira Brasil
   (rambut merah) adalah figur terkait tapi berbeda — tidak digabung.

Per kartu:

- **Pombero** — roh folklor Paraguay/Guarani, penjaga burung & hewan,
  pengganggu malam; figur pasca-penaklukan, bukan dewa kuno. Bentuk umum:
  laki-laki kecil kekar berbulu, tangan/kaki berbulu (langkah senyap),
  topi jerami lebar, karung bahu; siulan meniru burung malam; persembahan
  madu/tembakau ditinggalkan di luar rumah (di kartu: pot madu ditampilkan,
  tidak dikonsumsi). Varian tinggi-kurus bertongkat (Corrientes) dicatat,
  tidak dipakai. Nama lain: Karai Pyhare, Pyrague.
- **Ao Ao** — anak keenam Tau–Kerana, penguasa bukit/pegunungan, pemburu
  kawanan tanpa henti; namanya dari seruannya. Bentuk: badan berbulu domba
  tebal + kepala babi hutan bertaring dan cakar penggali (retelling lain:
  pekari karnivora / domba berwajah serigala — kartu memadukan bulu domba
  + kepala babi hutan seperti banyak penceritaan ulang, dinyatakan di
  RESEARCH). Satu-satunya pelarian: memanjat **pohon pindó**, yang tidak
  bisa ia tumbangkan — pindó wajib ada di art dan model. Lore pemakan
  manusia hanya sebagai peringatan flavour; tanpa korban, tanpa gore.
- **Ka'a Yerba Mate** — artefak sengaja **bukan** benda ritual sakral
  (mbaraka/rattle doa ditolak sebagai prop). Ka'a (*Ilex paraguariensis*)
  adalah tanaman yang dilindungi Jasy Jatere dan minuman komunal
  (mate/tereré) yang dibagi bersama — efek buff/heal kubu membaca
  "dibagi bersama" itu. Visual: daun oval mengilap + beri merah, cuia,
  bombilla, tikar anyaman; tanpa tangan, tanpa merek, tanpa teks.
- **Yvy Marã E'ỹ** — Tanah Tanpa Kejahatan: tujuan duniawi nyata yang
  dicari komunitas Guarani yang hidup, dicapai dengan berjalan/menari
  selagi hidup, bebas lapar/sakit/mati (kajian klasik Hélène Clastres,
  *La Terre sans Mal*). Spell ini lanskap kosong saja: jalan fajar lewat
  hutan pindó menuju bukit terang dan sungai. **Tanpa** nabi, tanpa tarian
  ritual, tanpa manusia — harapan hidup tidak dijadikan adegan.
- **Arasy** — dewi bulan, turun bersama Tupã di Areguá, menempatkan
  bintang, dan mengutuk tujuh anak Tau–Kerana. Visual bermartabat: gaun
  pucat perak, bulan purnama di belakang kepala, bukit di bawah. Jaci
  (Tupi) dan Abaangui (pembuat bulan) adalah figur berbeda — tidak
  digabung. Bukan pin-up, bukan "ratu bulan" generik.
- Tujuh bersaudara lain (Teju Jagua, Mbói Tu'ĩ, Moñái, Luisón) **tidak**
  masuk roster 8 ini; mereka kandidat ekspansi berikutnya, bukan dihapus
  dari lore. Urutan kelahiran yang dipakai: Teju Jagua, Mbói Tu'ĩ, Moñái,
  Jasy Jatere, Kurupi, Ao Ao, Luisón.

Batas hormat umum: tidak ada teks sakral/simbol ritual yang disalin ke
art, tidak ada pola anyaman sakral spesifik yang ditiru (pita gaun Arasy
polos), tidak ada karikatur etnik, sosok ilahi bermartabat, dan semua
nama memakai ejaan Guarani dengan diakritik (Tupã, Ka'a, Yvy Marã E'ỹ)
sementara slug ASCII untuk file.

## Hero power, arena, suara, fusion

- **Hero power — Hujan dari Barat** (2 energi, sekali/giliran): 1 damage
  ke unit musuh terlemah di satu jalur + heal kristal terlemah 1; tanpa
  unit musuh: tarik 1 kartu. Benchmark data.js: Zeus 3 damage satu unit,
  Poseidon 1 damage jalur terpadat + heal 2, Hades token. Versi Guarani
  menukar burst Zeus dengan heal — ayunan sebanding, tidak pernah strict
  lebih baik.
- **Arena — Bukit Areguá & Hutan Pindó** (`ARENAS.aregua`, unlock: menang
  melawan kubu Guarani): palet field persis format `arenas.js`
  (sky/fog/hemi/sun/fill/stone/marble/rock/trim/rune/heart/flame/clouds/
  ambient/pillarH/lintel) + `props`/`pillars`. Pilar batu pasir merah di
  rim mengikuti jalur, plinth dua tingkat tenggelam ke lantai, kapital
  daun palem abstrak (bukan ukiran sakral), tidak pernah di jalur/depan
  kristal. Props: siluet pindó, bukit tanah merah + kabut sungai Paraná,
  semak yerba mate, jalur cahaya fajar kosmetik, kunang-kunang. Arena
  tidak mengubah balance.
- **Suara** (`VOICES`, bentuk `{f,t}` audio.js + catatan timbre): Tupã
  92 Hz sawtooth (guntur bergulir), Arasy 220 Hz sine (alto bulan tenang),
  Kurupi 131 Hz triangle, Ao Ao 73 Hz sawtooth (lolongan kawanan, tanpa
  kata), Pombero 587 Hz sine (siulan burung yang berpindah sisi),
  Jasy Jatere 330 Hz sine (kecil terang), fallback kubu Guarani 165 Hz.
- **Fusion** (resep ciptaan, dilabeli sebagai ciptaan; masuk pool fusion
  yang ada, tanpa kartu/art baru): Griffin Badai = Jasy Jatere + Pegasus
  (minCombinedCost 4, +1 energi); Hydra Api = Ao Ao + Cerberus
  (minCombinedCost 7, +1 energi).

## Spesifikasi 2D + 3D (harus sosok yang sama)

Art 2D: kartu tangan datar menghadap layar, painterly terkendali, satu
subjek, anatomi/tangan/senjata benar, satu sumber cahaya, glow ditahan,
teks/angka di-typeset UI (tidak dibakar ke art) — aturan anti-AI-slop
blueprint. Brief per kartu ada di `ART_SPECS` modul; `artFocus.y` per
kartu sudah diisi agar crop tidak memotong subjek (pelajaran katalog
inti). Path standar: `assets/art/<slug>.jpg` (panel mentah) +
`assets/cards/<slug>.jpg` (berbingkai). **Art-nya sendiri belum dibuat**
dalam deliverable ini — yang diserahkan briefnya.

Wujud 3D: setiap kartu yang dimainkan muncul sebagai bentuk 3D hidup dari
kartunya, sosok/pose/warna/aksesori sama dengan brief art, skala menurut
rarity (`emergenceFor`: common 0,85 sederhana, rare 1,1 jelas, epic 1,3
dramatis, legendary 1,6 sinematik + `legendaryArrival`). Builder
prosedural di modul (ellipsoid/lathe/tube/segmen meruncing, **tanpa
BoxGeometry**) dengan idle bernapas/bergoyang, kepala menoleh, daun/palem
bergerak, partikel per kartu, dan ciri kanonik yang terbaca: topi jerami
+ tangan/kaki berbulu Pombero; tongkat emas + semak mate Jasy Jatere;
badan bulu domba + kepala babi hutan + taring/cakar + pindó Ao Ao; cuia +
bombilla + uap Ka'a; sabuk sulur + kaki terbalik + jejak + tunas Kurupi;
jalan fajar + palem + bukit + matahari Yvy Marã E'ỹ; cakram bulan +
bintang berkelip + bukit Arasy; bangku kano di atas awan badai + hujan +
perhiasan bibir amber berkilat Tupã. Terverifikasi: 8/8 model ter-build
dan `idle(t)` berjalan di Node dengan stub THREE (32–74 node per model);
render visual di browser belum dicek — itu langkah koordinator.

## fx baru + pemetaan interim

fx lama dipakai ulang: `moveOnce` (Pombero), `freeze1` (Jasy Jatere),
`huntWeak` (Ao Ao). fx baru yang perlu implementasi engine, dengan
pemetaan interim terdekat bila koordinator mau memasang sebelum engine
siap:

| fx baru | Kartu | Perilaku | Interim |
|---|---|---|---|
| `artKaa` | Ka'a Yerba Mate | Unit Guarani +1 HP, heal 1/turn | `artAegis`-style buff kubu |
| `kurupiVine` | Kurupi | Kunci 1 unit 1 ronde + heal kristal 2 | `root2` (tanpa heal) |
| `spellYvy` | Yvy Marã E'ỹ | Heal kristal 4 + perisai semua unit 1 ronde | `healCrystal` (nilai lebih kecil) |
| `arasyMoon` | Arasy | Bekukan satu jalur + heal kristal 3 | `freezeLane` |
| `tupaStorm` | Tupã | 3 damage satu jalur + heal kristal 2 | `zeusLane` |

## Sumber

Riset web sesi ini (sumber sekunder/tertier; tradisi lisan Guarani tidak
punya kanon tertulis kuno, dan catatan awalnya kolonial — batas ini
dinyatakan, bukan disembunyikan):

- Guarani mythology (tujuh monster, Tupã–Arasy, Areguá, urutan kelahiran):
  https://en.wikipedia.org/wiki/Guarani_mythology
- Tau (tujuh anak, bentuk tiap anak): https://en.wikipedia.org/wiki/Tau_(mythology)
- Ao Ao (domba/pekari, pindó satu-satunya pelarian, penguasa bukit):
  https://en.wikipedia.org/wiki/Ao_Ao
- Tupã sebagai guntur, bangku kano Apapocuva + perhiasan bibir
  (Nimuendajú), empat pasangan ilahi Mbyá, adopsi Yesuit/Montoya 1639:
  https://www.crazyalchemist.com/bestiary/tupa/
- Tupã/Ñamandu, Ayvu Rapyta Cadogan, Yvy Marã Ey, Clastres:
  https://mythologis.com/mythologies/americas/tupi-guarani
- Pombero (topi jerami, siulan, tembakau/madu, asal pasca-penaklukan,
  varian tinggi-kurus): https://enigmaatlas.com/legends/el-pombero dan
  https://godsandmonsters.info/pombero/
- Tujuh monster + Kurupi kaki terbalik + Jasy Jatere tongkat emas/yerba
  mate: https://renaway.com/the-7-cursed-guarani-monsters-and-other-paraguayan-myths/
- Yvy marã e'ỹ sebagai tujuan yang ditempuh selagi hidup, pemilik hutan:
  https://godsandmonsters.info/welcome-to-gods-and-monsters/guarani-mythology/

## Batas deliverable

- Hanya 2 file: dokumen ini + `game/src/myth-guarani.js`. Tidak ada
  commit/push, tidak ada perubahan ke data.js/cards.js/engine/arena/audio.
- Art 2D belum digenerate (brief `ART_SPECS` siap pakai); model 3D
  terverifikasi struktural di Node, belum di-render/dilihat di browser.
- Balance terverifikasi rumus (0,920–1,042), belum simulasi engine.
- Sumber yang terjangkau sesi ini sekunder; ejaan/varian Guarani berbeda
  antar komunitas (Mbyá vs Paraguay populer) — pilihan varian tiap kartu
  dinyatakan di `RESEARCH`, dan peninjauan penutur/ahli Guarani disarankan
  sebelum rilis publik.
