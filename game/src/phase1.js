// Aether Duel — Phase 1 mythology integration (coordinator glue).
//
// Merges the three Phase 1 expansion modules into the shared DATA catalogue
// (data.js) IN PLACE, so every existing consumer (engine, AI, draft, duel,
// collection) sees all 149 cards / 13 playable factions without code changes
// to their data references:
//   myth-norse-egypt-japan.js    AD.MYTH_NEJ   30 cards (Norse/Egyptian/Japanese)
//   myth-hindu-china-aztec.js     AD.MYTH_HCA   36 cards (Hindu/Chinese/AztecMaya + 6 fusion)
//   myth-celtic-meso-slavic-poly.js AD.MYTH_CMSP 40 cards (Celtic/Mesopotamian/Slavic/Polynesian + 8 fusion)
// Greek baseline stays 43 cards (Olympus/Sea/Underworld + 6 fusion).
//
// Browser: load order in index.html is data.js -> myth-*.js -> phase1.js ->
// engine.js -> ai.js -> ... -> main.js. Merging happens on script load.
// Node: `const PHASE1 = require('./src/phase1.js')` merges into
// require('./src/data.js') (same cached object engine/ai hold), so requiring
// it before OR after engine.js/ai.js both work. Without it, Node consumers
// (sim.mjs/qa.mjs) keep the Greek-only baseline.
//
// DATA additions: CARDS/bySlug/FACTIONS extended in place; DATA.FUSIONS =
// every exact fusion recipe (Greek 6 + module recipes, deduped);
// DATA.ALLIES = draft/deck ally faction per Phase 1 faction (8-10 card pools
// cannot build a 24-card deck alone — balance plan §8); DATA.PHASE1 = api.
// Each merged card gains `phase1: '<module key>'` for model dispatch:
// PHASE1.buildModel(slug, THREE) delegates to the owning module's builder
// (null for Greek slugs, caller falls back to models.js).
(function (root, factory) {
  var api = factory(root);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.PHASE1 = api; }
})(typeof self !== 'undefined' ? self : this, function (root) {
'use strict';

var isNode = typeof module !== 'undefined' && module.exports;
var DATA = isNode ? require('./data.js') : root.AD.DATA;
var MODULES = isNode ? {
    MYTH_NEJ: require('./myth-norse-egypt-japan.js'),
    MYTH_HCA: require('./myth-hindu-china-aztec.js'),
    MYTH_CMSP: require('./myth-celtic-meso-slavic-poly.js')
  } : {
    MYTH_NEJ: root.AD.MYTH_NEJ, MYTH_HCA: root.AD.MYTH_HCA, MYTH_CMSP: root.AD.MYTH_CMSP
  };

// Draft/deck allies (balance plan §8: primary + one allied faction).
// Thematic neighbours; Greek factions keep pure pools (12-13 cards).
var ALLIES = {
  Norse: 'Slavic', Slavic: 'Norse',
  Egyptian: 'Mesopotamian', Mesopotamian: 'Egyptian',
  Japanese: 'Chinese', Chinese: 'Japanese',
  Hindu: 'AztecMaya', AztecMaya: 'Hindu',
  Celtic: 'Polynesian', Polynesian: 'Celtic'
};
// One-line draft blurbs (main.js falls back to its Greek text otherwise).
var BLURBS = {
  Norse: 'Takdir & kebangkitan. Draugr bangkit, Loki menukar posisi, Odin menarik kartu.',
  Egyptian: 'Penghakiman & matahari. Anubis menimbang jiwa, Ra membakar semua jalur.',
  Japanese: 'Fajar & badai. Ilusi Kitsune, genderang Raijin, fajar Amaterasu menyembuhkan.',
  Hindu: 'Bisa & berkat. Racun naga sungai, Hanuman terbang berperisai, Garuda menyapu jalur.',
  Chinese: 'Awan & keabadian. Wukong menyerang ganda, Nezha berpindah jalur, hujan Qinglong.',
  AztecMaya: 'Kalender & gerhana. Lacak yang terlemah, racun obsidian, Kukulkan membekukan jalur.',
  Celtic: 'Kabut & ramalan. Ratapan Banshee, kuali Dagda menyembuhkan, Morrigan membekukan.',
  Mesopotamian: 'Tablet & banjir. Gilgamesh menyerang dua target, Ishtar menghujani bintang.',
  Slavic: 'Musim dingin & api. Baba Yaga membangkitkan, bulu burung api menjaga unitmu.',
  Polynesian: 'Arus & bintang. Taniwha menarik musuh, Maui menyerang ganda, Pele melelehkan jalur.'
};
// CMSP ships FACTIONS as a name list + HERO_POWERS {name,cost,god,color,desc};
// normalise to the data.js shape {name,god,color,hero:{name,cost,desc}}.
var CMSP_NAMES = { Celtic: 'Celtic', Mesopotamian: 'Mesopotamia',
                   Slavic: 'Slavia', Polynesian: 'Polinesia' };

var merged = { cards: 0, factions: [], recipes: 0, skipped: [] };
var modelOwner = {}; // slug -> module key

function mergeFactions(key, mod) {
  var src = mod.FACTIONS || {};
  if (Array.isArray(src)) { // CMSP shape
    src.forEach(function (fac) {
      var hp = (mod.HERO_POWERS || {})[fac] || {};
      if (DATA.FACTIONS[fac]) return;
      DATA.FACTIONS[fac] = { name: CMSP_NAMES[fac] || fac, god: hp.god || fac,
        color: hp.color || '#c9a86a', blurb: BLURBS[fac],
        hero: { name: hp.name || fac, cost: hp.cost || 2, desc: hp.desc || '' } };
      merged.factions.push(fac);
    });
    return;
  }
  Object.keys(src).forEach(function (fac) {
    if (fac === 'Fusion' || DATA.FACTIONS[fac]) return; // HCA pseudo-faction
    var f = src[fac];
    DATA.FACTIONS[fac] = { name: f.name || fac, god: f.god || fac,
      color: f.color || '#c9a86a', blurb: BLURBS[fac],
      hero: { name: f.hero.name, cost: f.hero.cost || 2, desc: f.hero.desc } };
    merged.factions.push(fac);
  });
}

function mergeCards(key, mod) {
  (mod.CARDS || []).forEach(function (c) {
    if (DATA.bySlug[c.slug]) { merged.skipped.push(c.slug); return; }
    var card = Object.assign({}, c, { phase1: key });
    DATA.CARDS.push(card);
    DATA.bySlug[card.slug] = card;
    modelOwner[card.slug] = key;
    merged.cards++;
  });
}

// Exact fusion recipes: Greek thematic six (cards.js FUSIONS values) + every
// module recipe. Engine: exact recipe wins when ingredients match AND the
// combined-cost gate (recipe minCombinedCost, and >=4 overall) is met.
var GREEK_RECIPES = [
  { id: 'griffin-badai', recipe: ['pegasus', 'sprite-petir'], minCombinedCost: 4, energyCost: 1 },
  { id: 'ksatria-eclipse', recipe: ['achilles', 'charon'], minCombinedCost: 5, energyCost: 1 },
  { id: 'leviathan-es', recipe: ['hippocampus', 'kepiting-karang'], minCombinedCost: 5, energyCost: 1 },
  { id: 'naga-aether', recipe: ['pegasus', 'scylla'], minCombinedCost: 6, energyCost: 1 },
  { id: 'hydra-api', recipe: ['minotaur-muda', 'phoenix'], minCombinedCost: 6, energyCost: 1 },
  { id: 'titan-aether', recipe: ['hercules', 'charybdis'], minCombinedCost: 8, energyCost: 1 }
];
function mergeRecipes() {
  var seen = {}, out = [];
  var add = function (r) {
    if (!r || !r.id || !Array.isArray(r.recipe) || r.recipe.length !== 2) return;
    var k = r.id + '|' + r.recipe.slice().sort().join('+');
    if (seen[k]) return; seen[k] = 1;
    out.push({ id: r.id, recipe: r.recipe.slice(),
      minCombinedCost: r.minCombinedCost || 4, energyCost: r.energyCost || 1 });
  };
  GREEK_RECIPES.forEach(add);
  Object.keys(MODULES).forEach(function (key) {
    ((MODULES[key] || {}).FUSIONS || []).forEach(add);
  });
  DATA.FUSIONS = out;
  merged.recipes = out.length;
}

Object.keys(MODULES).forEach(function (key) {
  var mod = MODULES[key];
  if (!mod) { merged.skipped.push('module:' + key); return; }
  mergeFactions(key, mod);
  mergeCards(key, mod);
});
mergeRecipes();
DATA.ALLIES = Object.assign({}, DATA.ALLIES || {}, ALLIES);

var api = {
  merged: merged,
  ALLIES: ALLIES,
  MODULES: MODULES,
  modelOwner: modelOwner,
  // Delegate to the owning Phase 1 module's procedural builder.
  // Returns null for Greek/unknown slugs (caller uses models.js).
  buildModel: function (slug, THREE) {
    var key = modelOwner[slug];
    if (!key || !MODULES[key] || !MODULES[key].buildModel) return null;
    var m = MODULES[key].buildModel(slug, THREE);
    if (m && m.userData && !m.userData.slug) m.userData.slug = slug;
    return m;
  },
  validate: function () {
    var problems = [];
    var slugs = {};
    DATA.CARDS.forEach(function (c) {
      if (slugs[c.slug]) problems.push('duplicate slug ' + c.slug);
      slugs[c.slug] = 1;
      if (c.faction !== 'Fusion' && !DATA.FACTIONS[c.faction])
        problems.push(c.slug + ': unknown faction ' + c.faction);
    });
    Object.keys(DATA.FACTIONS).forEach(function (fac) {
      var pool = DATA.CARDS.filter(function (c) { return c.faction === fac; });
      if (!pool.length) problems.push(fac + ': empty pool');
      if (!DATA.FACTIONS[fac].hero) problems.push(fac + ': no hero power');
    });
    (DATA.FUSIONS || []).forEach(function (r) {
      if (!DATA.bySlug[r.id]) problems.push('recipe result missing ' + r.id);
      r.recipe.forEach(function (s) {
        if (!DATA.bySlug[s]) problems.push('recipe ingredient missing ' + s + ' -> ' + r.id);
      });
    });
    return problems;
  }
};
DATA.PHASE1 = api;
return api;
});
