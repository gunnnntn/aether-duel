# Aether Duel — Mythology Voice System

Implementation: `game/src/mythology-voices.js` (`window.AD.MYTH_VOICES` in the
browser, `module.exports` under Node, same convention as the `myth-*.js`
expansions). This document is the design contract; the JS file is the source
of truth for numbers.

## Principles

1. **Identity = pitch + timbre + pace + word choice.** Never accent mimicry,
   never fake foreign gibberish, never sacred text read aloud. Every line is
   plain Indonesian delivered neutrally; a faction sounds distinct because of
   *what* it says and *how fast*, not because someone imitates an accent.
2. **One character, one voice, forever.** Each character has a fixed anchor
   pitch `f` (Hz) and waveform `t`. Per-syllable variation is deterministic
   (seeded by character id, max ±3% plus the faction contour), so Zeus sounds
   identical in every match — no random pitch drift.
3. **The Alt-2 narrator is untouched.** The narrator is not in this map, is
   never pitch-shifted or panned, and stays the 0 dB centre reference every
   other level below is measured against.
4. **Compatibility first.** `VOICES` entries keep the exact `{f, t}` shape
   `game/src/audio.js` reads (extra fields are ignored there). Every `f/t`
   that already existed in `audio.js`, `myth-norse-egypt-japan.js`, or
   `myth-celtic-meso-slavic-poly.js` is preserved verbatim — wiring this
   module in changes no existing character's pitch. `validate(existingMap)`
   asserts this and currently passes against all three maps.

## Coverage

- **11 factions**, each with a fallback voice + shared temperament:
  Olympus, Sea, Underworld, Fusion, Norse, Egyptian, Japanese, Celtic,
  Mesopotamian, Slavic, Polynesian.
- **28 legendaries**, each with an individual profile: base 10
  (Phoenix, Zeus, Kraken, Poseidon, Medusa, Cerberus, Hades, Naga Aether,
  Hydra Api, Titan Aether), Norse/Egyptian/Japanese 6 (Odin, Thor, Ra,
  Anubis, Amaterasu, Susanoo), Celtic/Mesopotamian/Slavic/Polynesian 8
  (Cernunnos, Morrigan, Gilgamesh, Ishtar, Perun, Veles, Māui, Pele), and
  cross-mythology fusion 4 (Ratu Gagak Eclipse, Raja Sungai Bintang,
  Phoenix Burung Api, Taniwha Kraken).
- **15 additional named voices**: Athena, Bram, Luma, Kira, Mara, Charon,
  Kael (opponents/heroes), Banshee, Cú Chulainn, Pazuzu, Enkidu, Baba Yaga,
  Domovoi, Tangaroa, Taniwha.
- Total: **54 entries** in `VOICES` (11 faction + 43 character). Any other
  card falls back to its faction voice via `profileFor(name, faction)`, and
  an unknown speaker to a neutral 160 Hz triangle (same default as audio.js).

## Profile parameters

Per faction (inherited by members): formant multipliers `[F1, F2]` on `f`
(vowel colour), speaking rate (syllables/sec), breath-noise blend 0–1,
reverb send 0–1, pitch contour per syllable (negative = falling/declarative),
and base gain. Per character: anchor `f`, waveform `t`, vibrato Hz, timbre
note. Fusion legendaries blend both parent factions' formants, so e.g.
Taniwha Kraken (62 Hz) sits between Taniwha and Kraken in pitch and colour.

| Faction | f (Hz) | Wave | Rate | Breath | Reverb | Dialogue style |
|---|---|---|---|---|---|---|
| Olympus | 147 | triangle | 4.6 | 0.08 | 0.45 | Declarative, bright; short sentences, verb first |
| Sea | 131 | sine | 4.0 | 0.22 | 0.55 | Flowing; tide/current metaphors, patient threats |
| Underworld | 98 | sine | 3.4 | 0.35 | 0.65 | Slow, certain; price, debt, the crossing. Never mocks the dead |
| Fusion | 139 | sawtooth | 4.8 | 0.15 | 0.40 | Two elements in one breath; paired clauses, rising energy |
| Norse | 123 | triangle | 4.2 | 0.18 | 0.50 | Terse; oaths, winter, the price of a choice. Dry humour only |
| Egyptian | 139 | triangle | 3.9 | 0.12 | 0.60 | Ceremonial, balanced; sun, river, scales. No real sacred text |
| Japanese | 175 | sine | 4.4 | 0.10 | 0.42 | Soft, precise; season, dawn, storm named plainly |
| Celtic | 147 | triangle | 4.1 | 0.20 | 0.58 | Mist over oak forest; prophecy as announcement, not threat |
| Mesopotamian | 131 | triangle | 4.0 | 0.14 | 0.52 | Bronze-and-clay weight; gates, rivers, the written tablet |
| Slavic | 139 | triangle | 4.3 | 0.16 | 0.48 | Hearth-warm, pine-dark; thunder and roots paired |
| Polynesian | 155 | sine | 4.2 | 0.18 | 0.46 | Open-ocean; voyaging, islands, volcano fire. Unhurried |

Legendary anchors (full table with formant Hz in the JS `CHARACTERS`):
lowest Titan Aether 58 Hz sine → Taniwha Kraken 62 → Kraken 65 → Cerberus 73
(triple growl: centre head + two detuned heads panned ±0.18) → Anubis 78 →
Hades/Veles 82 (same pitch, separated by formants: Hades colder, Veles
warmer) → Odin 87 → Zeus/Cernunnos/Raja Sungai Bintang 98 → Thor/Perun 104
(Perun drier, less reverb) → Poseidon/Gilgamesh 110 → Ra 117 → Susanoo 131 →
Ratu Gagak Eclipse/Māui 185 → Medusa/Morrigan 196 → Pele 208 → Ishtar 233 →
Amaterasu 262 → Phoenix Burung Api 523 → Phoenix 880 (bird cries, short calls
only, never fake speech).

Near-duplicates are deliberate and separated by timbre/formant/reverb, not by
pitch alone — that is what keeps 28 legendaries recognisable in a 0.5 s blip.

## Dialogue lines

`LINES[faction][event]` with events `summon` / `attack` / `victory` (2 lines
each for summon/attack, 1 for victory; 55 lines total, Indonesian).
`lineFor(faction, event, seed)` picks deterministically — same seed, same
line, every match. Lines follow the faction style column above; creature
legendaries (Phoenix, Kraken, Cerberus…) use calls, subtitled as bracketed
descriptors (e.g. `[raungan tiga kepala]`), never invented words.

## Spatial pan

Lane base matches `audio.js` `lanePan`: left −0.55, centre 0, right +0.55.
Side bias: player −0.12, opponent +0.12, so the two heroes never sit on top
of each other. Hard clamp ±0.8, matching `audio.js` `out()`. Narrator always
centre (0). Cerberus side heads add ±0.18 around the lane pan.

## Mix levels (dB vs Alt-2 narrator reference)

| Layer | Gain | Pan | Ducking |
|---|---|---|---|
| Alt-2 narrator (reference, unchanged) | 0 dB | centre | — |
| Legendary line | −3 dB | lane | music −6, ambience −4, 300 ms tail |
| Opponent line | −4 dB | side | music −6, ambience −4, 300 ms tail |
| Faction blip | −8 dB | lane | music −3, ambience −2, 150 ms tail |
| Creature call | −9 dB | lane | none |
| Music | −16 dB | centre | ducked as above |
| Ambience | −22 dB | centre | ducked as above |
| Master ceiling | −1 dB | — | no voice may push past it |

SFX never duck the narrator; the legendary arrival sting ducks under its own
voice line, not over it. `voiceParams()` returns the linear gain, pan, pitch
contour, and duck spec for one event.

## Subtitle rules

`subtitleFor(who, text)` enforces: speaker label always shown
(`Odin: …`), max 42 characters per line, max 2 lines, reading speed
≤ 17 chars/sec, minimum display 1.8 s, maximum 6 s, positioned in the bottom
safe area so it never covers the lanes or crystals. Overflow is flagged
(`truncated: true`) rather than silently shrinking the font — the fix is a
shorter line, not smaller text. Subtitles are on by default for every voice
line; muting audio never hides them.

## Integration (coordinator)

```js
// after audio.js + mythology-voices.js load:
Object.assign(AD.SFX_VOICES || {}, AD.MYTH_VOICES.VOICES); // or merge into audio.js VOICES
const p = AD.MYTH_VOICES.voiceParams('zeus', { lane: 2, side: 'player', event: 'summon' });
// p: { f:98, t:'sawtooth', formantHz:[333,735], pitches:[100.9,97.8,95.6,92.5],
//      syllableMs:217, pan:0.43, gainDb:-3, gain:0.708, duck:{music:-6,...} }
AD.MYTH_VOICES.validate(existingVoicesMap); // { ok:true, factions:11, characters:43, legendaries:28, voices:54 }
```

No existing file was modified; this module only adds. If a future expansion
adds a faction or legendary, add it to `FACTIONS`/`CHARACTERS`/`LEGENDARIES`
and `validate()` will fail until coverage is complete.
