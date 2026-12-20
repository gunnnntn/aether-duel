# Aether Duel

Game kartu duel fantasi 3 jalur (Api / Es / Badai), offline, satu folder `game/`.
Blueprint: [BLUEPRINT.md](BLUEPRINT.md) · Katalog & balance: [docs/catalogue-balance.md](docs/catalogue-balance.md)

## Cara main

Buka `game/index.html` di browser (atau sajikan folder `game/` lewat server statis).
Pilih lawan di tangga, draft kubu + 24 kartu, lalu duel: turunkan kartu ke jalur,
unit menyerang otomatis di akhir giliran. Hancurkan 2 dari 3 kristal lawan atau
habiskan nyawa hero-nya. Dua unitmu di jalur yang sama bisa di-FUSION jadi
makhluk lebih kuat. Kartu legendary & fusion masuk dengan animasi kedatangan
spesial; semua kartu muncul sebagai wujud 3D hidup di lantai arena.

## Isi

- **43 kartu**: Olympus 12 · Laut 12 · Dunia Bawah 13 · Fusion 6
  (Common 7 · Rare 12 · Epic 14 · Legendary 10), art 2D datar anti-AI-slop,
  teks/angka typeset UI.
- **43 model 3D prosedural** kode lokal Three.js (`game/src/models.js`),
  galeri: `game/gallery-models.html`.
- **5 arena**: Batu Melayang Senja, Kuil Langit Olympus, Laut Dalam,
  Dunia Bawah Styx, Vulkanik Obsidian — pilar beralas menyatu dengan lantai.
- Engine + AI berkepribadian (agresif/defensif/fusion/trickster, tier
  easy→boss, tanpa curang), hero power, efek jalur berotasi, Last Stand,
  draft, tangga lawan, koleksi dari menang (tanpa gacha, legendary terjamin
  tiap kemenangan ke-5), tutorial ±1 menit, timer giliran, autosave.

## QA

- `node game/sim.mjs 500` — simulasi balance AI-vs-AI.
- `node game/qa.mjs --games 40` — checklist QA (katalog, art, model, arena,
  animasi, AI legal, fusion, autosave).
- `node game/test.mjs` — playtest browser headless + screenshot `game/shots/`.

## Status ekspansi mitologi dunia (2026-12-21)

- **Playable sekarang:** set Yunani 43 kartu (Olympus/Sea/Underworld + 6 fusion), 5 arena, AI, draft, ladder, koleksi, tutorial, autosave. QA: `node game/qa.mjs --games 40` → 18 PASS, 0 FAIL, 4 SKIP (visual manual).
- **Katalog dunia:** 51 mitologi, 408 kartu roster terdaftar di `game/src/mythology-registry.js` (`validateMythologyRegistry()` = `[]`), lembar riset bentuk kanonik per karakter di `docs/`.
- **Modul ekspansi:** 43 modul `game/src/myth-*.js` (kartu, hero power, arena, voice, fusion, spec art 2D, builder model 3D prosedural, lembar riset). Fase 1 (Norse/Mesir/Jepang, Hindu/Tiongkok/Aztek-Maya, Celtic/Mesopotamia/Slavic/Polinesia) sudah punya art 2D + kartu berbingkai lengkap: total 149 art + 149 kartu di `game/assets/`.
- **Belum terhubung ke gameplay:** kartu ekspansi belum bisa dipilih di draft/duel — fx baru tiap mitologi, gate biaya fusion, koreksi power-creep Celtic group, dan kepemilikan slug duplikat (taniwha, mere-pounamu, tangaroa, maui, garuda, hanuman) harus diselesaikan dulu. `node game/src/mythology-qa.js` masih FAIL (792 error, mayoritas art fase 2–4 yang memang belum dibuat + duplikat slug di atas).
- Kartu yang ditandai consultation-gated (budaya Indigenous/religi hidup) tidak dibangun/dipakai publik sebelum izin/konsultasi.
