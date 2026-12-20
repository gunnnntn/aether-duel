// Headless AI-vs-AI balance sim. Usage: node sim.mjs [gamesPerPairing] [--quick]
// Uses the exact engine/AI the browser game uses. Catalogue stats are never changed here.
// Personalities are drawn independently per side (seeded) so personality-matchup
// advantage cannot masquerade as faction imbalance. Every AI action is audited
// against engine.legalMoves; crashes and illegal actions are counted, not hidden.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const E = require('./src/engine.js');
const AI = require('./src/ai.js');
const META = require('./src/meta.js');

const per = parseInt(process.argv[2] || '1000', 10);
const quick = process.argv.includes('--quick');
const factions = ['Olympus', 'Sea', 'Underworld'];
const personalities = AI.PERSONALITIES; // aggressive/defensive/fusion-focused/trickster
let seed = parseInt(process.env.SEED || '987654321', 10);
const stats = { crashes: 0, illegal: 0, actions: 0, fusions: 0, arrivals: 0, timeouts: 0 };
function pickPers(rngState) {
  const t = { rngState };
  const p = personalities[Math.floor(E.rng(t) * personalities.length)];
  return [p, t.rngState];
}
function playGame(f0, f1, prof0, prof1) {
  const tmp = { rngState: (seed += 7919) >>> 0, events: [] };
  const q0 = AI.normProfile(prof0).deckQuality, q1 = AI.normProfile(prof1).deckQuality;
  const decks = [E.buildDeck(tmp, f0, q0), E.buildDeck(tmp, f1, q1)];
  const st = E.createGame({ factions: [f0, f1], decks, seed: seed * 31 + 7 });
  let turns = 0;
  try {
    while (st.winner === null && turns++ < 160) {
      AI.takeTurn(st, st.turn, st.turn === 0 ? prof0 : prof1, {
        onAction: (a, legal) => { stats.actions++; if (!legal) stats.illegal++; },
      });
      for (const e of st.events) {
        if (e.type === 'fusionStart') stats.fusions++;
        if (e.type === 'arrival') stats.arrivals++;
      }
      st.events.length = 0;
    }
  } catch (err) { stats.crashes++; console.error('CRASH', f0, f1, err.message); }
  return { winner: st.winner, rounds: st.round, reason: st.winReason, turns };
}
// Minutes estimate: human turn ~25s incl. animations (play cards + combat replay).
// rounds = full round (both turns); turns = player-turns. minutes = turns*25/60.
const SEC_PER_TURN = 25;
const pairs = [['Olympus', 'Sea'], ['Olympus', 'Underworld'], ['Sea', 'Underworld']];
let total = 0, firstWins = 0, roundsSum = 0, turnsSum = 0; const reasons = {};
console.log(`Aether Duel sim: ${per} games/pairing (${per * 3} total), alternating first player, quality 0.65, personalities independent`);
for (const [a, b] of pairs) {
  let wa = 0, wb = 0, draws = 0, rsum = 0;
  let pSeed = (seed ^ 0x9e3779b9) >>> 0;
  for (let i = 0; i < per; i++) {
    const swap = i % 2 === 1;
    let p0, p1; [p0, pSeed] = pickPers(pSeed); [p1, pSeed] = pickPers(pSeed);
    const r = playGame(swap ? b : a, swap ? a : b,
      { personality: p0, quality: 0.65 }, { personality: p1, quality: 0.65 });
    total++; rsum += r.rounds; roundsSum += r.rounds; turnsSum += r.turns;
    reasons[r.reason] = (reasons[r.reason] || 0) + 1;
    if (r.winner === null) draws++;
    else {
      if (r.winner === 0) firstWins++;
      const winnerFaction = swap ? (r.winner === 0 ? b : a) : (r.winner === 0 ? a : b);
      if (winnerFaction === a) wa++; else wb++;
    }
  }
  const pa = (100 * wa / per).toFixed(1), pb = (100 * wb / per).toFixed(1);
  const flag = (wa / per < 0.45 || wa / per > 0.55) ? '  <-- OUTSIDE 45-55%' : '';
  console.log(`${a} vs ${b}: ${pa}% / ${pb}%  (draws ${draws}, avg rounds ${(rsum / per).toFixed(1)})${flag}`);
}
const avgTurns = turnsSum / total;
console.log(`TOTAL ${total} games | first-player win ${(100 * firstWins / total).toFixed(1)}% | avg rounds ${(roundsSum / total).toFixed(1)} | est ${(avgTurns * SEC_PER_TURN / 60).toFixed(1)} min/game @${SEC_PER_TURN}s/turn | endings ${JSON.stringify(reasons)}`);
console.log(`fusions/game ${(stats.fusions / total).toFixed(2)} | arrivals/game ${(stats.arrivals / total).toFixed(2)} | illegal actions ${stats.illegal}/${stats.actions} | crashes ${stats.crashes}`);

if (!quick) {
  // Difficulty tiers: same faction mirror, tier vs tier (deck quality + mistakes).
  console.log('\nDifficulty tiers (mirror Olympus, 300 games each, alternating first):');
  for (const [lo, hi] of [['easy', 'normal'], ['normal', 'hard'], ['hard', 'boss'], ['easy', 'boss']]) {
    let hiWins = 0; const n = 300;
    for (let i = 0; i < n; i++) {
      const swap = i % 2 === 1;
      const r = playGame('Olympus', 'Olympus',
        { personality: 'aggressive', difficulty: swap ? hi : lo },
        { personality: 'aggressive', difficulty: swap ? lo : hi });
      if ((r.winner === 0) === swap) hiWins++;
    }
    console.log(`${hi} beats ${lo}: ${(100 * hiWins / n).toFixed(1)}%`);
  }
  // Meta smoke: draft a full deck, ladder + collection + tutorial + autosave round-trip.
  console.log('\nMeta smoke:');
  const save = META.newSave();
  let draft = META.startDraft('Sea', 424242);
  while (!draft.done) draft = META.draftPick(draft, 0);
  console.log(`draft Sea -> ${draft.deck.length} cards, done=${draft.done}`);
  let rewards = [];
  for (let i = 0; i < 12; i++) rewards.push(META.recordResult(save, { won: true, opponentId: 'bram', faction: 'Olympus' }).reward);
  console.log(`12 wins rewards: ${rewards.map(r => r ? r.slug + '(' + r.rarity + ')' : '-').join(', ')}`);
  console.log(`collection ${Object.keys(save.collection).length} cards, ladder unlocked: ${META.ladderState(save).filter(o => o.unlocked).map(o => o.id).join(',')}`);
  const store = META.memoryStorage();
  META.autosave(store, save);
  const loaded = META.loadSave(store);
  console.log(`autosave round-trip: wins=${loaded.stats.wins} tutorialSteps=${META.TUTORIAL.length} (~${META.TUTORIAL.reduce((a, s) => a + s.seconds, 0)}s)`);
}
