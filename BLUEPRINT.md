# AETHER DUEL — Blueprint Terkunci (Gun, 2026-12-21 00:22 WIB)
Contoh/mockup dulu; full build tunggu Gun lihat tampilan. Tema universal fantasi, BUKAN lokal Indonesia. Beda dari Ember Ledger (bukan deckbuilder roguelike).

## Inti
Duel kartu taktik **3 jalur kristal** (Api/Es/Badai), arena batu melayang senja. Turunkan unit ke jalur, akhir giliran unit berhadapan saling damage; jalur kosong menembus kristal lawan. **Durasi 7–15 menit** per pertandingan (mudah lebih cepat, bos/legendaris lebih lama): kristal 30 HP, deck 24, energi 3→8, tangan 5. Tutorial 1 menit.

## 3 kubu + identitas
- **Olympus** (petir/cahaya): damage langsung, buff, hero power Zeus.
- **Laut** (Poseidon): kontrol, freeze/root, draw, hero power gelombang.
- **Dunia Bawah** (Hades): drain, kebangkitan, pengorbanan, hero power jiwa.
Draft pilih kubu + kartu sebelum duel; tangga lawan + campaign mitos; album koleksi; kartu didapat dari menang (**tanpa gacha**).

## Rarity + wujud 3D + animasi bertingkat
- **Common**: unit biasa (prajurit, pemanah, sprite) — animasi serangan biasa.
- **Rare**: makhluk/pahlawan kecil (Goblin, Minotaur muda, Pegasus) — efek cahaya kecil.
- **Epic**: pahlawan/makhluk besar (Athena muda, Hydra, Kraken, golem, unicorn, demon, malaikat) — **wujud 3D keluar dari kartu**, animasi epik.
- **Legendary**: mitos Yunani besar saja — **Zeus, Poseidon, Hades, Athena, Ares, Hydra purba, Cerberus, Medusa, Titan, Phoenix, naga** — wujud 3D penuh keluar dari kartu (kepala/sayap/ekor/semburan), sinematik, partikel besar, suara, layar bergetar, kamera zoom.
Fusion juga beranimasi epik: kartu berputar menyatu, ledakan aether, kamera zoom.

## Sistem
Fusion elemen/rahasia/counter (2 kartu segaris menyatu jadi unit lebih kuat, biaya +1 energi), artefak (pasif 1 slot), pahlawan epik, hero power tiap kubu (2 energi, sekali/giliran), efek jalur (tiap jalur bonus berganti per ronde), Last Stand comeback (kristal ≤8: +1 energi + tarik 1, sekali), suara prosedural (serangan, fusion, legendaris, ATC tidak ada).
HAPUS/TUNDA: gacha, emote, voice line lengkap, slot deck banyak.

## Balance berbasis damage (wajib)
Rumus nilai kartu: `Value = Attack×1.0 + HP×0.8 + NilaiEfek`; budget `Biaya×2.1 + 0.6`; target rasio 0.90–1.10 (spell damage langsung dinilai lebih tinggi karena tempo). Tidak ada kartu dominan: kartu mahal kuat tapi lambat, kartu murah efisien tapi rapuh.
Simulasi AI vs AI (greedy, 1.500 pertandingan/pasangan, total 4.500) sebelum tuning: API menang 62–68% (terlalu kuat). Setelah penyesuaian angka (serangan API diturunkan, HP Es/Alam dinaikkan):
- API vs ES **48.7% / 51.3%**, API vs ALAM **46.4% / 53.6%**, ES vs ALAM **48.7% / 51.3%** — semua dalam 45–55%.
- Winrate kartu murah/netral 47–56%; kartu mahal terlihat 59–78% karena dimainkan saat sudah unggul (bias seleksi), bukan bukti dominan — dipantau per biaya di full build.
Durasi: kristal 30 + deck 24 + energi naik perlahan menargetkan 10–16 ronde ≈ 7–15 menit; bos HP lebih tinggi = lebih lama. Verifikasi durasi ronde di playtest full build.

## Visual
Standar grafik Lantern: ACES, bayangan lembut, tekstur prosedural semua permukaan, palet desaturasi senja. Meja batu/kayu, alas rune, kartu 3D terangkat berbayang ilustrasi prosedural, lawan penyihir manusia halus bereaksi, HUD bersih. Mockup v2: `entry-cards/card-baru-mockup-v2.jpg` + `screenshots/mockup-v2.jpg` (arena batu melayang senja, 3 jalur kristal berlabel, penyihir manusia, fusion Naga Aether 3D keluar dari kartu; v1 ditolak QC: atap melayang/wajah emoji/naga bola). Full build tetap tunggu komentar Gun.
