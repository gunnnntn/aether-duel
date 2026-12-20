// Aether Duel — mythology expansion balance framework (~48 factions x 8-10 cards).
// Plain script like data.js / myth-*.js: attaches window.AD.MYTH_BALANCE in the
// browser, module.exports under Node. Pure functions, no imports, no state:
// the registry owner, sim.mjs and any validator can all consume it.
//
// Companion doc: docs/mythology-balance-plan.md (rationale, baseline numbers,
// worked examples). This module is the executable form of that plan: if the
// doc and this file ever disagree, fix one of them in the same change.
//
// Core rule, frozen from the Greek baseline (BLUEPRINT.md):
//   value  = atk + hp * 0.8 + effectValue
//   budget = cost * 2.1 + 0.6
//   ratio  = value / budget        hard band 0.90-1.10 for every card
// Rarity is NOT raw power: commons are the most ratio-efficient cards in the
// game (Greek mean 1.043), legendaries the least (0.925). Rarity buys effect
// complexity, copy-cap scarcity and arrival drama — never a better ratio.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_BALANCE = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

// ---------------------------------------------------------------- formula
var FORMULA = {
  atkWeight: 1.0, hpWeight: 0.8, costSlope: 2.1, costIntercept: 0.6,
  hardBand: [0.90, 1.10],           // outside = error, card may not ship
  energyValue: 2.1,                 // 1 energy ~= slope of the budget line
};
function cardValue(c) { return c.atk + c.hp * FORMULA.hpWeight + (c.effectValue || 0); }
function cardBudget(c) { return c.cost * FORMULA.costSlope + FORMULA.costIntercept; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }

// ------------------------------------------------------- rarity power curve
// Design bands are tighter than the hard band and are the actual targets.
// `target` is where a new card should land; outside `band` = warning,
// outside FORMULA.hardBand = error. Greek 43 means are the calibration:
// Common 1.043, Rare 0.961, Epic 0.928, Legendary 0.925, Fusion 0.920.
var RARITY_CURVE = {
  Common:    { band: [0.99, 1.08], target: 1.04,  costRange: [1, 3], copyCap: 3,
               maxEffectShare: 0.30, maxKeywords: 1 },
  Rare:      { band: [0.92, 1.02], target: 0.96,  costRange: [3, 4], copyCap: 3,
               maxEffectShare: 0.60, maxKeywords: 2 },
  Epic:      { band: [0.90, 0.95], target: 0.93,  costRange: [4, 6], copyCap: 3,
               maxEffectShare: 0.55, maxKeywords: 2 },
  Legendary: { band: [0.90, 0.95], target: 0.925, costRange: [6, 8], copyCap: 2,
               maxEffectShare: 0.45, maxKeywords: 3 },
};
// Type overrides rarity for spells/artefacts/fusions (their whole value is
// effect, so effectShare is meaningless there).
var TYPE_CURVE = {
  Spell:    { band: [0.90, 1.03], target: 0.97, costRange: [3, 4], copyCap: 3 },
  Artefact: { band: [0.90, 0.97], target: 0.94, costRange: [4, 4], copyCap: 1 },
  Fusion:   { band: [0.90, 0.95], target: 0.92, costRange: [5, 9], copyCap: 0 },
};
function curveFor(card) {
  return TYPE_CURVE[card.type] || RARITY_CURVE[card.rarity] || null;
}
function targetRatio(card) { var k = curveFor(card); return k ? k.target : 0.95; }
// Stats budget left for atk/hp after pricing the effect FIRST. Designing a
// card means: pick cost + rarity -> target value -> price effect from
// EFFECT_PRICES -> spend the remainder on atk/hp. effectValue is an input
// priced from the table, never a plug chosen to make the ratio pass.
function designBudget(cost, rarity, type) {
  var probe = { cost: cost, rarity: rarity, type: type || 'Unit' };
  return cardBudget(probe) * targetRatio(probe);
}

// Faction template: standard 10 cards; 8 is the floor and only works with
// the hybrid draft pool (see DRAFT_RULES) because copy caps cap an 8-card
// pool at 20 deck slots < 24.
var FACTION_TEMPLATE = {
  standard: { cards: 10, Common: 2, Rare: 3, Epic: 3, Legendary: 2,
              Unit: 8, Spell: 1, Artefact: 1 },
  compact:  { cards: 8,  Common: 2, Rare: 2, Epic: 2, Legendary: 2,
              Unit: 6, Spell: 1, Artefact: 1 },
  meanRatioBand: [0.945, 0.970],    // warning outside (Greek: 0.953-0.965)
  meanRatioHard: [0.935, 0.980],    // error outside: faction is off-curve
  meanCostBand: [3.9, 4.7],         // Greek pools: 4.17 / 4.50 / 4.23
  minCheapUnits: 2,                 // cost <= 2 units, or the faction cannot open
  minAnswers: 1,                    // removal / freeze / root / execute / pull
  minCardAdvantage: 1,              // draw / revive / token generation
};
var ANSWER_KEYWORDS = ['freeze', 'root', 'execute', 'pull'];
var ADVANTAGE_KEYWORDS = ['draw', 'revive'];

// ------------------------------------------------------------ effect prices
// Value points for an on-play / expected-passive effect, calibrated against
// Greek anchors (see plan doc §3). Conditional effects are multiplied by
// their trigger probability (0.5-0.8); repeatable passives by expected
// triggers, capped. Spells pay a tempo premium on top: a spell's
// effectValue ~= raw effect price x SPELL_TEMPO (bolt: 3 dmg x 1.15 x 1.9
// = 6.6, shipped 7.0). Artefacts price the whole game: Greek anchor 8.5 at
// cost 4 for a faction-wide passive.
var SPELL_TEMPO = 1.9;
var EFFECT_PRICES = {
  targetedDamage: 1.15,        // per point, to one unit
  laneDamage: 1.55,            // per point, whole lane (Zeus 3 = 4.6 anchor)
  allLaneDamage: 2.3,          // per point, all lanes (Poseidon 2 = 4.6)
  crystalDamage: 1.35,         // per point direct to crystal/life (bypasses board)
  healCrystal: 0.35,           // per point (Nereid heal 2 inside eff 1.4)
  healLife: 0.45,              // per point
  draw: 1.6,                   // per card
  freezeUnit: 2.2,             // Gorgon Muda anchor
  freezeLane: 5.2,             // Medusa anchor; Legendary/Fusion cost >= 7 only
  rootUnit: 1.8,               // Kraken root-2 inside eff 4.6
  shieldFirstHit: 0.5,         // -1 damage on first hit (0.1-0.6 in Greek)
  flying: 1.1,                 // Pegasus/Harpy anchor
  moveOnce: 0.8,               // Hippocampus anchor
  pull: 3.6,                   // Charybdis anchor (lane control is expensive)
  execute: 3.2,                // Thanatos anchor (kill HP <= 2)
  multiAttack: 2.6,            // Scylla anchor (second target)
  laneAuraAtk: 2.0,            // Athena anchor (+1 ATK lane, expected bodies)
  enemyLaneAtkDown: 2.4,       // Siren anchor (-1 ATK enemy lane)
  reviveWeak: 0.6,             // Prajurit Tulang anchor
  reviveCheap: 2.4,            // Charon anchor
  reviveSelf3hp: 5.2,          // Phoenix anchor
  reviveEpic: 4.6,             // Hades anchor; Legendary cost 8 only
  lifesteal: 2.4,              // Strix anchor
  enrage: 1.2,                 // Minotaur Muda anchor (+1 ATK when hurt)
  burn: 1.0,                   // Pemanah Api anchor (damage over time 1)
  spellImmune: 2.4,            // Ksatria Eclipse anchor
  artefactPassive: 8.5,        // Aegis/Trisula/Helm anchor at cost 4
  token01: 1.5,                // 0/1 body (0.8) + blocking/fusion-fodder premium
};
function priceEffect(parts) {
  // parts: [{kind, amount?, probability?}] -> value points.
  var total = 0;
  (parts || []).forEach(function (p) {
    var unit = EFFECT_PRICES[p.kind];
    if (unit == null) throw new Error('unknown effect kind: ' + p.kind);
    total += unit * (p.amount == null ? 1 : p.amount) *
             (p.probability == null ? 1 : p.probability);
  });
  return Math.round(total * 100) / 100;
}

// ------------------------------------------------------------- hero powers
// Hero power: 2 energy, once per turn, no card consumed, repeatable all
// game. Priced in hero value points (HVP) with the same EFFECT_PRICES table
// but NO spell tempo premium — repeatability is the premium. Budget:
// 2.2-3.2 HVP per use, target 2.7. Greek calibration (estimates, plan §4):
// Zeus ~3.9 (grandfathered outlier, strongest), Poseidon ~2.3, Hades ~1.5-1.8.
// A hero above 3.2 must be paid for by a lower faction mean ratio
// (-0.01 per +0.5 HVP) or a weaker fallback; a hero below 2.2 needs the
// opposite compensation or a stronger fallback. Fallbacks (empty board)
// must be worth 60-80% of the main mode so the button is never dead and
// never better than playing into a board.
var HERO_BUDGET = {
  cost: 2, oncePerTurn: true,
  hvpBand: [2.2, 3.2], hvpTarget: 2.7,
  fallbackShare: [0.6, 0.8],
  compensationPerHalfHvp: 0.01,   // faction mean-ratio offset beyond the band
};
function heroValuePoints(hero) {
  // hero: {effects: [...priceEffect parts], fallbackEffects?: [...]}
  return priceEffect(hero.effects || []);
}
function validateHero(factionId, hero) {
  var problems = [];
  if (!hero) return [err(factionId, 'missing hero power')];
  if (hero.cost !== HERO_BUDGET.cost)
    problems.push(err(factionId, 'hero cost must be 2, got ' + hero.cost));
  if (!hero.effects || !hero.effects.length) {
    problems.push(warn(factionId, 'hero power is unpriced: registry must carry ' +
      'structured effects[] for HVP pricing, desc text alone cannot be balanced'));
    return problems;
  }
  var hvp;
  try { hvp = heroValuePoints(hero); }
  catch (e) { return [err(factionId, 'hero pricing: ' + e.message)]; }
  if (hvp < HERO_BUDGET.hvpBand[0] || hvp > HERO_BUDGET.hvpBand[1])
    problems.push(warn(factionId, 'hero ' + hvp.toFixed(2) + ' HVP outside ' +
      HERO_BUDGET.hvpBand.join('-') + ' (compensate via faction mean ratio)'));
  if (hero.fallbackEffects) {
    var fb = priceEffect(hero.fallbackEffects);
    var share = hvp > 0 ? fb / hvp : 0;
    if (share < HERO_BUDGET.fallbackShare[0] || share > HERO_BUDGET.fallbackShare[1])
      problems.push(warn(factionId, 'hero fallback is ' + Math.round(share * 100) +
        '% of main mode, want 60-80%'));
  }
  return problems;
}

// ------------------------------------------------------------------- fusion
// Fusion consumes 2 friendly units in one lane + 1 energy, arrives sick,
// frees one slot. The result tier is gated by the ingredients' COMBINED
// COST — this gate is mandatory at 48 factions. Without it, two 1-cost
// tokens (value 5.6) become a 13.8-value legendary: the exact failure the
// engine already hit with Underworld token fusion (62.7% vs Olympus).
// Nominal ratio stays 0.90-0.95; the discount pays for the two bodies and
// the sick turn. The fusion POOL is shared: 3 lanes x tiers + archetype-
// pair secrets (light/dark, sky/sea...), ~12-18 cards total. A new faction
// adds 2 thematic recipes into the shared pool, never a private fusion card
// per faction (48 private fusions = unbalanceable, undraftable bloat).
var FUSION_TIERS = [
  { minCombinedCost: 4, nominalCost: 5, rarity: 'Epic',      valueRange: [10.0, 10.5] },
  { minCombinedCost: 5, nominalCost: 6, rarity: 'Epic',      valueRange: [11.9, 12.5] },
  { minCombinedCost: 6, nominalCost: 7, rarity: 'Legendary', valueRange: [13.8, 14.5] },
  { minCombinedCost: 8, nominalCost: 9, rarity: 'Legendary', valueRange: [17.6, 18.5] },
];
var FUSION_RULES = {
  energyCost: 1, arrivesSick: true, sameLane: true,
  maxGainOverIngredients: 2.3,  // fusionValue - ingredientValue - energyValue
  maxLossVsIngredients: 4.5,    // below this the recipe is a trap, not a choice
  recipesPerFaction: 2, sharedPoolMax: 18,
};
function fusionTierFor(combinedCost, opts) {
  opts = opts || {};
  if (opts.fusionIngredient || opts.legendaryPair)
    return FUSION_TIERS[FUSION_TIERS.length - 1];
  var tier = null;
  FUSION_TIERS.forEach(function (t) {
    if (combinedCost >= t.minCombinedCost) tier = t;
  });
  return tier; // null = combined cost too cheap to fuse at all
}
function fusionEconomics(fusionCard, ingredientCards) {
  var ingValue = ingredientCards.reduce(function (x, c) { return x + cardValue(c); }, 0);
  var ingCost = ingredientCards.reduce(function (x, c) { return x + c.cost; }, 0);
  var delta = cardValue(fusionCard) - ingValue - FORMULA.energyValue;
  return {
    ingredientCost: ingCost, ingredientValue: round2(ingValue),
    fusionValue: round2(cardValue(fusionCard)), delta: round2(delta),
    tier: fusionTierFor(ingCost, {}),
    verdict: delta > FUSION_RULES.maxGainOverIngredients ? 'too-strong'
           : delta < -FUSION_RULES.maxLossVsIngredients ? 'trap-recipe' : 'ok',
  };
}

// -------------------------------------------------------------------- draft
// A 24-card deck under copy caps (artefact 1 / legendary 2 / else 3) needs
// pool capacity >= 24: Greek 12-13 card pools hold 32-34, a 10-card pool
// holds 26 (forced near-max copies, draft is theatre), an 8-card pool
// holds 20 (deck is literally unbuildable). Therefore 8-10 card factions
// draft HYBRID: primary faction + ONE allied faction + shared neutral pool.
// Identity comes from the primary majority, not from a locked pool.
var DRAFT_RULES = {
  deckSize: 24, handSize: 5,
  copyCaps: { Artefact: 1, Legendary: 2, default: 3 },
  composition: {
    primaryMin: 14, allyMax: 8, allyFactionsMax: 1, neutralMax: 6,
    artefactMax: 1, legendaryCopiesMax: 4, spellMax: 4,
    cheapMax3Min: 8,        // copies at cost <= 3, or the deck cannot open
    expensiveMin7Max: 4,    // copies at cost >= 7
    avgCostBand: [3.6, 4.8],
  },
  // Offer generation: 1-of-3, source-weighted, rarity weights inherited from
  // meta.js draft (~buildDeck quality 0.65). Slot guarantees keep a draft
  // from offering three unplayable curves in a row.
  offerWeights: { primary: 1.0, ally: 0.45, neutral: 0.35 },
  rarityWeights: { Common: 6.75, Rare: 7, Epic: 5.6, Legendary: 3.275 },
  guarantees: {
    cheapOfferEvery: 3,     // every 3rd offer set includes a cost <= 3 card
    legendaryPityPick: 18,  // no legendary offered by pick 18 -> force one in
    artefactPityPick: 16,   // same for the faction artefact/spell pair
  },
  neutralPool: { minCards: 12, maxCards: 16, rarities: ['Common', 'Rare'],
                 role: 'curve filler + answers, ratio <= 1.02, no legendary' },
};
function copyCap(card) {
  if (card.type === 'Artefact') return DRAFT_RULES.copyCaps.Artefact;
  if (card.rarity === 'Legendary') return DRAFT_RULES.copyCaps.Legendary;
  return DRAFT_RULES.copyCaps.default;
}
function deckCapacity(pool) {
  return pool.reduce(function (x, c) { return x + copyCap(c); }, 0);
}
function validateDeckComposition(deck, primaryFaction) {
  // deck: array of card objects (with copies), primaryFaction: faction id.
  var problems = [], comp = DRAFT_RULES.composition;
  if (deck.length !== DRAFT_RULES.deckSize)
    problems.push(err('deck', 'size ' + deck.length + ' != 24'));
  var counts = {}, byFaction = {}, legendary = 0, spells = 0, artefacts = 0,
      cheap = 0, expensive = 0, costSum = 0;
  deck.forEach(function (c) {
    counts[c.id || c.slug] = (counts[c.id || c.slug] || 0) + 1;
    byFaction[c.faction] = (byFaction[c.faction] || 0) + 1;
    if (c.rarity === 'Legendary') legendary++;
    if (c.type === 'Spell') spells++;
    if (c.type === 'Artefact') artefacts++;
    if (c.cost <= 3) cheap++;
    if (c.cost >= 7) expensive++;
    costSum += c.cost;
  });
  Object.keys(counts).forEach(function (id) {
    var card = deck.find(function (c) { return (c.id || c.slug) === id; });
    if (counts[id] > copyCap(card))
      problems.push(err('deck', id + ' x' + counts[id] + ' over copy cap ' + copyCap(card)));
  });
  var primary = byFaction[primaryFaction] || 0;
  var neutral = byFaction.Neutral || 0;
  var allies = Object.keys(byFaction).filter(function (f) {
    return f !== primaryFaction && f !== 'Neutral' && f !== 'Fusion';
  });
  var allyCount = allies.reduce(function (x, f) { return x + byFaction[f]; }, 0);
  if (primary < comp.primaryMin)
    problems.push(err('deck', 'primary ' + primary + ' < ' + comp.primaryMin));
  if (allies.length > comp.allyFactionsMax)
    problems.push(err('deck', allies.length + ' ally factions, max 1'));
  if (allyCount > comp.allyMax)
    problems.push(err('deck', 'ally ' + allyCount + ' > ' + comp.allyMax));
  if (neutral > comp.neutralMax)
    problems.push(err('deck', 'neutral ' + neutral + ' > ' + comp.neutralMax));
  if (byFaction.Fusion)
    problems.push(err('deck', 'fusion cards are summoned, never drafted'));
  if (artefacts > comp.artefactMax) problems.push(err('deck', 'artefacts ' + artefacts + ' > 1'));
  if (legendary > comp.legendaryCopiesMax)
    problems.push(err('deck', 'legendary copies ' + legendary + ' > ' + comp.legendaryCopiesMax));
  if (spells > comp.spellMax) problems.push(err('deck', 'spells ' + spells + ' > ' + comp.spellMax));
  if (cheap < comp.cheapMax3Min)
    problems.push(warn('deck', 'only ' + cheap + ' cards at cost <= 3, want >= ' + comp.cheapMax3Min));
  if (expensive > comp.expensiveMin7Max)
    problems.push(warn('deck', expensive + ' cards at cost >= 7, want <= ' + comp.expensiveMin7Max));
  var avg = deck.length ? costSum / deck.length : 0;
  if (avg < comp.avgCostBand[0] || avg > comp.avgCostBand[1])
    problems.push(warn('deck', 'avg cost ' + avg.toFixed(2) + ' outside ' + comp.avgCostBand.join('-')));
  return problems;
}

// ------------------------------------------------------- anti-power-creep
// Hard caps, all calibrated to Greek maxima. A card breaking one is not
// "exciting", it is next set's baseline problem.
var STAT_CAPS = {
  atkOverCostMax: 1,        // Greek max atk-cost = 1
  hpOverCostMax: 3,         // Greek max hp-cost = 3 (Kepiting Karang 1/5 @2)
  crystalDamageFromHandMax: 3,
  laneDamageMax: 3,
  drawMax: 2,
  freezeLaneMinCost: 7,     // and Legendary/Fusion only
  reviveEpicMinCost: 8,     // and Legendary only
  batchMeanDriftMax: 0.01,  // new batch mean ratio vs Greek non-fusion 0.961
  rarityMeanDriftMax: 0.015,
};
var GREEK_BASELINE = {
  cards: 43, meanRatio: 0.955, nonFusionMeanRatio: 0.961, medianRatio: 0.931,
  minRatio: 0.901, maxRatio: 1.063,
  factionMeans: { Olympus: 0.953, Sea: 0.964, Underworld: 0.965, Fusion: 0.920 },
  rarityMeans: { Common: 1.043, Rare: 0.961, Epic: 0.928, Legendary: 0.925 },
};

// ------------------------------------------------------------- winrate gates
// Field winrate = vs the whole faction field at equal deck quality, seeded
// independent personalities, alternating first player. 45-55% is the hard
// gate; 47.5-52.5% is the design target. A single pairing may counter
// harder (40-60% tolerated) only if both factions' field rates are green —
// rock-paper-scissors is identity, a 65% pairing is a bug.
var WINRATE_TARGETS = {
  fieldTarget: [0.475, 0.525], fieldHard: [0.45, 0.55],
  pairwiseFlag: [0.40, 0.60], mirrorFirstPlayer: [0.48, 0.52],
  avgRounds: [10, 16], fusionsPerGame: [1.5, 3.5],
};
function wilsonInterval(wins, n, z) {
  z = z || 1.96;
  if (!n) return [0, 1];
  var p = wins / n, d = 1 + z * z / n;
  var centre = (p + z * z / (2 * n)) / d;
  var half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [Math.max(0, centre - half), Math.min(1, centre + half)];
}
function winrateVerdict(wins, n) {
  var p = n ? wins / n : 0, ci = wilsonInterval(wins, n);
  var t = WINRATE_TARGETS;
  var verdict = 'green';
  if (p < t.fieldHard[0] || p > t.fieldHard[1]) verdict = 'red';
  else if (p < t.fieldTarget[0] || p > t.fieldTarget[1]) verdict = 'amber';
  // Red only counts as proven when the CI excludes the hard band entirely;
  // otherwise it is "keep sampling", not "retune now".
  var proven = ci[1] < t.fieldHard[0] || ci[0] > t.fieldHard[1];
  return { rate: round4(p), ci95: [round4(ci[0]), round4(ci[1])], n: n,
           verdict: verdict, provenOutOfBand: proven };
}
function pairwiseVerdict(wins, n) {
  var p = n ? wins / n : 0, f = WINRATE_TARGETS.pairwiseFlag;
  return { rate: round4(p), ci95: wilsonInterval(wins, n).map(round4), n: n,
           flag: p < f[0] || p > f[1] };
}

// ---------------------------------------------------------------- sim plan
// 48 factions = 1,128 pairings. Full matrix at 1,000 games/pairing is
// 1.13M games: a release gate, not an iteration loop. The staged plan:
//   stage 0 static validation (this module) — seconds, every change
//   stage 1 smoke: mirror 200 + vs 3 Greek anchors 200 each — crashes,
//           illegal moves, first-player, gross outliers
//   stage 2 field rating: pooled >= 3,000 games/faction vs sampled field
//           (Swiss/Elo pairing), 72k games total at 48 factions
//   stage 3 targeted pairwise 1,000-2,000 for flagged counters only
//   stage 4 full matrix 400/pairing nightly or pre-release
// sim.mjs must read factions/heroes/fusions from the registry only — no
// hardcoded faction list, no hero if/else by faction name (plan doc §7).
var SIM_STAGES = [
  { stage: 0, name: 'static', gamesPerFaction: 0,
    gate: 'validateRegistry: zero errors' },
  { stage: 1, name: 'smoke', mirrorGames: 200, anchorGames: 200, anchors: 3,
    gate: '0 crashes, 0 illegal, mirror first-player 48-52%' },
  { stage: 2, name: 'field', gamesPerFaction: 3000,
    gate: 'field winrate 45-55% (target 47.5-52.5), CI reported' },
  { stage: 3, name: 'pairwise-targeted', gamesPerPairing: 1500,
    gate: 'no pairing outside 40-60% without a documented counter reason' },
  { stage: 4, name: 'full-matrix', gamesPerPairing: 400,
    gate: 'release only; Greek anchor triangle must stay inside 45-55%' },
];
function simBudget(factionCount) {
  var pairings = factionCount * (factionCount - 1) / 2;
  return {
    factions: factionCount, pairings: pairings,
    smokeGames: factionCount * (200 + 3 * 200),
    fieldGames: factionCount * 3000 / 2,
    fullMatrix400: pairings * 400,
    fullMatrix1000: pairings * 1000,
  };
}

// --------------------------------------------------------------- validation
function err(where, msg) { return { severity: 'error', where: where, msg: msg }; }
function warn(where, msg) { return { severity: 'warning', where: where, msg: msg }; }
function round2(x) { return Math.round(x * 100) / 100; }
function round4(x) { return Math.round(x * 10000) / 10000; }
function mean(xs) { return xs.length ? xs.reduce(function (a, b) { return a + b; }, 0) / xs.length : 0; }

function validateCard(card) {
  var problems = [], id = card.id || card.slug || '?';
  var ratio = balanceRatio(card), curve = curveFor(card);
  if (ratio < FORMULA.hardBand[0] || ratio > FORMULA.hardBand[1])
    problems.push(err(id, 'ratio ' + ratio.toFixed(3) + ' outside hard band 0.90-1.10'));
  else if (curve && (ratio < curve.band[0] || ratio > curve.band[1]))
    problems.push(warn(id, 'ratio ' + ratio.toFixed(3) + ' outside ' + card.rarity +
      '/' + card.type + ' design band ' + curve.band.join('-')));
  if (curve && curve.costRange &&
      (card.cost < curve.costRange[0] || card.cost > curve.costRange[1]))
    problems.push(warn(id, 'cost ' + card.cost + ' outside ' + card.rarity +
      ' range ' + curve.costRange.join('-')));
  if (card.type === 'Unit') {
    if (card.atk - card.cost > STAT_CAPS.atkOverCostMax)
      problems.push(err(id, 'atk-cost ' + (card.atk - card.cost) + ' over cap 1'));
    if (card.hp - card.cost > STAT_CAPS.hpOverCostMax)
      problems.push(err(id, 'hp-cost ' + (card.hp - card.cost) + ' over cap 3'));
    var share = cardValue(card) > 0 ? (card.effectValue || 0) / cardValue(card) : 0;
    var rc = RARITY_CURVE[card.rarity];
    if (rc && share > rc.maxEffectShare)
      problems.push(warn(id, 'effect share ' + Math.round(share * 100) +
        '% over ' + card.rarity + ' cap ' + Math.round(rc.maxEffectShare * 100) + '%'));
    if (rc && (card.keywords || []).length > rc.maxKeywords)
      problems.push(warn(id, (card.keywords || []).length + ' keywords over ' +
        card.rarity + ' cap ' + rc.maxKeywords));
  }
  return problems;
}

function validateFactionSet(factionId, cards, hero, opts) {
  opts = opts || {};
  var problems = [];
  var own = cards.filter(function (c) { return c.faction === factionId; });
  if (own.length < 8 || (own.length > 10 && !opts.legacyPool))
    problems.push(err(factionId, own.length + ' cards, template is 8-10 ' +
      '(pass legacyPool for the grandfathered Greek 12-13 card pools)'));
  ['Spell', 'Artefact'].forEach(function (t) {
    var n = own.filter(function (c) { return c.type === t; }).length;
    if (n !== 1) problems.push(warn(factionId, n + ' ' + t + ' cards, template is exactly 1'));
  });
  var legendaries = own.filter(function (c) { return c.rarity === 'Legendary'; }).length;
  if (legendaries !== 2)
    problems.push(warn(factionId, legendaries + ' legendaries, template is 2'));
  var m = mean(own.map(balanceRatio));
  if (m < FACTION_TEMPLATE.meanRatioHard[0] || m > FACTION_TEMPLATE.meanRatioHard[1])
    problems.push(err(factionId, 'mean ratio ' + m.toFixed(3) + ' outside hard ' +
      FACTION_TEMPLATE.meanRatioHard.join('-') + ' — faction is off-curve'));
  else if (m < FACTION_TEMPLATE.meanRatioBand[0] || m > FACTION_TEMPLATE.meanRatioBand[1])
    problems.push(warn(factionId, 'mean ratio ' + m.toFixed(3) + ' outside design ' +
      FACTION_TEMPLATE.meanRatioBand.join('-')));
  var mc = mean(own.map(function (c) { return c.cost; }));
  if (mc < FACTION_TEMPLATE.meanCostBand[0] || mc > FACTION_TEMPLATE.meanCostBand[1])
    problems.push(warn(factionId, 'mean cost ' + mc.toFixed(2) + ' outside ' +
      FACTION_TEMPLATE.meanCostBand.join('-')));
  var cheap = own.filter(function (c) { return c.type === 'Unit' && c.cost <= 2; }).length;
  if (cheap < FACTION_TEMPLATE.minCheapUnits)
    problems.push(warn(factionId, 'only ' + cheap + ' units at cost <= 2, cannot open reliably'));
  var kw = {};
  own.forEach(function (c) { (c.keywords || []).forEach(function (k) { kw[k] = true; }); });
  if (!ANSWER_KEYWORDS.some(function (k) { return kw[k]; }))
    problems.push(warn(factionId, 'no answer keyword (freeze/root/execute/pull)'));
  if (!ADVANTAGE_KEYWORDS.some(function (k) { return kw[k]; }))
    problems.push(warn(factionId, 'no card-advantage keyword (draw/revive)'));
  var cap = deckCapacity(own);
  if (cap < DRAFT_RULES.deckSize)
    problems.push(warn(factionId, 'pure-pool deck capacity ' + cap + ' < 24: ' +
      'hybrid draft (ally + neutral) is mandatory for this faction'));
  if (hero) problems = problems.concat(validateHero(factionId, hero));
  return problems;
}

// Strictly-better check: same cost + type, atk/hp/effect all >=, keywords a
// superset, at least one strict. Cross-faction dominance is a review flag,
// not an automatic error — identity can justify it, silence cannot.
function findDominated(cards) {
  var out = [];
  cards.forEach(function (a) {
    cards.forEach(function (b) {
      if (a === b || a.cost !== b.cost || a.type !== b.type) return;
      var kwA = a.keywords || [], kwB = b.keywords || [];
      var superset = kwB.every(function (k) { return kwA.indexOf(k) >= 0; });
      if (superset && a.atk >= b.atk && a.hp >= b.hp &&
          (a.effectValue || 0) >= (b.effectValue || 0) &&
          (a.atk > b.atk || a.hp > b.hp || (a.effectValue || 0) > (b.effectValue || 0)))
        out.push({ dominated: b.id || b.slug, by: a.id || a.slug, cost: a.cost });
    });
  });
  return out;
}

// Registry shape (the contract sim.mjs + engine integration should read):
//   { cards: [card...],
//     factions: { FactionId: { hero: {cost, effects, fallbackEffects}, ally: [ids] } },
//     fusions: [{id, recipe: [id, id], minCombinedCost, energyCost}] }
// Fusion/Neutral are pools, not factions: no hero, never drafted directly.
function validateRegistry(registry, opts) {
  opts = opts || {};
  var legacy = opts.legacyFactions || [];
  var external = {};
  (opts.externalIds || []).forEach(function (id) { external[id] = true; });
  var problems = [], cards = registry.cards || [];
  var byId = {}, seen = {};
  cards.forEach(function (c) {
    var id = c.id || c.slug;
    if (seen[id]) problems.push(err(id, 'duplicate card id'));
    seen[id] = true; byId[id] = c;
    problems = problems.concat(validateCard(c));
  });
  var factionIds = Object.keys(registry.factions || {});
  factionIds.forEach(function (fid) {
    problems = problems.concat(validateFactionSet(fid, cards,
      (registry.factions[fid] || {}).hero,
      { legacyPool: legacy.indexOf(fid) >= 0 }));
  });
  var fusionCards = cards.filter(function (c) { return c.type === 'Fusion'; });
  if (fusionCards.length > FUSION_RULES.sharedPoolMax)
    problems.push(err('fusion-pool', fusionCards.length + ' fusion cards over shared-pool max ' +
      FUSION_RULES.sharedPoolMax));
  (registry.fusions || []).forEach(function (f) {
    var card = byId[f.id];
    if (!card) {
      if (!external[f.id]) problems.push(err(f.id, 'fusion recipe has no card'));
      return;
    }
    var ings = (f.recipe || []).map(function (id) { return byId[id]; });
    if (ings.some(function (c, i) { return !c && !external[f.recipe[i]]; })) {
      problems.push(err(f.id, 'fusion recipe ingredient missing')); return;
    }
    var tier = fusionTierFor(f.minCombinedCost || 0, {});
    if (!tier) problems.push(err(f.id, 'minCombinedCost below 4: cheap-token fusion exploit'));
    else if (card.cost !== tier.nominalCost)
      problems.push(warn(f.id, 'nominal cost ' + card.cost + ' != tier cost ' +
        tier.nominalCost + ' for minCombinedCost ' + f.minCombinedCost));
    var eco = fusionEconomics(card, ings);
    if (eco.verdict !== 'ok')
      problems.push(warn(f.id, 'recipe economics ' + eco.verdict + ' (delta ' +
        eco.delta + '); judge practical fusions at minCombinedCost, ' +
        'but a thematic recipe should not be a trap'));
  });
  findDominated(cards).forEach(function (d) {
    problems.push(warn(d.dominated, 'strictly dominated by ' + d.by +
      ' at cost ' + d.cost + ' — justify by faction identity or retune'));
  });
  // Batch drift: the whole registry must not creep away from Greek.
  var nonFusion = cards.filter(function (c) { return c.type !== 'Fusion'; });
  if (nonFusion.length) {
    var drift = mean(nonFusion.map(balanceRatio)) - GREEK_BASELINE.nonFusionMeanRatio;
    if (Math.abs(drift) > STAT_CAPS.batchMeanDriftMax)
      problems.push(warn('registry', 'non-fusion mean ratio drift ' +
        (drift >= 0 ? '+' : '') + drift.toFixed(3) + ' vs Greek baseline ' +
        GREEK_BASELINE.nonFusionMeanRatio + ' (max ±' + STAT_CAPS.batchMeanDriftMax + ')'));
  }
  return problems;
}

function summarize(cards) {
  function group(key) {
    var g = {};
    cards.forEach(function (c) { (g[c[key]] = g[c[key]] || []).push(c); });
    var out = {};
    Object.keys(g).forEach(function (k) {
      var rs = g[k].map(balanceRatio);
      out[k] = { n: g[k].length, meanRatio: round4(mean(rs)),
                 minRatio: round4(Math.min.apply(null, rs)),
                 maxRatio: round4(Math.max.apply(null, rs)),
                 meanCost: round2(mean(g[k].map(function (c) { return c.cost; }))) };
    });
    return out;
  }
  var rs = cards.map(balanceRatio).sort(function (a, b) { return a - b; });
  return {
    n: cards.length, meanRatio: round4(mean(rs)),
    medianRatio: rs.length ? round4(rs[Math.floor(rs.length / 2)]) : 0,
    minRatio: rs.length ? round4(rs[0]) : 0,
    maxRatio: rs.length ? round4(rs[rs.length - 1]) : 0,
    outOfHardBand: cards.filter(function (c) {
      var r = balanceRatio(c);
      return r < FORMULA.hardBand[0] || r > FORMULA.hardBand[1];
    }).map(function (c) { return c.id || c.slug; }),
    byFaction: group('faction'), byRarity: group('rarity'), byType: group('type'),
  };
}

return {
  FORMULA: FORMULA, RARITY_CURVE: RARITY_CURVE, TYPE_CURVE: TYPE_CURVE,
  FACTION_TEMPLATE: FACTION_TEMPLATE, EFFECT_PRICES: EFFECT_PRICES,
  SPELL_TEMPO: SPELL_TEMPO, HERO_BUDGET: HERO_BUDGET,
  FUSION_TIERS: FUSION_TIERS, FUSION_RULES: FUSION_RULES,
  DRAFT_RULES: DRAFT_RULES, STAT_CAPS: STAT_CAPS,
  GREEK_BASELINE: GREEK_BASELINE, WINRATE_TARGETS: WINRATE_TARGETS,
  SIM_STAGES: SIM_STAGES,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  curveFor: curveFor, targetRatio: targetRatio, designBudget: designBudget,
  priceEffect: priceEffect, heroValuePoints: heroValuePoints,
  validateHero: validateHero, fusionTierFor: fusionTierFor,
  fusionEconomics: fusionEconomics, copyCap: copyCap,
  deckCapacity: deckCapacity, validateDeckComposition: validateDeckComposition,
  wilsonInterval: wilsonInterval, winrateVerdict: winrateVerdict,
  pairwiseVerdict: pairwiseVerdict, simBudget: simBudget,
  validateCard: validateCard, validateFactionSet: validateFactionSet,
  findDominated: findDominated, validateRegistry: validateRegistry,
  summarize: summarize,
};
});
