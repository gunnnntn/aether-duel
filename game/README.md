# AETHER DUEL — playable build

Offline, self-contained web game. No CDN, no build step.

## Run

```bash
cd game
python3 -m http.server 8000
# open http://localhost:8000/
```

Opening `index.html` via `file://` also works in most browsers, but a local
server is recommended (localStorage + module-free scripts behave consistently).
Model gallery: `gallery.html` (all 43 procedural 3D models, click to view live;
`gallery.html?sheet=Olympus|Sea|Underworld|Fusion` for contact sheets).

## How to play

- Pick an opponent on the ladder + an arena, draft a faction deck
  (8 picks × 3 copies = 24), then duel.
- 3 lanes (Api/Es/Badai), 2 slots per side per lane, lane crystals 30 HP,
  life 20. Win by destroying **2 of 3 enemy crystals** or reducing enemy life to 0.
- Hand 5, draw 1/turn, energy 3 → +1/turn (cap 8), refill each turn.
  Second player draws an extra card and gets +1 energy for their first 3 turns
  (sim-tuned compensation; first-player win rate ≈ 50%).
- Click a hand card (or drag it), then click a highlighted slot/target.
  Every played card **emerges on the arena floor as a living 3D form** matching
  its artwork (procedural Three.js model per card, see `src/models3d.js`):
  idle breathing/bobbing, head look, blinking, wing/tail/tentacle/cloth sway,
  element particles, attack lunge, hit shake, death dissolve, summon rise from
  the spinning card. Size scales with rarity; Legendary/Fusion arrivals get a
  banner, aether burst, camera zoom/shake and procedural sound.
  Spells manifest as 3D effects (lightning storm / wave / Styx fog with skull),
  artefacts as floating 3D objects beside their owner.
- End of your turn your ready units auto-attack: opposing unit in the lane
  (same slot first), else the lane crystal (life once destroyed). Defenders
  retaliate if they survive. Newly summoned units attack from your next turn.
  Flying units skip ground units; only flying opponents can block them.
- **Fusion:** click two of your units in the same lane → confirm FUSION (1 energy).
  Result by lane (Api→Hydra Api, Es→Leviathan Es, Badai→Griffin Badai) with
  secret recipes: Olympus+Sea→Naga Aether, Olympus+Underworld→Ksatria Eclipse,
  two Legendaries (or fusing a fusion)→Titan Aether. **Counter:** Kabut Styx
  splits an enemy fusion in the target lane back into its two parts
  (half the fusion's HP each; a part returns to hand if no slot is free)
  and applies −2 ATK for a round.
- **Hero powers** (2 energy, once/turn): Zeus — 3 damage to a unit
  (or 2 to the weakest crystal); Poseidon — wave: 1 damage to enemy units in
  their densest lane + heal your weakest crystal 2; Hades — summon a 0/1 Jiwa
  token in a chosen slot (drain 2 life + heal 2 if the board is full).
- **Lane effects:** Api attacks burn the target (1 damage at the start of its
  owner's turn); units attacked in Es have a 20% chance to freeze (skip their
  next attack); units in Badai get +1 ATK. One lane is *empowered* each round
  in rotation (Es freeze 40% when empowered; Api burn 1 and Badai +1 ATK are
  flat after balance tuning — empowered Api/Badai grant no extra), shown in the HUD.
- **Last Stand:** first time any of your crystals drops to ≤8 HP you gain
  +1 energy and draw 1 (once per player).
- 90-second turn timer (auto end), surrender button, autosave to localStorage
  after every action + Resume on the menu, mute toggle (procedural WebAudio SFX).
- **AI ladder:** 6 opponents with personalities (aggressive/defensive/control/
  fusion-focused) and rising deck/decision quality; the last is the fusion boss
  Kael. AI plays cards, hero power and fusions with visible pacing.
- **Collection:** cards are earned by winning (no gacha) — 2 cards per win,
  plus a fusion card if you fused. Arenas unlock by beating that faction;
  Volcano by beating the fusion boss. Progress persists in localStorage.
- **Tutorial:** guided 1-minute overlay match from the menu.

## Balance

Catalogue stats/effect text are exactly as in `../catalogue.py` (43 cards).
Headless AI-vs-AI simulation uses the same engine/AI as the browser game:

```bash
node sim.mjs 500   # 500 games per faction pairing = 1500 games
```

Tuning was done only via hero powers, lane effects, second-player compensation
and revive strength — never catalogue stats. Target: every faction pairing
inside 45–55%, ~13 rounds/game (≈10–13 minutes at human pace).
QA 2026-12-21 (after parallel catalogue retune shifted Olympus to 58.2% vs Sea):
Zeus bolt flat 3 (no fusion/legendary bonus), Poseidon heal fixed to weakest
crystal, Api empowered burn 2→1, Badai empowered +2→+1 ATK.
`node sim.mjs 2000 --quick` (6000 games): Olympus/Sea 54.9/45.1,
Olympus/Underworld 49.3/50.7, Sea/Underworld 54.9/45.1, first-player 50.6%,
avg 13.8 rounds, 0 illegal actions, 0 crashes. Note data.js/engine.js were
being edited by the parallel team during QA; re-run sim after their retune lands.

## Playtest

```bash
node test.mjs   # Playwright headless Chromium, full flow + screenshots in shots/
```

Flow: menu → ladder → draft → play card (emergence) → legendary arrival →
fusion → end turn (auto-attack + AI turn) → hero power → side camera →
4 unlockable arenas → surrender/game over → collection → tutorial →
narrow viewport (480×900) → gallery contact sheets. Fails on any
console/page error. Note: headless uses SwiftShader (software GL); the game
detects it and lowers resolution/shadows, so headless FPS is not representative
of a real GPU/phone.

## Code map (file ownership)

| File | Owner / role |
|---|---|
| `index.html`, `style.css`, `src/main.js` | game shell, screens, battle UI, event animation, draft/ladder/collection/tutorial/autosave |
| `src/data.js` | catalogue data (43 cards, factions, lanes, arenas, opponents) |
| `src/engine.js` | pure rules engine (shared browser + sim) |
| `src/ai.js` | AI personalities/difficulty |
| `src/models3d.js` | procedural 3D models for all 43 cards + idle/attack/hit animation |
| `src/arenas.js` | 3D arenas with integrated pillars/crystals (integrated by main.js; point lights disabled there for perf) |
| `src/audio.js` | procedural WebAudio SFX |
| `gallery.html` | 43-model gallery + contact sheets |
| `sim.mjs`, `test.mjs` | balance sim, automated playtest |
| `assets/cards|art|arena/*.jpg` | composed cards, card art, arena paintings (copied/resized from `../cards`, `../assets`) |
| `vendor/three.min.js` | Three.js r160 (offline) |

Other modules present from parallel work (`src/models.js`, `src/hud.js`,
`src/hud.css`, `src/animations.js`, `src/cards.js`) are not loaded by
`index.html`; they were left untouched for the coordinator to integrate or drop.

## Honest limits

- Models are detailed procedural low-poly (tapered limbs, shaped wings,
  chained tails/tentacles, armour/weapons/accessories per card), not sculpted
  AAA meshes; identity is carried by silhouette, colours and signature items.
- Gallery models (models3d.js): 43/43, avg 19,825 tris, max Hydra Api 69,668;
  12 heaviest = 411,243 tris / 499 meshes. Battle now loads the parallel team's
  models.js: full board (12 heaviest) measured 397,162 tris / 2,107 draw calls
  and ~1 fps under SwiftShader — draw calls are the perf risk on real phones;
  real-device FPS is unverified (only SwiftShader available here).
- Draft pool is the full faction catalogue; collection is the earned album
  (wins add cards) rather than a draft gate, so the game is playable from run one.
