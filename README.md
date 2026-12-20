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

- **149 kartu, 13 kubu playable**: Yunani 43 (Olympus 12 · Laut 12 · Dunia
  Bawah 13 · Fusion 6) + Fase 1 106 (Norse/Mesir/Jepang/Hindu/Tiongkok/
  Aztek-Maya masing-masing 10, Celtic/Mesopotamia/Slavia/Polinesia
  masing-masing 8, Fusion Fase 1 14; total Fusion 20), art 2D datar
  anti-AI-slop, teks/angka typeset UI. Kubu Fase 1 draft hybrid dengan
  kubu sekutu (pool 8–10 kartu tidak cukup untuk dek 24 sendiri).
- **149 model 3D prosedural** kode lokal Three.js: Yunani di
  `game/src/models.js` (galeri: `game/gallery-models.html`), Fase 1 di
  modul `game/src/myth-*.js` masing-masing, di-dispatch oleh
  `game/src/phase1.js` (`PHASE1.buildModel(slug, THREE)`).
- **5 arena**: Batu Melayang Senja, Kuil Langit Olympus, Laut Dalam,
  Dunia Bawah Styx, Vulkanik Obsidian — pilar beralas menyatu dengan lantai.
- Engine + AI berkepribadian (agresif/defensif/fusion/trickster, tier
  easy→boss, tanpa curang), hero power, efek jalur berotasi, Last Stand,
  draft, tangga lawan, koleksi dari menang (tanpa gacha, legendary terjamin
  tiap kemenangan ke-5), tutorial ±1 menit, timer giliran, autosave.

## QA

- `node game/sim.mjs 500` — simulasi balance AI-vs-AI (baseline Yunani;
  konsumen Node yang mau set Fase 1: `require('./game/src/phase1.js')`
  dulu — merge in-place ke DATA, urutan require terhadap engine/ai bebas).
- `node game/qa.mjs --games 40` — checklist QA (katalog, art, model, arena,
  animasi, AI legal, fusion, autosave).
- `node game/test.mjs` — playtest browser headless + screenshot `game/shots/`.

## Status ekspansi mitologi dunia (2026-12-21)

- **Playable sekarang:** Yunani + Fase 1 = 149 kartu / 13 kubu di draft
  (hybrid sekutu untuk kubu Fase 1), duel, AI, koleksi; semua fx Fase 1
  (spell/artefak pasif/on-play/keyword racun-terbang-dll) dan 10 hero power
  baru terimplementasi di `game/src/engine.js`, fusion memakai gate
  gabungan biaya §6 plan balance (<4 tidak bisa fusion; tier 4/5/6/8 →
  fusion nominal 5/6/7/9; resep eksak 26 dari modul menang bila bahan
  cocok dan gate terpenuhi). 5 arena Yunani, ladder, tutorial, autosave.
  QA: `node game/qa.mjs --games 40` → 18 PASS, 0 FAIL, 4 SKIP (visual
  manual); tes Node integrasi Fase 1 (semua kartu dimainkan, hero, fusion
  gate/tier/resep, 130 game AI legal, 106 model dibangun) lolos.
  Catatan balance: gate fusion menggeser sim Yunani 500/pasangan
  (Olympus–Sea 52,4%→60,0%, Olympus–Underworld 45,2%→53,6% vs baseline
  sebelum gate) karena eksploitasi fusion token murah tertutup — retune
  kompensasi (mis. hero Hades yang di bawah budget §4) pekerjaan
  koordinator, kartu/hero Yunani sendiri tidak diubah.
- **Katalog dunia:** 51 mitologi, 408 kartu roster terdaftar di `game/src/mythology-registry.js` (`validateMythologyRegistry()` = `[]`), lembar riset bentuk kanonik per karakter di `docs/`.
- **Modul ekspansi:** 43 modul `game/src/myth-*.js` (kartu, hero power, arena, voice, fusion, spec art 2D, builder model 3D prosedural, lembar riset). Fase 1 (Norse/Mesir/Jepang, Hindu/Tiongkok/Aztek-Maya, Celtic/Mesopotamia/Slavic/Polinesia) sudah punya art 2D + kartu berbingkai lengkap: total 149 art + 149 kartu di `game/assets/`.
- **Belum terhubung:** arena + voice Fase 1 (spec ada di modul), lawan
  tangga khusus kubu Fase 1 (lawan sekarang tetap 6 Yunani; kubu Fase 1
  bisa dipilih pemain dan dipakai AI), sim 13 kubu, koreksi power-creep
  Celtic group (§9 plan), dan fase 2–4. `node game/src/mythology-qa.js`
  masih FAIL (mayoritas art fase 2–4 yang memang belum dibuat + duplikat
  slug antar-modul fase lanjut: taniwha, mere-pounamu, tangaroa, maui,
  garuda, hanuman — di dalam set Fase 1 sendiri slug unik).
- Kartu yang ditandai consultation-gated (budaya Indigenous/religi hidup) tidak dibangun/dipakai publik sebelum izin/konsultasi.
