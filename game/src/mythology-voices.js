// Aether Duel — mythology voice profiles (all factions + legendaries).
// Plain script like data.js/myth-*.js: attaches window.AD.MYTH_VOICES in the
// browser, module.exports under Node. Coordinator integration:
//   VOICES        -> merge into audio.js VOICES (entries keep the exact {f,t}
//                    shape audio.js reads; extra fields are ignored there).
//                    Existing f/t values from audio.js and the myth-*.js
//                    expansion VOICES maps are preserved verbatim, so no
//                    character changes pitch when this module is wired in.
//   profileFor()  -> full profile (formants, rate, breath, reverb, gain).
//   voiceParams() -> per-event playback params incl. spatial pan + mix gain.
//   lineFor()     -> deterministic faction dialogue line per event.
//   subtitleFor() -> wrapped, timed subtitle cue for a line.
// Respect rule: character identity comes from pitch/timbre/pace/word choice
// only. No mocking accents, no fake foreign gibberish, no sacred text.
// The Alt-2 narrator is NOT in this map and is never pitch-shifted, panned,
// or re-mixed here; narration stays the 0 dB centre reference (see MIX).
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_VOICES = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

// ---- Faction defaults: the shared "room + temperament" every member inherits.
// formant: [F1,F2] multipliers on f (vowel colour); rate: syllables/sec;
// breath: 0..1 noise blend; reverb: 0..1 send; contour: pitch drift per
// syllable (negative = falling, declarative); gainDb: vs narrator reference.
var FACTIONS = {
  Olympus:      { f:147, t:'triangle', formant:[3.4,7.5], rate:4.6, breath:0.08, reverb:0.45, contour:-0.012, gainDb:-6,
    style:'Deklaratif dan terang; kalimat pendek, kata kerja di depan, tanpa basa-basi.' },
  Sea:          { f:131, t:'sine',     formant:[3.0,6.2], rate:4.0, breath:0.22, reverb:0.55, contour:-0.006, gainDb:-7,
    style:'Mengalir seperti ombak; metafora arus/pasang, tempo sabar, ancaman disampaikan tenang.' },
  Underworld:   { f:98,  t:'sine',     formant:[2.6,5.0], rate:3.4, breath:0.35, reverb:0.65, contour:-0.018, gainDb:-7,
    style:'Pelan dan pasti; soal harga, utang, dan penyeberangan. Tidak berteriak, tidak mengejek yang mati.' },
  Fusion:       { f:139, t:'sawtooth', formant:[3.2,6.8], rate:4.8, breath:0.15, reverb:0.40, contour: 0.004, gainDb:-5,
    style:'Dua unsur dalam satu napas; kalimat berpasangan (api/es, sayap/petir), energi naik di akhir.' },
  Norse:        { f:123, t:'triangle', formant:[2.9,5.8], rate:4.2, breath:0.18, reverb:0.50, contour:-0.014, gainDb:-6,
    style:'Lugas dan hemat kata; sumpah, musim dingin, dan harga sebuah pilihan. Humor kering, bukan lelucon.' },
  Egyptian:     { f:139, t:'triangle', formant:[3.1,6.6], rate:3.9, breath:0.12, reverb:0.60, contour:-0.008, gainDb:-6,
    style:'Seremonial dan seimbang; matahari, sungai, dan timbangan. Sapaan hormat, tanpa teks suci asli.' },
  Japanese:     { f:175, t:'sine',     formant:[3.6,8.0], rate:4.4, breath:0.10, reverb:0.42, contour:-0.004, gainDb:-7,
    style:'Lembut dan presisi; musim, fajar, dan badai disebut apa adanya. Sopan, tidak dibuat-buat.' },
  Celtic:       { f:147, t:'triangle', formant:[3.0,6.4], rate:4.1, breath:0.20, reverb:0.58, contour:-0.010, gainDb:-7,
    style:'Seperti kabut di hutan ek; ramalan dan peringatan disampaikan sebagai pengumuman, bukan ancaman.' },
  Mesopotamian: { f:131, t:'triangle', formant:[2.8,5.6], rate:4.0, breath:0.14, reverb:0.52, contour:-0.012, gainDb:-6,
    style:'Berat seperti perunggu dan tanah liat; gerbang, sungai, dan takdir yang tertulis di tablet.' },
  Slavic:       { f:139, t:'triangle', formant:[2.9,6.0], rate:4.3, breath:0.16, reverb:0.48, contour:-0.010, gainDb:-6,
    style:'Hangat perapian, gelap hutan pinus; petir dan akar disebut berpasangan, nada membumi.' },
  Polynesian:   { f:155, t:'sine',     formant:[3.3,7.0], rate:4.2, breath:0.18, reverb:0.46, contour:-0.002, gainDb:-6,
    style:'Terbuka seperti laut lepas; pelayaran, pulau, dan api gunung. Ramah, tidak terburu-buru.' }
};

// ---- Characters. f/t are the identity anchor: identical on every line, every
// match. Existing values copied verbatim from audio.js / myth-*.js VOICES.
// `vib` = vibrato Hz, `pan` = personal pan bias added to the lane pan.
var CHARACTERS = {
  // Olympus / Sea / Underworld / Fusion legendaries + named voices (audio.js)
  zeus:      { f:98,  t:'sawtooth', faction:'Olympus',    vib:4.5, note:'deep booming baritone, thunder under the words' },
  phoenix:   { f:880, t:'sine',     faction:'Olympus',    vib:6.0, note:'bright bird cry, not a speaking voice; short calls only' },
  athena:    { f:220, t:'triangle', faction:'Olympus',    vib:5.0, note:'clear alto, measured strategist' },
  poseidon:  { f:110, t:'triangle', faction:'Sea',        vib:4.0, note:'resonant, tide-slow swell' },
  kraken:    { f:65,  t:'sawtooth', faction:'Sea',        vib:2.5, note:'sub-bass rumble, felt more than heard' },
  hades:     { f:82,  t:'sine',     faction:'Underworld', vib:3.0, note:'whisper-low, dry, unhurried' },
  medusa:    { f:196, t:'sine',     faction:'Underworld', vib:5.5, note:'cool alto, serpent hiss in the breath layer' },
  cerberus:  { f:73,  t:'sawtooth', faction:'Underworld', vib:3.0, note:'triple growl: centre head + two detuned side heads (pan -0.18/+0.18)' },
  'naga-aether':  { f:92,  t:'sawtooth', faction:'Fusion', vib:3.5, note:'dragon bass with aether shimmer overtone' },
  'hydra-api':    { f:104, t:'sawtooth', faction:'Fusion', vib:4.0, note:'layered heads, each syllable a different head' },
  'titan-aether': { f:58,  t:'sine',     faction:'Fusion', vib:2.0, note:'lowest voice in the game; arena-scale rumble' },
  // Opponents (data.js) — same people, same voices, every appearance
  bram:  { f:123, t:'square',   faction:'Olympus',    vib:4.0, note:'gruff fire-keeper' },
  luma:  { f:262, t:'triangle', faction:'Sea',        vib:5.5, note:'bright reef soprano' },
  kira:  { f:208, t:'triangle', faction:'Olympus',    vib:5.0, note:'precise strategos alto, counts lanes aloud' },
  mara:  { f:175, t:'sawtooth', faction:'Sea',        vib:4.5, note:'kraken-mouth mezzo, wet edge' },
  charon:{ f:87,  t:'sine',     faction:'Underworld', vib:3.0, note:'young ferryman, polite and flat' },
  kael:  { f:165, t:'triangle', faction:'Underworld', vib:5.0, note:'sly void tenor, smiles while threatening' },
  // Norse / Egyptian / Japanese legendaries (myth-norse-egypt-japan.js)
  odin:      { f:87,  t:'triangle', faction:'Norse',    vib:3.5, note:'deep, weathered, slow; raven-caw formant' },
  thor:      { f:104, t:'sawtooth', faction:'Norse',    vib:4.5, note:'booming baritone, thunder crackle' },
  ra:        { f:117, t:'triangle', faction:'Egyptian', vib:4.5, note:'resonant solar tenor, bright overtone' },
  anubis:    { f:78,  t:'sine',     faction:'Egyptian', vib:3.0, note:'low funerary whisper, dry and calm' },
  amaterasu: { f:262, t:'sine',     faction:'Japanese', vib:5.5, note:'clear warm soprano, gentle dawn bell' },
  susanoo:   { f:131, t:'sawtooth', faction:'Japanese', vib:5.0, note:'wild storm tenor, rough sea edge' },
  // Celtic / Mesopotamian / Slavic / Polynesian (myth-celtic-meso-slavic-poly.js)
  cernunnos:   { f:98,  t:'sine',     faction:'Celtic',       vib:3.5, note:'deep forest calm' },
  morrigan:    { f:196, t:'sawtooth', faction:'Celtic',       vib:5.0, note:'crow-edged alto, prophetic' },
  banshee:     { f:392, t:'sine',     faction:'Celtic',       vib:6.5, note:'wailing soprano glissando; a lament, never a jump-scare' },
  'cu-chulainn':{ f:175, t:'square',  faction:'Celtic',       vib:5.5, note:'young fierce tenor' },
  gilgamesh:   { f:110, t:'sawtooth', faction:'Mesopotamian', vib:4.0, note:'kingly baritone' },
  ishtar:      { f:233, t:'triangle', faction:'Mesopotamian', vib:5.0, note:'bright star alto, commanding' },
  pazuzu:      { f:87,  t:'sawtooth', faction:'Mesopotamian', vib:3.5, note:'wind-growl bass' },
  enkidu:      { f:123, t:'square',   faction:'Mesopotamian', vib:4.5, note:'wild rough baritone' },
  perun:       { f:104, t:'sawtooth', faction:'Slavic',       vib:4.5, note:'thunder baritone (distinct from Thor: drier, less reverb)' },
  veles:       { f:82,  t:'sine',     faction:'Slavic',       vib:3.0, note:'under-root whisper bass (distinct from Hades: warmer formants)' },
  'baba-yaga': { f:262, t:'square',   faction:'Slavic',       vib:6.0, note:'elder alto, sharp and amused; never a mocking cackle' },
  domovoi:     { f:165, t:'triangle', faction:'Slavic',       vib:4.5, note:'small gruff hearth voice' },
  maui:        { f:185, t:'triangle', faction:'Polynesian',   vib:5.5, note:'cheerful young tenor' },
  pele:        { f:208, t:'triangle', faction:'Polynesian',   vib:5.0, note:'dignified warm alto, volcanic weight' },
  tangaroa:    { f:92,  t:'sine',     faction:'Polynesian',   vib:3.0, note:'deep tide bass' },
  taniwha:     { f:73,  t:'sine',     faction:'Polynesian',   vib:2.5, note:'river-deep rumble' },
  // Cross-mythology fusion legendaries: pitch sits between both parents,
  // formants blend both factions (see profileFor blend).
  'ratu-gagak-eclipse': { f:185, t:'sawtooth', faction:'Fusion', parents:['Celtic','Underworld'], vib:5.0, note:'crow-queen alto over an eclipse hush' },
  'raja-sungai-bintang':{ f:98,  t:'triangle', faction:'Fusion', parents:['Mesopotamian','Sea'],   vib:3.5, note:'river-king baritone, star-bright overtone' },
  'phoenix-burung-api': { f:523, t:'sine',     faction:'Fusion', parents:['Slavic','Olympus'],     vib:6.0, note:'firebird cry, lower and warmer than Phoenix' },
  'taniwha-kraken':     { f:62,  t:'sawtooth', faction:'Fusion', parents:['Polynesian','Sea'],     vib:2.5, note:'river-deep meets kraken sub-bass' }
};

// Every Legendary slug in the catalogue (base 10 + NEJ 6 + CMSP 8 + fusion 4).
var LEGENDARIES = ['phoenix','zeus','kraken','poseidon','medusa','cerberus','hades',
  'naga-aether','hydra-api','titan-aether','odin','thor','ra','anubis','amaterasu',
  'susanoo','cernunnos','morrigan','gilgamesh','ishtar','perun','veles','maui','pele',
  'ratu-gagak-eclipse','raja-sungai-bintang','phoenix-burung-api','taniwha-kraken'];

// ---- Mix: dB relative to the Alt-2 narrator reference (0 dB, centre).
// Ducking: music -6 dB and ambience -4 dB for the line + 300 ms tail;
// SFX never duck the narrator; legendary arrival sting ducks under its line.
var MIX = {
  narrator:      { gainDb: 0,   pan: 0,    duck: null },
  legendaryLine: { gainDb: -3,  pan: 'lane', duck: { music: -6, ambience: -4, tailMs: 300 } },
  factionBlip:   { gainDb: -8,  pan: 'lane', duck: { music: -3, ambience: -2, tailMs: 150 } },
  opponentLine:  { gainDb: -4,  pan: 'side', duck: { music: -6, ambience: -4, tailMs: 300 } },
  creatureCall:  { gainDb: -9,  pan: 'lane', duck: null },
  music:         { gainDb: -16, pan: 0 },
  ambience:      { gainDb: -22, pan: 0 },
  ceilingDb: -1 // master limiter ceiling; no voice may push past it
};

// ---- Spatial pan: lane base matches audio.js lanePan; side bias keeps the
// opponent slightly off-centre; hard clamp matches audio.js out() (±0.8).
var LANE_PAN = [-0.55, 0, 0.55];
function panFor(lane, side, bias) {
  var p = (LANE_PAN[lane] || 0) + (side === 'opponent' ? 0.12 : side === 'player' ? -0.12 : 0) + (bias || 0);
  return Math.max(-0.8, Math.min(0.8, Math.round(p * 100) / 100));
}

// Deterministic per-character variation: same seed -> same contour every
// match (no random pitch drift). Max deviation ±3% around the anchor f.
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function syllablePitch(profile, i) {
  var wobble = ((hash(profile.id + ':' + i) % 7) - 3) * 0.01; // -3%..+3%
  return Math.round(profile.f * (1 + wobble + profile.contour * i) * 10) / 10;
}

function blend(a, b) { return a.map(function (v, i) { return Math.round(((v + b[i]) / 2) * 100) / 100; }); }

// Full profile for a character slug, a faction name, or an unknown speaker
// (falls back to its faction, then to a neutral 160 Hz triangle like audio.js).
function profileFor(who, faction) {
  var id = String(who || '').toLowerCase();
  var c = CHARACTERS[id];
  var fName = c ? c.faction : (FACTIONS[who] ? who : faction);
  var base = FACTIONS[fName] || { f: 160, t: 'triangle', formant: [3.2, 6.8], rate: 4.4, breath: 0.15, reverb: 0.45, contour: -0.008, gainDb: -7, style: '' };
  var formant = base.formant;
  if (c && c.parents) formant = blend(FACTIONS[c.parents[0]].formant, FACTIONS[c.parents[1]].formant);
  var f = c ? c.f : base.f;
  return {
    id: c ? id : (fName || 'neutral'), name: who, faction: fName || null,
    f: f, t: c ? c.t : base.t, formant: formant,
    formantHz: formant.map(function (m) { return Math.round(f * m); }),
    rate: base.rate, breath: base.breath, reverb: base.reverb,
    contour: base.contour, vibratoHz: c ? c.vib : 4.5,
    gainDb: LEGENDARIES.indexOf(id) >= 0 ? MIX.legendaryLine.gainDb : base.gainDb,
    style: base.style, note: c ? c.note : 'faction fallback voice',
    legendary: LEGENDARIES.indexOf(id) >= 0
  };
}

// audio.js-compatible VOICES map: {slugOrFaction: {f, t, ...profile extras}}.
// Merge order for the coordinator: Object.assign({}, audioVoices, VOICES) is
// safe because shared keys carry identical f/t (asserted in validate()).
var VOICES = {};
Object.keys(FACTIONS).forEach(function (name) { var p = profileFor(name); VOICES[name] = { f: p.f, t: p.t, faction: name, formant: p.formant, rate: p.rate, reverb: p.reverb }; });
Object.keys(CHARACTERS).forEach(function (id) { var p = profileFor(id); VOICES[id] = { f: p.f, t: p.t, faction: p.faction, formant: p.formant, rate: p.rate, reverb: p.reverb, legendary: p.legendary }; });

// Per-event playback parameters. event: summon|attack|hurt|victory|defeat|call
function voiceParams(who, opts) {
  opts = opts || {};
  var p = profileFor(who, opts.faction);
  var kind = p.legendary ? 'legendaryLine' : (opts.opponent ? 'opponentLine' : 'factionBlip');
  var syllables = opts.syllables || (opts.event === 'call' ? 2 : 4);
  var pitches = [];
  for (var i = 0; i < syllables; i++) pitches.push(syllablePitch(p, i));
  return {
    id: p.id, f: p.f, t: p.t, formantHz: p.formantHz, vibratoHz: p.vibratoHz,
    breath: p.breath, reverb: p.reverb, rate: p.rate,
    syllables: syllables, pitches: pitches,
    syllableMs: Math.round(1000 / p.rate),
    pan: panFor(opts.lane, opts.side, opts.panBias),
    gainDb: MIX[kind].gainDb, gain: Math.round(Math.pow(10, MIX[kind].gainDb / 20) * 1000) / 1000,
    duck: MIX[kind].duck
  };
}

// ---- Dialogue lines per faction (Indonesian, neutral delivery). Written in
// each faction's style; identity is word choice + pace, never accent mimicry.
var LINES = {
  Olympus:      { summon:['Langit sudah memutuskan. Berdiri di sisiku.','Petir tidak menunggu izin.'], attack:['Turun. Sekarang.','Ini sambaran pertama.'], victory:['Olympus tetap di atas.'] },
  Sea:          { summon:['Pasang naik. Ikuti arusnya, jangan lawan.','Laut tidak terburu-buru. Laut juga tidak berhenti.'], attack:['Ombak berikutnya lebih besar.','Kedalaman memanggil namamu.'], victory:['Air kembali tenang. Untuk sementara.'] },
  Underworld:   { summon:['Satu koin untuk penyeberangan. Sisanya urusanku.','Yang mati tidak perlu berteriak.'], attack:['Utangmu jatuh tempo.','Pintu ini hanya terbuka satu arah.'], victory:['Semua jiwa sudah terhitung.'] },
  Fusion:       { summon:['Dua unsur, satu napas. Lihat hasilnya.','Api dan es sepakat untuk sekali ini.'], attack:['Sayap dan petir, bersamaan.','Gabungan ini tidak bisa diurai lagi.'], victory:['Dua dunia, satu kemenangan.'] },
  Norse:        { summon:['Musim dingin datang. Berdiri atau tumbang.','Sumpahku sederhana: tidak mundur.'], attack:['Harga pilihanmu sudah ditentukan.','Dingin tidak mengenal belas kasihan.'], victory:['Kita masih berdiri. Itu cukup.'] },
  Egyptian:     { summon:['Matahari terbit, sungai mengalir, timbangan menunggu.','Berat hatimu akan diukur dengan adil.'], attack:['Cahaya tidak bisa ditawar.','Nil mengingat segalanya.'], victory:['Keseimbangan kembali.'] },
  Japanese:     { summon:['Fajar datang dengan tenang. Sambutlah.','Badai pun punya tata krama.'], attack:['Satu gerakan, selesai.','Ombak besar tidak perlu berteriak.'], victory:['Musim berganti. Kita tetap di sini.'] },
  Celtic:       { summon:['Kabut membuka jalan bagi yang berani.','Gagak sudah melihat medan ini.'], attack:['Hutan sudah memutuskan.','Ratapan itu pengumuman, bukan ancaman.'], victory:['Kabut menutup kembali. Pulanglah.'] },
  Mesopotamian: { summon:['Gerbang ini dijaga sejak kota pertama berdiri.','Takdirmu tertulis. Aku hanya membacakannya.'], attack:['Sungai besar tidak bisa dibendung tangan kosong.','Perunggu mengingat setiap pukulan.'], victory:['Tabletnya lengkap. Ceritanya selesai.'] },
  Slavic:       { summon:['Perapian menyala, hutan mengawasi.','Petir memilih pohon tertinggi. Berdirilah tegak.'], attack:['Akar dan petir bekerja bersama.','Dingin hutan tidak memaafkan yang lengah.'], victory:['Api di perapian masih menyala.'] },
  Polynesian:   { summon:['Laut lepas memanggil. Kita berlayar.','Pulau ini diangkat dari kedalaman. Hormatilah.'], attack:['Arus besar datang dari jauh.','Api gunung tidak meminta izin.'], victory:['Kita sampai. Laut mengantar kita pulang.'] }
};
// Deterministic pick: same faction+event+seed -> same line, every match.
function lineFor(faction, event, seed) {
  var set = (LINES[faction] || LINES.Olympus)[event] || LINES[faction] && LINES[faction].summon || LINES.Olympus.summon;
  return set[hash(faction + ':' + event + ':' + (seed || 0)) % set.length];
}

// ---- Subtitles: speaker-labelled, max 42 chars/line, max 2 lines, reading
// speed <= 17 chars/sec, minimum display 1.8 s, never covering the lanes
// (bottom safe area). Creature calls get a bracketed descriptor, not fake words.
var SUBTITLE = { maxCharsPerLine: 42, maxLines: 2, maxCps: 17, minMs: 1800, maxMs: 6000, position: 'bottom-safe-area', speakerLabel: true };
function subtitleFor(who, text, opts) {
  opts = opts || {};
  var label = opts.label || String(who || '');
  var words = String(text || '').split(/\s+/).filter(Boolean), lines = [], cur = '';
  words.forEach(function (w) {
    if ((cur + ' ' + w).trim().length > SUBTITLE.maxCharsPerLine && cur) { lines.push(cur); cur = w; }
    else cur = (cur + ' ' + w).trim();
  });
  if (cur) lines.push(cur);
  var overflow = lines.length > SUBTITLE.maxLines;
  lines = lines.slice(0, SUBTITLE.maxLines);
  var chars = lines.join(' ').length;
  var ms = Math.max(SUBTITLE.minMs, Math.min(SUBTITLE.maxMs, Math.ceil(chars / SUBTITLE.maxCps * 1000)));
  return { speaker: label, lines: lines, text: label + ': ' + lines.join('\n'),
    durationMs: ms, cps: Math.round(chars / (ms / 1000) * 10) / 10,
    truncated: overflow, position: SUBTITLE.position };
}

// Coverage + compatibility self-check for the coordinator / tests.
function validate(existingVoices) {
  var errors = [];
  LEGENDARIES.forEach(function (id) { if (!VOICES[id]) errors.push('missing legendary voice: ' + id); });
  Object.keys(FACTIONS).forEach(function (n) { if (!VOICES[n]) errors.push('missing faction voice: ' + n); });
  Object.keys(VOICES).forEach(function (k) {
    var v = VOICES[k];
    if (!(v.f >= 50 && v.f <= 1000)) errors.push(k + ': f out of range ' + v.f);
    if (['sine','triangle','sawtooth','square'].indexOf(v.t) < 0) errors.push(k + ': bad waveform ' + v.t);
    if (existingVoices && existingVoices[k] && (existingVoices[k].f !== v.f || existingVoices[k].t !== v.t))
      errors.push(k + ': f/t drift vs existing map (' + existingVoices[k].f + '/' + existingVoices[k].t + ' -> ' + v.f + '/' + v.t + ')');
  });
  if (VOICES.narrator || VOICES['alt-2']) errors.push('narrator must not be in this map');
  return { ok: errors.length === 0, errors: errors,
    factions: Object.keys(FACTIONS).length, characters: Object.keys(CHARACTERS).length,
    legendaries: LEGENDARIES.length, voices: Object.keys(VOICES).length };
}

return { FACTIONS: FACTIONS, CHARACTERS: CHARACTERS, LEGENDARIES: LEGENDARIES,
  VOICES: VOICES, MIX: MIX, LINES: LINES, SUBTITLE: SUBTITLE, LANE_PAN: LANE_PAN,
  profileFor: profileFor, voiceParams: voiceParams, panFor: panFor,
  lineFor: lineFor, subtitleFor: subtitleFor, validate: validate };
});
