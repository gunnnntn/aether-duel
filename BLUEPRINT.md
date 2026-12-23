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

## Card art direction update (Gun, 2026-12-21)
- Hand cards are flat 2D cards facing the screen like physical cards, not tilted 3D planes.
- Approved reference direction: detailed epic fantasy painted card illustrations (Zeus/Athena/Phoenix/Kraken/Pemanah Api sample), but do not make it overly AI-slop: clean composition, correct anatomy/hands/weapons, consistent style across cards, restrained glow/ornaments, readable subject and text, no random extra limbs/objects, no over-detailed mush.
- Arena pillars must be deliberately and symmetrically laid out following the arena/lanes, not placed randomly or blocking play.

### Anti-AI-slop research rules (Gun ordered research first, 2026-12-21)
Research summary: Merriam-Webster defines slop as low-quality digital content usually produced in quantity by AI. Academic/report framing: superficial competence (looks skilled at a glance, weak substance underneath), asymmetric effort, and mass producibility; high-volume synthetic content optimized for engagement rather than depth. Visual tells discussed online/news: warped/extra/fused fingers and anatomy, garbled text, impossible physics/objects, inconsistent shadows/light source, over-smooth plastic skin/texture, over-saturated colours, generic symmetrical composition, repetitive sameness, engagement-bait surrealism, and unreviewed errors.
Therefore Aether Duel art must be curated and QC'd piece by piece, not bulk-generated unchecked:
- One clear subject and story moment per card; no generic epic mush.
- Correct anatomy, hands/fingers, faces, weapons, armour, creature limbs; reject/regenerate failures.
- One believable light source; consistent shadows/highlights; restrained saturation/glow; visible painterly texture, not plastic smoothness.
- Varied composition/pose/background per card while keeping one consistent art style; avoid identical centred hero pose on every card.
- Text/numbers are typeset by the game UI, never baked garbled AI lettering into art.
- No engagement-bait absurdity, no random extra objects/limbs, no over-ornamented frames hiding weak art.
- Every card inspected at full size and at hand size before acceptance.
- Every played card emerges as a 3D form from its card, not only dragon/legendary. Common = small/simple emergence, rare = clearer creature/hero form, epic = large dramatic form, legendary = full cinematic emergence. Spells/artefacts manifest as 3D effect/object.

## Update 2026-12-21 — katalog penuh, wujud 3D hidup, arena
- Katalog penuh 43 kartu di `catalogue.py`: Olympus 12, Sea 12, Underworld 13, Fusion 6; common/rare/epic/legendary, unit/spell/artefact/fusion. Balance rumus blueprint, semua rasio 0.90–1.10 (cek `python3 catalogue.py`).
- Art semua kartu: flat 2D menghadap layar, painterly terkendali, frame sederhana rarity bentuk+warna, teks/angka typeset UI (bukan baked AI text). Contact sheet per kubu + file kartu individual di `cards/`.
- SEMUA kartu yang dimainkan muncul sebagai wujud 3D dari kartunya, bukan hanya naga: common kecil/sederhana, rare wujud jelas, epic besar dramatis, legendary sinematik penuh; spell/artefact mewujud sebagai efek/objek 3D.
- Wujud 3D HIDUP, bukan patung: idle bernapas/bergoyang, berkedip/menoleh, sayap/tentakel/ekor/rambut/kain bergerak, partikel api/air/petir seperlunya, animasi summon/serang/kena/mati/fusion berskala rarity, reaksi kena damage dan kemenangan.
- Kedatangan legendary & fusion = tontonan khusus: kartu berputar/naik, ledakan aether, kamera zoom/guncang, suara, wujud muncul dramatis. Kartu normal tetap muncul hidup dengan summon lebih sederhana.
- Pilar arena: simetris mengikuti jalur/tepi arena, plinth/base duduk menyatu ke lantai, kapital/puncak, contact shadow/AO, material & weathering sama dengan lantai, perspektif/tinggi konsisten, tidak melayang/miring/clipping — sisi kanan wajib inspeksi full-size.
- Arena varian: Batu Melayang Senja (original), Kuil Langit Olympus, Laut Dalam, Dunia Bawah Styx, Vulkanik Obsidian. Semua 3 jalur + kristal terbaca sama, pilar terintegrasi. Unlock: Senja awal; Olympus/Sea/Underworld terbuka saat menang campaign kubu itu; Vulkanik dari menang boss fusion pertama. Pemain pilih arena sebelum duel; arena tidak mengubah balance, hanya visual + efek jalur kosmetik.
- Alur main (Gun): saat pemain memilih/memainkan kartu, kartu itu langsung muncul di lantai arena dalam wujud 3D yang SAMA dengan ilustrasi kartunya — karakter/makhluk sama, bahasa pose sama, warna/armour/senjata/aksesori sama, ukuran menurut rarity, di slot jalur pilihan dengan base + contact shadow, idle hidup. Legendary/fusion kedatangan sinematik khusus.
- Wujud 3D (Gun, penegasan): seperti naga mockup — bentuk 3D detail nyata yang keluar fisik dari kartu dan menempati ruang arena, gerak hidup, sama dengan artwork. BUKAN artwork datar, BUKAN cutout persegi, BUKAN efek kartu saja.

## Update 2026-12-24 — langit dekat + strip jalur netral (anti-AI-slop)
- Langit arena dua lapis: laut awan di bawah dek (arena melayang) DAN awan dekat di pita langit yang terlihat kamera duel (kamera menunduk ±29°, jadi awan dekat di y 0–7, z −34…−58, di belakang pilar/kristal, tidak menutupi label jalur). Tekstur awan netral (puncak terang, perut berbayang), warna dari palet arena (`clouds`/`cloudOpacity`/`cloudCount`) — senja krem-merah muda, Olympus putih, Dunia Bawah/Laut kabut rendah lebih tipis, Vulkanik asap. Awan bergerak drift pelan seperti lapis bawah.
- Strip jalur = lempeng batu abu netral yang sama di ketiga jalur (tekstur slab abu sejuk, tanpa emissive warna jalur). Identitas jalur dibawa rel tepi berwarna, ring slot, pip bentuk (segitiga/belah ketupat/segi lima), panah, marker, kristal, dan label — bukan isian strip jenuh. Alasan: strip Api kemerahan/Es teal penuh = warna tanpa disiplin; batu netral membuat unit + ring terbaca dan satu dunia dengan lantai.
