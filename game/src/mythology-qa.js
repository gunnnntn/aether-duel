// Aether Duel — mythology expansion QA (automatable gates).
// Plain script like data.js/myth-*.js: attaches window.AD.MythQA in the
// browser, module.exports under Node. No dependencies, imports nothing:
// the coordinator passes registries/evidence in, so this file can audit
// any mythology module (present or future) without coupling to it.
//
// Companion checklist: docs/mythology-qa-checklist.md (manual/visual/
// respectful-treatment verdicts automation cannot prove).
//
// CLI (Node, from game/):  node src/mythology-qa.js [--self-test]
//   Audits every src/myth-*.js registry against the base catalogue in
//   src/data.js: counts, duplicate slugs (incl. vs base), rarity/type/
//   keyword vocab, balance-ratio band, research sheets, model specs,
//   art files on disk, and 3D model metrics (builds every model with
//   vendor/three.min.js when available). Exit 1 if any ERROR.
//   WARNING = needs a human verdict or a documented waiver, not a pass.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MythQA = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

// ---- controlled vocabularies (mirror cards.js; coordinator may override) --
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield', 'poison', 'double', 'revive', 'buff', 'flying',
  'freeze', 'lifesteal', 'execute', 'heal', 'draw', 'root', 'pull', 'move',
  'multi-attack', 'spell-immune', 'hunt', 'enrage', 'crystal-damage'];
var SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// Balance formula (BLUEPRINT, locked): value = atk + hp*0.8 + effectValue,
// budget = cost*2.1 + 0.6, ratio must sit in 0.90-1.10 for every card.
var RATIO_BAND = [0.90, 1.10];
// Research-sheet fields every figure needs before art/model sign-off
// (Gun research rule). Aliases accepted so modules may name them naturally.
var RESEARCH_FIELDS = ['form', 'head', 'body', 'limbs', 'clothing', 'weapons',
  'symbols', 'colours', 'variants', 'limits', 'mustNotChange'];
var RESEARCH_ALIASES = { canonicalForm: 'form', canonical: 'form',
  colors: 'colours', colour: 'colours', color: 'colours',
  respectfulLimits: 'limits', respect: 'limits',
  neverChange: 'mustNotChange', must_not_change: 'mustNotChange' };
var REQUIRED_CARD_FIELDS = ['name', 'epithet', 'faction', 'rarity', 'type',
  'cost', 'atk', 'hp', 'effect', 'effectValue', 'fx', 'keywords', 'model',
  'flavour', 'art', 'cardArt', 'artFocus', 'legendaryArrival'];

// Phase acceptance: evidence keys a phase must present to exit.
// Values are booleans supplied by the coordinator from the checklist.
var PHASES = {
  research: ['researchSheetsComplete', 'sourcesCited', 'variantChosen',
    'respectfulLimitsWritten', 'inventedContentLabelled'],
  stylePreview: ['stylePreviewApprovedByGun', 'paletteAndFrameLocked'],
  art: ['artFullSizeInspected', 'artHandSizeInspected', 'antiSlopPass',
    'artFocusVerified', 'noBakedText'],
  model: ['closeUpQaPass', 'artModelCanonicalMatch', 'idleAlive',
    'attackHitDeathPass', 'noFloatingOrClipping'],
  integration: ['registryValidationPass', 'fxImplementedInEngine',
    'heroPowerAndVoiceWired', 'autosaveRoundTrip'],
  balance: ['ratioBandPass', 'simPairingsInBand', 'durationInTarget',
    'zeroIllegalOrCrashes'],
  uiPerformance: ['uiOverlapPass', 'narrowScreenPass', 'weakDevicePass',
    'fpsStable', 'loadingFast'],
  playtest: ['fullPlaytestDone', 'screenshotsCaptured', 'defectsTriaged'],
  release: ['allBlockersClosed', 'waiversDocumented', 'gunApproval']
};

function issue(level, code, id, message) {
  return { level: level, code: code, id: id || null, message: message };
}
function result(errors, warnings, stats) {
  return { ok: errors.length === 0, errors: errors, warnings: warnings,
    stats: stats || {} };
}
function isNum(v) { return typeof v === 'number' && isFinite(v); }
function slugOf(c) { return c && (c.slug || c.id); }
function countBy(cards, key) {
  var out = {};
  (cards || []).forEach(function (c) {
    var k = c && c[key]; if (k != null) out[k] = (out[k] || 0) + 1;
  });
  return out;
}
function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }

function findDuplicates(cards, existingIds) {
  var seen = {}, dups = [], collisions = [];
  var existing = {};
  (existingIds || []).forEach(function (id) { existing[id] = 1; });
  (cards || []).forEach(function (c) {
    var s = slugOf(c); if (!s) return;
    if (seen[s]) dups.push(s); seen[s] = 1;
    if (existing[s]) collisions.push(s);
  });
  return { duplicates: dups, collisions: collisions };
}

// ---- research sheets -------------------------------------------------------
// research: { slug: {form, head, body, limbs, clothing, weapons, symbols,
//   colours, variants, limits, mustNotChange, sources?} }
function normaliseSheet(sheet) {
  var out = {};
  if (!sheet || typeof sheet !== 'object') return out;
  Object.keys(sheet).forEach(function (k) {
    out[RESEARCH_ALIASES[k] || k] = sheet[k];
  });
  return out;
}
function validateResearchSheets(cards, research, options) {
  options = options || {};
  var errors = [], warnings = [], fields = options.fields || RESEARCH_FIELDS;
  if (!research) {
    (options.requireResearch ? errors : warnings).push(issue(
      options.requireResearch ? 'error' : 'warning', 'research-absent', null,
      'no research sheets supplied; verify a cited sheet exists per figure ' +
      'in docs before art/model sign-off'));
    return result(errors, warnings, { sheets: 0 });
  }
  var covered = 0;
  (cards || []).forEach(function (c) {
    var s = slugOf(c), sheet = normaliseSheet(research[s]);
    if (!Object.keys(sheet).length) {
      errors.push(issue('error', 'research-missing', s,
        s + ': no research sheet'));
      return;
    }
    covered++;
    fields.forEach(function (f) {
      var v = sheet[f];
      if (typeof v !== 'string' || !v.trim())
        errors.push(issue('error', 'research-field', s,
          s + ': research field "' + f + '" missing/empty'));
    });
    var total = fields.reduce(function (n, f) {
      return n + (typeof sheet[f] === 'string' ? sheet[f].length : 0);
    }, 0);
    if (total < 200)
      warnings.push(issue('warning', 'research-thin', s,
        s + ': research sheet is thin (' + total + ' chars); canonical ' +
        'form/limits probably under-specified'));
    if (!sheet.sources && !sheet.citations)
      warnings.push(issue('warning', 'research-sources', s,
        s + ': no sources/citations on sheet (cite in docs if kept there)'));
  });
  Object.keys(research).forEach(function (s) {
    if (!(cards || []).some(function (c) { return slugOf(c) === s; }))
      warnings.push(issue('warning', 'research-orphan', s,
        s + ': research sheet has no card'));
  });
  return result(errors, warnings, { sheets: covered });
}

// ---- registry validation ---------------------------------------------------
// options: { factions, rarities, types, keywords, ratioBand, existingIds,
//   knownIds (external slugs recipes may reference, e.g. base catalogue),
//   fusions, research, requireResearch, modelSpecs, modelBuilders,
//   factionMeta (object|array), heroPowers, voices, knownFx, strictFx,
//   expected: { total, byFaction, byRarity, byType,
//               perFaction: { total, rarity, type, minSpellOrArtefact,
//                             factions } } }
function validateRegistry(cards, options) {
  options = options || {};
  var errors = [], warnings = [];
  var rarities = options.rarities || RARITIES;
  var types = options.types || TYPES;
  var keywords = options.keywords || KEYWORDS;
  var band = options.ratioBand || RATIO_BAND;
  if (!Array.isArray(cards) || !cards.length) {
    errors.push(issue('error', 'registry-empty', null,
      'registry is empty or not an array'));
    return result(errors, warnings, { total: 0 });
  }
  var known = {};
  cards.forEach(function (c) { if (slugOf(c)) known[slugOf(c)] = c; });
  (options.knownIds || []).forEach(function (id) { known[id] = known[id] || { slug: id, external: true }; });

  var dup = findDuplicates(cards, options.existingIds);
  dup.duplicates.forEach(function (s) {
    errors.push(issue('error', 'duplicate-slug', s, 'duplicate slug: ' + s));
  });
  dup.collisions.forEach(function (s) {
    errors.push(issue('error', 'slug-collision', s,
      s + ': slug collides with existing catalogue'));
  });
  var names = {};
  var ratios = [], unknownFx = {};
  cards.forEach(function (c) {
    var s = slugOf(c) || '(no slug)';
    if (!c || typeof c !== 'object') {
      errors.push(issue('error', 'card-not-object', s, 'card is not an object'));
      return;
    }
    if (!slugOf(c))
      errors.push(issue('error', 'slug-missing', s, 'card has no id/slug'));
    else if (!SLUG_RE.test(slugOf(c)))
      errors.push(issue('error', 'slug-format', s,
        s + ': slug must be lowercase kebab-case'));
    if (c.id && c.slug && c.id !== c.slug)
      errors.push(issue('error', 'id-slug-mismatch', s,
        s + ': id !== slug (' + c.id + ' vs ' + c.slug + ')'));
    REQUIRED_CARD_FIELDS.forEach(function (f) {
      if (c[f] === undefined || c[f] === null || c[f] === '')
        errors.push(issue('error', 'field-missing', s,
          s + ': required field "' + f + '" missing/empty'));
    });
    if (c.name) {
      if (names[c.name]) warnings.push(issue('warning', 'duplicate-name', s,
        s + ': duplicate display name "' + c.name + '"'));
      names[c.name] = 1;
      if (c.name.length > 22) warnings.push(issue('warning', 'name-long', s,
        s + ': name "' + c.name + '" (' + c.name.length +
        ' chars) risks card/HUD truncation; check narrow screen'));
    }
    if (options.factions && c.faction &&
        options.factions.indexOf(c.faction) < 0 && c.faction !== 'Fusion')
      errors.push(issue('error', 'bad-faction', s,
        s + ': faction "' + c.faction + '" not in ' + options.factions.join('/')));
    if (c.rarity && rarities.indexOf(c.rarity) < 0)
      errors.push(issue('error', 'bad-rarity', s, s + ': bad rarity ' + c.rarity));
    if (c.type && types.indexOf(c.type) < 0)
      errors.push(issue('error', 'bad-type', s, s + ': bad type ' + c.type));
    ['cost', 'atk', 'hp', 'effectValue'].forEach(function (f) {
      if (c[f] !== undefined && !isNum(c[f]))
        errors.push(issue('error', 'not-number', s, s + ': ' + f + ' not a finite number'));
    });
    if (isNum(c.cost) && (c.cost < 0 || c.cost > 10 || c.cost % 1 !== 0))
      errors.push(issue('error', 'cost-range', s, s + ': cost ' + c.cost + ' outside integer 0-10'));
    if ((c.type === 'Unit' || c.type === 'Fusion') && isNum(c.hp) && c.hp < 1)
      errors.push(issue('error', 'unit-hp', s, s + ': unit/fusion hp must be >= 1'));
    if ((c.type === 'Spell' || c.type === 'Artefact') &&
        ((isNum(c.atk) && c.atk !== 0) || (isNum(c.hp) && c.hp !== 0)))
      errors.push(issue('error', 'spell-stats', s,
        s + ': spell/artefact must have atk=0 hp=0 (value lives in effectValue)'));
    if (isNum(c.effectValue) && c.effectValue < 0)
      errors.push(issue('error', 'effect-value', s, s + ': negative effectValue'));
    if (isNum(c.cost) && isNum(c.atk) && isNum(c.hp) && isNum(c.effectValue)) {
      var r = balanceRatio(c);
      ratios.push({ id: s, ratio: r });
      if (r < band[0] || r > band[1])
        errors.push(issue('error', 'ratio-band', s,
          s + ': balance ratio ' + r.toFixed(3) + ' outside ' +
          band[0].toFixed(2) + '-' + band[1].toFixed(2) +
          ' (value ' + cardValue(c).toFixed(2) + ' / budget ' +
          cardBudget(c).toFixed(2) + ')'));
      else if (r < band[0] + 0.01 || r > band[1] - 0.01)
        warnings.push(issue('warning', 'ratio-edge', s,
          s + ': ratio ' + r.toFixed(3) + ' sits on the band edge; ' +
          'any stat tweak breaks it'));
    }
    if (!Array.isArray(c.keywords))
      errors.push(issue('error', 'keywords-type', s, s + ': keywords must be an array'));
    else {
      var seenKw = {};
      c.keywords.forEach(function (k) {
        if (keywords.indexOf(k) < 0)
          errors.push(issue('error', 'keyword-unknown', s,
            s + ': keyword "' + k + '" not in controlled vocabulary'));
        if (seenKw[k]) warnings.push(issue('warning', 'keyword-dup', s,
          s + ': duplicate keyword ' + k));
        seenKw[k] = 1;
      });
    }
    if (c.fx && options.knownFx && options.knownFx.indexOf(c.fx) < 0)
      unknownFx[c.fx] = (unknownFx[c.fx] || 0) + 1;
    if (c.art && slugOf(c) && c.art.indexOf(slugOf(c)) < 0)
      errors.push(issue('error', 'art-path', s,
        s + ': art path does not contain slug: ' + c.art));
    else if (c.art && slugOf(c) && c.art !== 'assets/art/' + slugOf(c) + '.jpg')
      warnings.push(issue('warning', 'art-path-pattern', s,
        s + ': art path differs from assets/art/<slug>.jpg convention: ' + c.art));
    if (c.cardArt && slugOf(c) && c.cardArt !== 'assets/cards/' + slugOf(c) + '.jpg')
      warnings.push(issue('warning', 'card-art-path-pattern', s,
        s + ': cardArt differs from assets/cards/<slug>.jpg convention: ' + c.cardArt));
    if (c.artFocus && (!isNum(c.artFocus.x) || !isNum(c.artFocus.y) ||
        c.artFocus.x < 0 || c.artFocus.x > 1 || c.artFocus.y < 0 || c.artFocus.y > 1))
      errors.push(issue('error', 'art-focus', s,
        s + ': artFocus x/y must be numbers in 0-1 (crop focal point)'));
    var expectArrival = c.rarity === 'Legendary' || c.type === 'Fusion';
    if (c.legendaryArrival !== undefined && !!c.legendaryArrival !== expectArrival)
      errors.push(issue('error', 'arrival-flag', s,
        s + ': legendaryArrival=' + c.legendaryArrival +
        ' but rarity/type implies ' + expectArrival));
    if (c.effect && c.effect.length > 64)
      warnings.push(issue('warning', 'effect-long', s,
        s + ': effect text ' + c.effect.length + ' chars risks card overflow'));
    if (c.flavour && c.flavour.length > 150)
      warnings.push(issue('warning', 'flavour-long', s,
        s + ': flavour ' + c.flavour.length + ' chars risks album overflow'));
  });
  Object.keys(unknownFx).forEach(function (fx) {
    (options.strictFx ? errors : warnings).push(issue(
      options.strictFx ? 'error' : 'warning', 'fx-unimplemented', null,
      'fx "' + fx + '" (' + unknownFx[fx] + ' card(s)) not in known engine ' +
      'fx set; implement in engine or map to an existing fx before release'));
  });

  // counts / expected shape
  var stats = { total: cards.length, byFaction: countBy(cards, 'faction'),
    byRarity: countBy(cards, 'rarity'), byType: countBy(cards, 'type'),
    ratio: null };
  if (ratios.length) {
    var sorted = ratios.slice().sort(function (a, b) { return a.ratio - b.ratio; });
    stats.ratio = { min: sorted[0], max: sorted[sorted.length - 1],
      mean: ratios.reduce(function (n, x) { return n + x.ratio; }, 0) / ratios.length,
      outOfBand: ratios.filter(function (x) {
        return x.ratio < band[0] || x.ratio > band[1]; }) };
  }
  var exp = options.expected || {};
  function expectCount(label, actual, wanted) {
    if (wanted !== undefined && actual !== wanted)
      errors.push(issue('error', 'count', null,
        label + ': expected ' + wanted + ', found ' + actual));
  }
  expectCount('total cards', cards.length, exp.total);
  [['byFaction', stats.byFaction], ['byRarity', stats.byRarity],
   ['byType', stats.byType]].forEach(function (pair) {
    var want = exp[pair[0]] || {};
    Object.keys(want).forEach(function (k) {
      expectCount(pair[0] + ' ' + k, pair[1][k] || 0, want[k]);
    });
  });
  if (exp.perFaction) {
    var pf = exp.perFaction;
    var factions = pf.factions || Object.keys(stats.byFaction)
      .filter(function (f) { return f !== 'Fusion'; });
    factions.forEach(function (f) {
      var set = cards.filter(function (c) { return c.faction === f; });
      expectCount(f + ' cards', set.length, pf.total);
      var byR = countBy(set, 'rarity'), byT = countBy(set, 'type');
      Object.keys(pf.rarity || {}).forEach(function (k) {
        expectCount(f + ' ' + k, byR[k] || 0, pf.rarity[k]); });
      Object.keys(pf.type || {}).forEach(function (k) {
        expectCount(f + ' ' + k, byT[k] || 0, pf.type[k]); });
      if (pf.minSpellOrArtefact !== undefined) {
        var n = set.filter(function (c) {
          return c.type === 'Spell' || c.type === 'Artefact'; }).length;
        if (n < pf.minSpellOrArtefact)
          errors.push(issue('error', 'count', null,
            f + ': spell/artefact count ' + n + ' < ' + pf.minSpellOrArtefact));
      }
      if (pf.minLegendary !== undefined && (byR.Legendary || 0) < pf.minLegendary)
        errors.push(issue('error', 'count', null,
          f + ': legendary count ' + (byR.Legendary || 0) + ' < ' + pf.minLegendary));
    });
  }

  // fusion recipes
  (options.fusions || []).forEach(function (f) {
    var target = known[f.id];
    if (!target)
      errors.push(issue('error', 'fusion-target', f.id,
        'fusion ' + f.id + ': target card not in registry or knownIds'));
    else if (!target.external && target.type !== 'Fusion')
      errors.push(issue('error', 'fusion-target-type', f.id,
        'fusion ' + f.id + ': target type is ' + target.type + ', not Fusion'));
    if (!Array.isArray(f.recipe) || f.recipe.length !== 2)
      errors.push(issue('error', 'fusion-recipe', f.id,
        'fusion ' + f.id + ': recipe must be exactly 2 ingredients'));
    else {
      if (f.recipe[0] === f.recipe[1])
        errors.push(issue('error', 'fusion-recipe-same', f.id,
          'fusion ' + f.id + ': recipe ingredients are identical'));
      if (f.recipe.indexOf(f.id) >= 0)
        errors.push(issue('error', 'fusion-recipe-self', f.id,
          'fusion ' + f.id + ': recipe contains itself'));
      f.recipe.forEach(function (ing) {
        if (!known[ing]) errors.push(issue('error', 'fusion-ingredient', f.id,
          'fusion ' + f.id + ': unknown ingredient ' + ing));
      });
      var a = known[f.recipe[0]], b = known[f.recipe[1]];
      if (a && b && isNum(a.cost) && isNum(b.cost) &&
          isNum(f.minCombinedCost) && f.minCombinedCost > a.cost + b.cost)
        warnings.push(issue('warning', 'fusion-unreachable', f.id,
          'fusion ' + f.id + ': minCombinedCost ' + f.minCombinedCost +
          ' exceeds named recipe cost ' + (a.cost + b.cost)));
    }
    if (f.energyCost !== undefined && f.energyCost !== 1)
      warnings.push(issue('warning', 'fusion-energy', f.id,
        'fusion ' + f.id + ': energyCost ' + f.energyCost + ' (blueprint: +1)'));
  });

  // model specs / builders: every card must emerge as a 3D form
  if (options.modelSpecs) cards.forEach(function (c) {
    var s = slugOf(c), spec = options.modelSpecs[s];
    if (!spec || typeof spec !== 'object' || !Object.keys(spec).length)
      errors.push(issue('error', 'model-spec-missing', s,
        s + ': no 3D model spec (every played card must emerge in 3D)'));
  });
  if (options.modelBuilders) cards.forEach(function (c) {
    var s = slugOf(c);
    var b = typeof options.modelBuilders === 'function'
      ? options.modelBuilders : options.modelBuilders[s];
    if (typeof b !== 'function')
      errors.push(issue('error', 'model-builder-missing', s,
        s + ': no 3D model builder registered'));
  });

  // faction meta: hero power (2 energy, once/turn) + voice fallback
  var factionNames = Object.keys(stats.byFaction)
    .filter(function (f) { return f !== 'Fusion'; });
  var meta = options.factionMeta, heroes = options.heroPowers || {};
  if (meta || options.heroPowers) factionNames.forEach(function (f) {
    var m = Array.isArray(meta) ? null : (meta && meta[f]);
    var hero = (m && m.hero) || heroes[f];
    if (!hero) errors.push(issue('error', 'hero-power-missing', null,
      f + ': no hero power defined'));
    else if (hero.cost !== undefined && hero.cost !== 2)
      warnings.push(issue('warning', 'hero-power-cost', null,
        f + ': hero power cost ' + hero.cost + ' (blueprint: 2)'));
  });
  if (options.voices) {
    factionNames.forEach(function (f) {
      if (!options.voices[f]) warnings.push(issue('warning', 'voice-missing',
        null, f + ': no faction voice fallback'));
    });
    cards.filter(function (c) { return c.rarity === 'Legendary'; })
      .forEach(function (c) {
        if (!options.voices[slugOf(c)])
          warnings.push(issue('warning', 'voice-legendary', slugOf(c),
            slugOf(c) + ': legendary has no voice profile'));
      });
  }

  if (options.research || options.requireResearch) {
    var rr = validateResearchSheets(cards, options.research, options);
    errors = errors.concat(rr.errors); warnings = warnings.concat(rr.warnings);
    stats.researchSheets = rr.stats.sheets;
  }
  return result(errors, warnings, stats);
}

// ---- balance simulation gate ----------------------------------------------
// rows: [{a, b, games, winsA, winsB, draws, avgRounds, avgMinutes,
//         firstPlayerWinRate, illegal, crashes}]
// Gate (blueprint): pairing win rate 45-55% at >=1000 games/pairing for a
// final verdict; smaller samples are provisional. A 95% CI crossing the
// band edge means "inconclusive", not "balanced".
function balanceGate(rows, options) {
  options = options || {};
  var errors = [], warnings = [];
  var lo = options.lo !== undefined ? options.lo : 0.45;
  var hi = options.hi !== undefined ? options.hi : 0.55;
  var minGames = options.minGames || 1000;
  if (!Array.isArray(rows) || !rows.length) {
    errors.push(issue('error', 'sim-absent', null,
      'no balance sim rows supplied (run game/sim.mjs per pairing)'));
    return result(errors, warnings, {});
  }
  rows.forEach(function (r) {
    var label = (r.a || '?') + ' vs ' + (r.b || '?');
    var games = r.games || ((r.winsA || 0) + (r.winsB || 0) + (r.draws || 0));
    if (!games) {
      errors.push(issue('error', 'sim-empty', null, label + ': zero games'));
      return;
    }
    var p = (r.winsA || 0) / games;
    if (games < minGames)
      warnings.push(issue('warning', 'sim-sample', null,
        label + ': ' + games + ' games < ' + minGames +
        '; verdict provisional, do not retune stats from this alone'));
    if (p < lo - 0.025 || p > hi + 0.025)
      errors.push(issue('error', 'sim-band', null,
        label + ': ' + (p * 100).toFixed(1) + '% outside ' +
        (lo * 100) + '-' + (hi * 100) + '% gate (hard fail beyond +/-2.5pt)'));
    else if (p < lo || p > hi)
      warnings.push(issue('warning', 'sim-band-edge', null,
        label + ': ' + (p * 100).toFixed(1) + '% just outside ' +
        (lo * 100) + '-' + (hi * 100) + '%; rerun larger before tuning'));
    var ci = 1.96 * Math.sqrt(Math.max(p * (1 - p), 0.0001) / games);
    if (p >= lo && p <= hi && (p - ci < lo || p + ci > hi))
      warnings.push(issue('warning', 'sim-ci', null,
        label + ': 95% CI +/-' + (ci * 100).toFixed(1) +
        'pt crosses the gate edge; inconclusive at ' + games + ' games'));
    if (r.draws && r.draws / games > 0.02)
      warnings.push(issue('warning', 'sim-draws', null,
        label + ': draws ' + (100 * r.draws / games).toFixed(1) + '% (>2%)'));
    if (isNum(r.avgRounds) && (r.avgRounds < 10 || r.avgRounds > 16))
      warnings.push(issue('warning', 'sim-duration', null,
        label + ': avg ' + r.avgRounds.toFixed(1) +
        ' rounds outside 10-16 target (~7-15 min)'));
    if (isNum(r.avgMinutes) && (r.avgMinutes < 7 || r.avgMinutes > 15))
      warnings.push(issue('warning', 'sim-minutes', null,
        label + ': est ' + r.avgMinutes.toFixed(1) + ' min outside 7-15'));
    if (isNum(r.firstPlayerWinRate) &&
        (r.firstPlayerWinRate < 0.40 || r.firstPlayerWinRate > 0.60))
      errors.push(issue('error', 'sim-first-player', null,
        label + ': first-player win ' +
        (r.firstPlayerWinRate * 100).toFixed(1) + '% outside 40-60%'));
    else if (isNum(r.firstPlayerWinRate) &&
        (r.firstPlayerWinRate < 0.45 || r.firstPlayerWinRate > 0.55))
      warnings.push(issue('warning', 'sim-first-player-edge', null,
        label + ': first-player win ' +
        (r.firstPlayerWinRate * 100).toFixed(1) + '% outside 45-55%'));
    if (r.illegal) errors.push(issue('error', 'sim-illegal', null,
      label + ': ' + r.illegal + ' illegal AI actions (must be 0)'));
    if (r.crashes) errors.push(issue('error', 'sim-crashes', null,
      label + ': ' + r.crashes + ' crashes (must be 0)'));
  });
  return result(errors, warnings, { pairings: rows.length });
}

// ---- art file manifest gate -------------------------------------------------
// rows: [{slug, artBytes, cardBytes, artW, artH, cardW, cardH}] from fs (Node)
// or Image loads (browser). Catches missing/placeholder art, not quality.
function validateArtManifest(cards, rows, options) {
  options = options || {};
  var errors = [], warnings = [], bySlug = {};
  (rows || []).forEach(function (r) { bySlug[r.slug] = r; });
  var minBytes = options.minBytes || 8000;
  (cards || []).forEach(function (c) {
    var s = slugOf(c), r = bySlug[s];
    if (!r) {
      errors.push(issue('error', 'art-manifest-missing', s,
        s + ': no art manifest row'));
      return;
    }
    [['artBytes', 'raw art'], ['cardBytes', 'framed card']].forEach(function (p) {
      if (!r[p[0]]) errors.push(issue('error', 'art-file-missing', s,
        s + ': ' + p[1] + ' file missing/empty'));
      else if (r[p[0]] < minBytes)
        warnings.push(issue('warning', 'art-file-small', s,
          s + ': ' + p[1] + ' only ' + r[p[0]] +
          ' bytes; possible placeholder/flat fill (Gun #61)'));
    });
    if (r.cardW && r.cardH && (r.cardW !== 420 || r.cardH !== 600))
      warnings.push(issue('warning', 'card-size', s,
        s + ': framed card ' + r.cardW + 'x' + r.cardH + ' (expected 420x600)'));
    if (r.artW && r.artH && r.artH <= r.artW)
      warnings.push(issue('warning', 'art-aspect', s,
        s + ': raw art ' + r.artW + 'x' + r.artH +
        ' is not portrait; card crop will suffer'));
  });
  return result(errors, warnings, { rows: (rows || []).length });
}

// ---- 3D model metrics gate --------------------------------------------------
// rows: [{id, type, meshes, triangles, boxGeometries, minY, height,
//         hasIdle, hasParts}] measured by traversing the built THREE.Group.
// Budgets calibrated on the 2026-12-21 expansion models (avg 21-32 meshes,
// 6-10k tris; max 58 meshes / 22k tris) with headroom for legendary detail.
function validateModelMetrics(rows, options) {
  options = options || {};
  var errors = [], warnings = [];
  var maxMeshes = options.maxMeshes || 90, warnMeshes = options.warnMeshes || 60;
  var maxTris = options.maxTriangles || 40000, warnTris = options.warnTriangles || 25000;
  if (!Array.isArray(rows) || !rows.length) {
    errors.push(issue('error', 'model-metrics-absent', null,
      'no model metrics supplied (build every model and traverse it)'));
    return result(errors, warnings, {});
  }
  rows.forEach(function (r) {
    if (r.error) {
      errors.push(issue('error', 'model-build', r.id,
        r.id + ': buildModel threw: ' + r.error));
      return;
    }
    if (r.meshes > maxMeshes) errors.push(issue('error', 'model-meshes', r.id,
      r.id + ': ' + r.meshes + ' meshes > budget ' + maxMeshes +
      ' (12 units on board = draw-call risk, Gun #78/#81)'));
    else if (r.meshes > warnMeshes)
      warnings.push(issue('warning', 'model-meshes', r.id,
        r.id + ': ' + r.meshes + ' meshes (warn > ' + warnMeshes + ')'));
    if (r.triangles > maxTris) errors.push(issue('error', 'model-tris', r.id,
      r.id + ': ' + r.triangles + ' triangles > budget ' + maxTris));
    else if (r.triangles > warnTris)
      warnings.push(issue('warning', 'model-tris', r.id,
        r.id + ': ' + r.triangles + ' triangles (warn > ' + warnTris + ')'));
    if (r.boxGeometries > 0)
      warnings.push(issue('warning', 'model-box', r.id,
        r.id + ': ' + r.boxGeometries + ' BoxGeometry part(s); crude/boxy ' +
        'forms fail Gun #2/#26 unless justified as a real object (tablet, ' +
        'plinth) with shaped detail'));
    // Base seating: units/fusions stand on y=0. Spells/artefacts may float
    // by design; water/serpent bodies may sit slightly below the surface.
    if (isNum(r.minY) && (r.type === 'Unit' || r.type === 'Fusion')) {
      if (Math.abs(r.minY) > 0.25) errors.push(issue('error', 'model-base', r.id,
        r.id + ': base minY ' + r.minY.toFixed(3) +
        ' floats/sinks vs lane floor (Gun #18/#23)'));
      else if (Math.abs(r.minY) > 0.06)
        warnings.push(issue('warning', 'model-base', r.id,
          r.id + ': base minY ' + r.minY.toFixed(3) +
          '; verify contact shadow/base seating in lane screenshot'));
    }
    if (isNum(r.height) && r.height > 6)
      errors.push(issue('error', 'model-height', r.id,
        r.id + ': height ' + r.height.toFixed(2) +
        ' risks camera/lane clipping (Gun #75)'));
    else if (isNum(r.height) && r.height > 4.8)
      warnings.push(issue('warning', 'model-height', r.id,
        r.id + ': height ' + r.height.toFixed(2) + '; check lane framing'));
    if (r.hasIdle === false)
      errors.push(issue('error', 'model-idle', r.id,
        r.id + ': no userData.idle(t); emerged form must be alive (Gun #63)'));
    if (r.hasParts === false)
      warnings.push(issue('warning', 'model-parts', r.id,
        r.id + ': no userData.parts; attack/hit animation hooks missing'));
  });
  var ok = rows.filter(function (r) { return !r.error; });
  return result(errors, warnings, { models: rows.length,
    avgMeshes: ok.length ? ok.reduce(function (n, r) { return n + (r.meshes || 0); }, 0) / ok.length : 0,
    maxMeshesSeen: ok.reduce(function (n, r) { return Math.max(n, r.meshes || 0); }, 0),
    avgTriangles: ok.length ? ok.reduce(function (n, r) { return n + (r.triangles || 0); }, 0) / ok.length : 0 });
}

// ---- UI overlap / touch-target gate ----------------------------------------
// rects: [{id, x, y, w, h, layer, interactive, ancestor}] in CSS px, e.g.
// from getBoundingClientRect. Same-layer overlaps and any overlap touching
// an interactive element are errors (Gun #42); ancestor containment and
// explicitly allowed pairs are exempt. Viewport overflow is an error.
function validateUiRects(rects, options) {
  options = options || {};
  var errors = [], warnings = [];
  var vp = options.viewport || { w: 1280, h: 720 };
  var tol = options.tolerancePx !== undefined ? options.tolerancePx : 2;
  var minTouch = options.minTouchPx || 44;
  var allow = {};
  (options.allowOverlap || []).forEach(function (p) {
    allow[p[0] + '|' + p[1]] = 1; allow[p[1] + '|' + p[0]] = 1;
  });
  (rects || []).forEach(function (r) {
    if (r.x < -tol || r.y < -tol || r.x + r.w > vp.w + tol ||
        r.y + r.h > vp.h + tol)
      errors.push(issue('error', 'ui-overflow', r.id,
        r.id + ': rect ' + [r.x, r.y, r.w, r.h].join(',') +
        ' overflows viewport ' + vp.w + 'x' + vp.h));
    if (r.interactive && (r.w < minTouch || r.h < minTouch))
      warnings.push(issue('warning', 'ui-touch', r.id,
        r.id + ': touch target ' + Math.round(r.w) + 'x' + Math.round(r.h) +
        ' < ' + minTouch + 'px (Gun #43)'));
  });
  for (var i = 0; i < (rects || []).length; i++)
    for (var j = i + 1; j < rects.length; j++) {
      var a = rects[i], b = rects[j];
      if (a.ancestor === b.id || b.ancestor === a.id) continue;
      if (allow[a.id + '|' + b.id]) continue;
      var ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      var oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ox <= tol || oy <= tol) continue;
      var sameLayer = (a.layer || 0) === (b.layer || 0);
      if (sameLayer || a.interactive || b.interactive)
        errors.push(issue('error', 'ui-overlap', a.id,
          a.id + ' overlaps ' + b.id + ' by ' + Math.round(ox) + 'x' +
          Math.round(oy) + 'px (Gun #42)'));
    }
  return result(errors, warnings, { rects: (rects || []).length, viewport: vp });
}

// ---- text contrast (Gun #37) ------------------------------------------------
function parseColour(c) {
  if (typeof c !== 'string') return null;
  var m = c.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) {
    var h = m[1];
    if (h.length === 3) h = h.split('').map(function (x) { return x + x; }).join('');
    return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); });
  }
  m = c.trim().match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i);
  return m ? [+m[1], +m[2], +m[3]] : null;
}
function contrastRatio(fg, bg) {
  var a = parseColour(fg), b = parseColour(bg);
  if (!a || !b) return null;
  function lum(rgb) {
    var v = rgb.map(function (x) {
      x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  var l1 = lum(a), l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
function validateContrast(pairs) {
  var errors = [], warnings = [];
  (pairs || []).forEach(function (p) {
    var r = contrastRatio(p.fg, p.bg);
    var need = p.large ? 3 : 4.5;
    if (r === null) warnings.push(issue('warning', 'contrast-unparsed', p.id,
      (p.id || 'pair') + ': unparseable colour ' + p.fg + '/' + p.bg));
    else if (r < need) errors.push(issue('error', 'contrast', p.id,
      (p.id || 'pair') + ': contrast ' + r.toFixed(2) + ':1 < ' + need +
      ':1 (' + p.fg + ' on ' + p.bg + ', Gun #37)'));
  });
  return result(errors, warnings, { pairs: (pairs || []).length });
}

// ---- performance gate --------------------------------------------------------
// metrics: {fps, frameMsP95, loadMs, drawCalls, triangles, textureMB,
//   bundleMB, memoryGrowthMBPerGame, longTaskMsMax} — only supplied metrics
// are judged; unmeasured ones are reported, never assumed (Gun #77-#82,#91).
function performanceGate(metrics, options) {
  options = options || {};
  var errors = [], warnings = [], unmeasured = [];
  metrics = metrics || {};
  function judge(key, warnAbove, failAbove, label, invert) {
    var v = metrics[key];
    if (!isNum(v)) { unmeasured.push(key); return; }
    if (invert) { // higher is better (fps)
      if (v < failAbove) errors.push(issue('error', 'perf-' + key, null,
        label + ' ' + v + ' below fail floor ' + failAbove));
      else if (v < warnAbove) warnings.push(issue('warning', 'perf-' + key, null,
        label + ' ' + v + ' below target ' + warnAbove));
    } else {
      if (v > failAbove) errors.push(issue('error', 'perf-' + key, null,
        label + ' ' + v + ' above fail budget ' + failAbove));
      else if (v > warnAbove) warnings.push(issue('warning', 'perf-' + key, null,
        label + ' ' + v + ' above target ' + warnAbove));
    }
  }
  judge('fps', options.fpsTarget || 50, options.fpsFloor || 30, 'fps', true);
  judge('frameMsP95', 20, 33, 'p95 frame ms');
  judge('loadMs', 3000, 5000, 'load ms');
  judge('drawCalls', 450, 800, 'draw calls');
  judge('triangles', 750000, 1500000, 'scene triangles');
  judge('textureMB', 64, 128, 'texture MB');
  judge('bundleMB', 25, 50, 'bundle MB (Gun #90)');
  judge('memoryGrowthMBPerGame', 2, 10, 'memory growth MB/game (Gun #82)');
  judge('longTaskMsMax', 100, 250, 'longest task ms');
  if (unmeasured.length)
    warnings.push(issue('warning', 'perf-unmeasured', null,
      'unmeasured performance metrics: ' + unmeasured.join(', ') +
      ' (measure on a weak phone before release, Gun #91)'));
  return result(errors, warnings, { unmeasured: unmeasured });
}

// ---- phase acceptance ---------------------------------------------------------
function phaseGate(phase, evidence) {
  var needed = PHASES[phase];
  if (!needed) return result([issue('error', 'phase-unknown', null,
    'unknown phase "' + phase + '"; known: ' + Object.keys(PHASES).join(', '))],
    [], {});
  evidence = evidence || {};
  var missing = needed.filter(function (k) { return evidence[k] !== true; });
  return result(missing.map(function (k) {
    return issue('error', 'phase-evidence', null,
      phase + ': missing evidence "' + k + '"');
  }), [], { phase: phase, required: needed, missing: missing });
}

// ---- aggregator + report -------------------------------------------------------
function runMythologyQA(input) {
  input = input || {};
  var sections = {};
  sections.registry = validateRegistry(input.cards, input.registryOptions);
  if (input.artManifest) sections.art =
    validateArtManifest(input.cards, input.artManifest, input.artOptions);
  if (input.modelMetrics) sections.models =
    validateModelMetrics(input.modelMetrics, input.modelOptions);
  if (input.simRows) sections.balance =
    balanceGate(input.simRows, input.balanceOptions);
  if (input.uiRects) sections.ui =
    validateUiRects(input.uiRects, input.uiOptions);
  if (input.contrastPairs) sections.contrast =
    validateContrast(input.contrastPairs);
  if (input.performance) sections.performance =
    performanceGate(input.performance, input.performanceOptions);
  if (input.phases) Object.keys(input.phases).forEach(function (p) {
    sections['phase:' + p] = phaseGate(p, input.phases[p]);
  });
  var errors = [], warnings = [];
  Object.keys(sections).forEach(function (k) {
    errors = errors.concat(sections[k].errors);
    warnings = warnings.concat(sections[k].warnings);
  });
  return { ok: errors.length === 0, errors: errors, warnings: warnings,
    sections: sections };
}
function formatReport(title, res) {
  var lines = ['== ' + title + ': ' + (res.ok ? 'PASS' : 'FAIL') +
    ' (' + res.errors.length + ' errors, ' + res.warnings.length +
    ' warnings) =='];
  res.errors.forEach(function (e) { lines.push('  ERROR   ' + e.message); });
  res.warnings.forEach(function (w) { lines.push('  WARNING ' + w.message); });
  return lines.join('\n');
}

// ---- self-test (fixtures prove the gates actually fire) -----------------------
function selfTest() {
  var good = { id: 'uji-dewa', slug: 'uji-dewa', name: 'Uji Dewa',
    epithet: 'Penguji', faction: 'Norse', rarity: 'Rare', type: 'Unit',
    cost: 3, atk: 3, hp: 3, effect: 'Uji', effectValue: 1.0, fx: 'shield',
    keywords: ['shield'], model: 'uji', flavour: 'Uji.',
    art: 'assets/art/uji-dewa.jpg', cardArt: 'assets/cards/uji-dewa.jpg',
    artFocus: { x: 0.5, y: 0.4 }, legendaryArrival: false };
  var sheet = {}; RESEARCH_FIELDS.forEach(function (f) {
    sheet[f] = 'documented ' + f + ' with enough detail to build from';
  });
  sheet.sources = 'primary text; museum catalogue';
  var cases = [];
  function expect(name, cond) { cases.push({ name: name, ok: !!cond }); }
  expect('clean registry passes',
    validateRegistry([good], { factions: ['Norse'], research: { 'uji-dewa': sheet } }).ok);
  expect('duplicate slug fails',
    !validateRegistry([good, good], {}).ok);
  expect('base collision fails',
    !validateRegistry([good], { existingIds: ['uji-dewa'] }).ok);
  var weak = Object.assign({}, good, { id: 'lemah', slug: 'lemah', atk: 1,
    art: 'assets/art/lemah.jpg', cardArt: 'assets/cards/lemah.jpg' });
  expect('out-of-band ratio fails', !validateRegistry([weak], {}).ok);
  expect('missing research field fails',
    !validateResearchSheets([good], { 'uji-dewa': { form: 'x' } }).ok);
  expect('expected counts enforced',
    !validateRegistry([good], { expected: { total: 10 } }).ok);
  expect('balance gate passes in-band',
    balanceGate([{ a: 'Norse', b: 'Sea', games: 2000, winsA: 1000,
      winsB: 1000, draws: 0, avgRounds: 12 }]).ok);
  expect('balance gate fails lopsided',
    !balanceGate([{ a: 'Norse', b: 'Sea', games: 2000, winsA: 1400,
      winsB: 600, draws: 0 }]).ok);
  expect('ui overlap fails', !validateUiRects([
    { id: 'a', x: 0, y: 0, w: 100, h: 50, interactive: true },
    { id: 'b', x: 50, y: 10, w: 100, h: 50, interactive: true }],
    { viewport: { w: 800, h: 600 } }).ok);
  expect('ui separated passes', validateUiRects([
    { id: 'a', x: 0, y: 0, w: 100, h: 50, interactive: true },
    { id: 'b', x: 200, y: 10, w: 100, h: 50, interactive: true }],
    { viewport: { w: 800, h: 600 } }).ok);
  expect('contrast black/white = 21',
    Math.abs(contrastRatio('#000', '#fff') - 21) < 0.1);
  expect('model metrics catch floating unit',
    !validateModelMetrics([{ id: 'x', type: 'Unit', meshes: 10,
      triangles: 1000, boxGeometries: 0, minY: 0.5, height: 2,
      hasIdle: true, hasParts: true }]).ok);
  expect('phase gate lists missing evidence',
    !phaseGate('art', { antiSlopPass: true }).ok);
  expect('performance gate fails low fps',
    !performanceGate({ fps: 12 }).ok);
  return { ok: cases.every(function (c) { return c.ok; }), cases: cases };
}

return { RARITIES: RARITIES, TYPES: TYPES, KEYWORDS: KEYWORDS,
  RATIO_BAND: RATIO_BAND, RESEARCH_FIELDS: RESEARCH_FIELDS, PHASES: PHASES,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  countBy: countBy, findDuplicates: findDuplicates,
  validateRegistry: validateRegistry,
  validateResearchSheets: validateResearchSheets,
  balanceGate: balanceGate, validateArtManifest: validateArtManifest,
  validateModelMetrics: validateModelMetrics,
  validateUiRects: validateUiRects, contrastRatio: contrastRatio,
  validateContrast: validateContrast, performanceGate: performanceGate,
  phaseGate: phaseGate, runMythologyQA: runMythologyQA,
  formatReport: formatReport, selfTest: selfTest };
});

// ---- Node CLI: audit sibling myth-*.js registries -----------------------------
if (typeof module !== 'undefined' && typeof require !== 'undefined' &&
    require.main === module) {
  (function () {
    var fs = require('fs'), path = require('path');
    var QA = module.exports;
    if (process.argv.indexOf('--self-test') >= 0) {
      var st = QA.selfTest();
      st.cases.forEach(function (c) {
        console.log((c.ok ? 'PASS  ' : 'FAIL  ') + c.name); });
      console.log('SELF-TEST: ' + (st.ok ? 'PASS' : 'FAIL'));
      process.exit(st.ok ? 0 : 1);
    }
    var gameDir = path.join(__dirname, '..');
    var base = require(path.join(__dirname, 'data.js'));
    var baseIds = base.CARDS.map(function (c) { return c.slug; });
    var knownFx = [];
    base.CARDS.forEach(function (c) {
      if (knownFx.indexOf(c.fx) < 0) knownFx.push(c.fx); });
    var THREE = null;
    try { THREE = require(path.join(gameDir, 'vendor', 'three.min.js')); }
    catch (e) { console.log('WARNING three.min.js unavailable; model ' +
      'metrics skipped (' + e.message + ')'); }
    // Locked expansion shapes (docs/mythology-qa-checklist.md). Unknown
    // future myth-*.js modules are audited generically.
    var EXPECTED = {
      'myth-norse-egypt-japan.js': { total: 30, perFaction: { total: 10,
        rarity: { Common: 2, Rare: 3, Epic: 3, Legendary: 2 },
        type: { Unit: 8, Spell: 1, Artefact: 1 } } },
      'myth-celtic-meso-slavic-poly.js': { total: 40,
        byType: { Fusion: 8 }, perFaction: { total: 8,
          rarity: { Common: 2, Rare: 2, Epic: 2, Legendary: 2 },
          minSpellOrArtefact: 1 } }
    };
    var files = fs.readdirSync(__dirname)
      .filter(function (f) { return /^myth-.*\.js$/.test(f); }).sort();
    if (!files.length) { console.log('No myth-*.js registries found.'); process.exit(1); }
    var allCards = [], totalErrors = 0, totalWarnings = 0;
    // Load every module first (isolated: one broken/in-flight file must
    // report as an error, never crash the whole audit), so fusion recipes
    // may reference cards from other mythology modules.
    var loaded = files.map(function (file) {
      try { return { file: file, mod: require(path.join(__dirname, file)) }; }
      catch (e) { return { file: file, loadError: e.message }; }
    });
    var allSlugs = [];
    loaded.forEach(function (entry) {
      ((entry.mod && entry.mod.CARDS) || []).forEach(function (c) {
        if (c.slug || c.id) allSlugs.push(c.slug || c.id); });
    });
    loaded.forEach(function (entry) {
      var file = entry.file;
      if (entry.loadError) {
        console.log('== ' + file + ': FAIL (module does not load) ==\n' +
          '  ERROR   ' + entry.loadError);
        totalErrors++;
        return;
      }
      var mod = entry.mod;
      var cards = mod.CARDS || [];
      allCards = allCards.concat(cards);
      // Normalise the export shapes modules actually use: FACTIONS as
      // array or keyed object, single FACTION object, HERO_POWERS map or
      // single HERO_POWER, MODEL_SPECS/MODEL_SPEC. Shape drift is a
      // warning for the coordinator to unify, not a card error.
      var cardFactions = [];
      cards.forEach(function (c) {
        if (c.faction && c.faction !== 'Fusion' &&
            cardFactions.indexOf(c.faction) < 0) cardFactions.push(c.faction);
      });
      var declared = Array.isArray(mod.FACTIONS) ? mod.FACTIONS.slice()
        : Object.keys(mod.FACTIONS || {});
      if (!declared.length && mod.FACTION && mod.FACTION.name)
        declared = [mod.FACTION.name];
      var shapeWarnings = [];
      var factions = declared;
      if (!declared.length || cardFactions.some(function (f) {
          return declared.indexOf(f) < 0; })) {
        shapeWarnings.push('declared factions [' + declared.join('/') +
          '] do not cover card factions [' + cardFactions.join('/') +
          ']; coordinator: unify FACTIONS export shape');
        factions = cardFactions;
      }
      var factionMeta = (!Array.isArray(mod.FACTIONS) && mod.FACTIONS) ||
        mod.FACTION_INFO || null;
      if (!factionMeta && mod.FACTION && mod.FACTION.hero) {
        factionMeta = {};
        cardFactions.forEach(function (f) { factionMeta[f] = mod.FACTION; });
      }
      var heroPowers = mod.HERO_POWERS || null;
      if (!heroPowers && mod.HERO_POWER) {
        heroPowers = {};
        cardFactions.forEach(function (f) { heroPowers[f] = mod.HERO_POWER; });
      }
      var modelSpecs = mod.MODEL_SPECS || mod.MODEL_SPEC || null;
      if (!modelSpecs) shapeWarnings.push(
        'no MODEL_SPECS export; model-spec completeness unverified');
      if (typeof mod.buildModel !== 'function') shapeWarnings.push(
        'no buildModel(slug, THREE) export; 3D emergence unverified');
      if (mod.CONSULTATION_REQUIRED_BEFORE_RELEASE) shapeWarnings.push(
        'module flags CONSULTATION_REQUIRED_BEFORE_RELEASE; respectful-' +
        'treatment gate stays open until consultation is documented');
      var res = QA.validateRegistry(cards, {
        factions: factions, existingIds: baseIds,
        knownIds: baseIds.concat(allSlugs),
        fusions: mod.FUSIONS || [], research: mod.RESEARCH || null,
        modelSpecs: modelSpecs,
        factionMeta: factionMeta,
        heroPowers: heroPowers, voices: mod.VOICES || null,
        knownFx: knownFx, expected: EXPECTED[file] || {} });
      shapeWarnings.forEach(function (w) {
        res.warnings.push({ level: 'warning', code: 'module-shape',
          id: null, message: w });
      });
      console.log(QA.formatReport(file + ' registry (' + cards.length +
        ' cards, factions ' + factions.join('/') + ')', res));
      if (res.stats.ratio) console.log('  ratio min ' +
        res.stats.ratio.min.ratio.toFixed(3) + ' (' + res.stats.ratio.min.id +
        '), max ' + res.stats.ratio.max.ratio.toFixed(3) + ' (' +
        res.stats.ratio.max.id + '), mean ' + res.stats.ratio.mean.toFixed(3));
      totalErrors += res.errors.length; totalWarnings += res.warnings.length;
      // art files on disk
      var manifest = cards.map(function (c) {
        function size(p) { try { return fs.statSync(path.join(gameDir, p)).size; }
          catch (e) { return 0; } }
        return { slug: c.slug, artBytes: size(c.art), cardBytes: size(c.cardArt) };
      });
      var art = QA.validateArtManifest(cards, manifest);
      console.log(QA.formatReport(file + ' art files', art));
      totalErrors += art.errors.length; totalWarnings += art.warnings.length;
      // model metrics
      if (THREE && typeof mod.buildModel === 'function') {
        var rows = cards.map(function (c) {
          try {
            var g = mod.buildModel(c.id, THREE);
            var meshes = 0, tris = 0, box = 0;
            g.traverse(function (o) { if (o.isMesh) { meshes++;
              var geo = o.geometry;
              tris += (geo.index ? geo.index.count
                : geo.attributes.position.count) / 3;
              if (geo.type === 'BoxGeometry') box++; } });
            var bb = new THREE.Box3().setFromObject(g);
            return { id: c.id, type: c.type, meshes: meshes,
              triangles: Math.round(tris), boxGeometries: box,
              minY: bb.min.y, height: bb.max.y - bb.min.y,
              hasIdle: !!(g.userData && typeof g.userData.idle === 'function'),
              hasParts: !!(g.userData && g.userData.parts) };
          } catch (e) { return { id: c.id, type: c.type, error: e.message }; }
        });
        var mm = QA.validateModelMetrics(rows);
        console.log(QA.formatReport(file + ' model metrics (avg ' +
          mm.stats.avgMeshes.toFixed(1) + ' meshes, max ' +
          mm.stats.maxMeshesSeen + ', avg ' +
          Math.round(mm.stats.avgTriangles) + ' tris)', mm));
        totalErrors += mm.errors.length; totalWarnings += mm.warnings.length;
      }
    });
    var cross = QA.findDuplicates(allCards, baseIds);
    if (cross.duplicates.length || cross.collisions.length) {
      console.log('ERROR   cross-module duplicates: ' +
        cross.duplicates.join(',') + ' collisions vs base: ' +
        cross.collisions.join(','));
      totalErrors += cross.duplicates.length + cross.collisions.length;
    } else console.log('== cross-module slugs: PASS (' + allCards.length +
      ' expansion cards, no duplicates, no base collisions) ==');
    console.log('\nMYTHOLOGY QA: ' + (totalErrors ? 'FAIL' : 'PASS') + ' — ' +
      totalErrors + ' errors, ' + totalWarnings + ' warnings');
    process.exit(totalErrors ? 1 : 0);
  })();
}
