// Aether Duel — cross-mythology fusion system (FUNCTION agent: FUSION).
// Companion design doc: docs/mythology-fusions.md (rules, rationale, QC).
//
// Scope: this module is DATA + pure helpers only. It does not edit the
// engine, cards.js, or the mythology catalogue modules; the coordinator
// wires it in. Ingredient ids/costs/mythologies below are copied from
// cards.js (Greek: Olympus/Sea/Underworld), myth-norse-egypt-japan.js and
// myth-celtic-meso-slavic-poly.js — validateMythologyFusions(catalogueById)
// cross-checks them when a merged catalogue is available.
//
// Balance (blueprint formula, same as cards.js):
//   value  = atk + hp * 0.8 + effectValue
//   budget = cost * 2.1 + 0.6          (cost = printed fusion cost)
//   ratio  = value / budget            must be 0.90–1.10; fusions here are
//                                      held to the stricter 0.90–1.00 so the
//                                      fusion discount is not double-counted.
// Fusion discount = ingredientCostSum - printedCost = 1 for every exact
// recipe (elemental, secret and counter alike), 0 for the generic
// elemental fallback. The player additionally pays energyCost (1; counter
// fusions formed as a reaction pay +1 more, cancelling their discount),
// so totalInvested = ingredientCostSum + energyCost = printedCost + 2.
// Honest economics: that +2 is a consolidation tax — the result's printed
// value is deliberately a little below the two ingredients' combined
// value, and what the player buys with the tax is one concentrated body,
// a freed lane slot and the fusion effect. Secret fusions are NOT given a
// bigger discount (that would make them a worse deal, not a reward);
// their reward is a larger effectValue share at the same discount.
//
// Every fusion below is an INVENTED combination of two figures from
// different mythologies, labelled as such in its epithet. No fusion claims
// to be a figure from any real tradition.

export const FUSION_CLASSES = ["elemental", "secret", "counter"];

// Lane elements (Api/Es/Badai are the three lanes) plus the two domain
// elements used only for recipe tagging. A fusion's `elements` list is
// [primary, secondary]; the primary decides its arrival colours.
export const ELEMENTS = {
  api:   { id: "api",   name: "Api",   lane: 0, color: "#ff8a3c", glow: "#ffc078" },
  es:    { id: "es",    name: "Es",    lane: 1, color: "#7fd4ff", glow: "#d8f2ff" },
  badai: { id: "badai", name: "Badai", lane: 2, color: "#b8a8ff", glow: "#e6deff" },
  tanah: { id: "tanah", name: "Tanah", lane: null, color: "#a8c86a", glow: "#e2f0c0" },
  malam: { id: "malam", name: "Malam", lane: null, color: "#8a7fd8", glow: "#cfc8ff" },
};

export const FUSION_RULES = {
  ingredientsPerFusion: 2,
  sameLaneRequired: true,
  friendlyUnitsOnly: true,        // spells/artefacts can never be ingredients
  fusionAsIngredient: false,      // no chain fusion, ever
  maxLegendaryIngredients: 1,     // no god + god
  maxCombinedIngredientCost: 10,  // elemental/counter/secret alike
  maxPrintedCost: 9,
  maxAtk: 7,
  maxHp: 9,
  maxKeywords: 2,
  energyCost: 1,
  counterReactionExtraEnergy: 1,  // forming a counter fusion on the
                                  // opponent's turn costs 2 energy total
  discountByClass: { elemental: 1, counter: 1, secret: 1, generic: 0 },
  ratioBand: [0.90, 1.10],        // blueprint band for every card
  fusionRatioCap: 1.00,           // stricter cap for fusions (anti-dominant)
  genericFallbackRatioCap: 0.95,  // generic elemental results are weaker
  oncePerPlayerPerTurn: true,
  maxFusionsPerLane: 1,
  maxFusionsPerPlayerOnBoard: 2,
  entersExhausted: true,          // cannot attack the turn it forms
  // If both ingredients are below half HP, the result enters at half its
  // printed HP (rounded up) — fusion is not a free heal for two dying units.
  woundedPairHpFraction: 0.5,
  ingredientsRemovedFromGame: true, // not in the graveyard: no separate
                                    // revive; a split counter returns them
                                    // at 1 HP, exhausted (see doc §6)
  buffsAndShieldsLost: true,
};

// Existing fusion ids (cards.js + the two mythology modules). Used by the
// validator to prove no new fusion uses a fusion as an ingredient and no
// new id collides with the shipped pool.
export const EXISTING_FUSION_IDS = [
  "griffin-badai", "ksatria-eclipse", "leviathan-es", "naga-aether",
  "hydra-api", "titan-aether",
  "rusa-badai", "ratu-gagak-eclipse", "singa-bersayap-aether",
  "raja-sungai-bintang", "beruang-badai", "phoenix-burung-api",
  "taniwha-kraken", "pelayar-lava",
];

// [id, name, class, elements, rarity, cost, atk, hp, effectValue,
//  effect, fx, keywords, model, counterTargetOrHint,
//  [ingredientId, mythology, ingredientCost] x2, flavour]
// fx keys reuse the engine vocabulary from cards.js wherever possible; the
// single new key is "splitFusion" (counter-fusion vs fusion), flagged in
// the doc as the one engine hook this set needs. Counter bonuses are priced
// inside effectValue for the BASE effect, so a card stays balanced even
// before the engine implements its counterTarget rider.
const RAW = [
  // ---- Elemental (12): ingredients share an element across mythologies ----
  ["rubah-panah-api", "Rubah Panah Api", "elemental", ["api", "malam"], "Epic", 5, 4, 5, 2.2,
    "Panah api: bakar 1", "burn", ["poison"], "fire-fox-archer", null,
    [["kitsune", "Japanese", 3], ["pemanah-api", "Greek", 3]],
    "Ilusi mengangkat busur. Api yang melepaskan panahnya."],
  ["kuda-sungai-kabut", "Kuda Sungai Kabut", "elemental", ["es", "tanah"], "Rare", 3, 3, 3, 1.0,
    "Arus: pindah jalur sekali", "moveOnce", ["move"], "mist-river-horse", null,
    [["kelpie", "Celtic", 2], ["kappa", "Japanese", 2]],
    "Dua penjaga sungai sepakat: kabut adalah jalan pulang."],
  ["serigala-gerbang-es", "Serigala Gerbang Es", "elemental", ["es", "malam"], "Epic", 5, 4, 5, 2.2,
    "Lacak: serang unit terlemah", "huntWeak", ["hunt"], "ice-gate-wolf", null,
    [["fenrir", "Norse", 4], ["anjing-kubur", "Greek", 2]],
    "Rantai es tidak menahannya. Rantai es adalah giginya."],
  ["gadis-arus-nil", "Gadis Arus Nil", "elemental", ["es", "tanah"], "Rare", 3, 2, 4, 1.2,
    "Sembuhkan kristal 2", "healCrystal", ["heal"], "nile-rusalka", null,
    [["rusalka", "Slavic", 2], ["pendeta-nil", "Egyptian", 2]],
    "Sungai yang jauh tetap mengenal lagu sungai yang lain."],
  ["penjaga-gerbang-samurai", "Penjaga Gerbang Samurai", "elemental", ["tanah", "malam"], "Rare", 3, 3, 3, 1.0,
    "Perisai: -1 damage pertama", "shield", ["shield"], "lamassu-samurai", null,
    [["lamassu-muda", "Mesopotamian", 2], ["roh-samurai", "Japanese", 2]],
    "Gerbang ini dijaga dua sumpah dari dua zaman."],
  ["burung-perapian-malam", "Burung Perapian Malam", "elemental", ["api", "malam"], "Rare", 3, 3, 2, 1.8,
    "Hisap: sembuh sebesar damage", "lifesteal", ["lifesteal", "heal"], "hearth-night-owl", null,
    [["domovoi", "Slavic", 1], ["strix", "Greek", 3]],
    "Api perapian kecil, sayap malam besar. Jangan remehkan keduanya."],
  ["sayap-angin-barat", "Sayap Angin Barat", "elemental", ["badai", "malam"], "Legendary", 7, 5, 7, 3.4,
    "Terbang: lewati unit darat", "flying", ["flying"], "west-wind-harpy", null,
    [["pazuzu", "Mesopotamian", 5], ["harpy", "Greek", 3]],
    "Angin barat membawa bau busuk sebelum membawa badai."],
  ["buaya-penjaga-sungai", "Buaya Penjaga Sungai", "elemental", ["es", "tanah"], "Legendary", 9, 7, 9, 3.4,
    "Perisai: -1 damage pertama", "shield", ["shield"], "sobek-taniwha", null,
    [["sobek", "Egyptian", 6], ["taniwha", "Polynesian", 4]],
    "Dua sungai, dua penjaga, satu rahang yang tidak membuka dua kali."],
  ["kucing-perapian-surya", "Kucing Perapian Surya", "elemental", ["api", "tanah"], "Epic", 5, 4, 5, 2.2,
    "Perisai: -1 damage pertama", "shield", ["shield"], "solar-hearth-cat", null,
    [["bastet", "Egyptian", 5], ["domovoi", "Slavic", 1]],
    "Ia tidur di perapian dan bangun sebagai matahari kecil."],
  ["penjaga-tanduk-hutan", "Penjaga Tanduk Hutan", "elemental", ["tanah", "api"], "Epic", 6, 5, 6, 2.4,
    "Amuk: +1 ATK saat terluka", "enrage", ["enrage", "buff"], "forest-horn-warden", null,
    [["leshy", "Slavic", 3], ["minotaur-muda", "Greek", 4]],
    "Hutan memberinya tanduk. Labirin memberinya arah."],
  ["kuda-penjaga-arus", "Kuda Penjaga Arus", "elemental", ["es", "badai"], "Epic", 6, 5, 6, 2.2,
    "Arus: pindah jalur sekali", "moveOnce", ["move"], "current-warden-horse", null,
    [["hippocampus", "Greek", 3], ["taniwha", "Polynesian", 4]],
    "Ombak pecah di tempat ia sudah menunggu sejak kemarin."],
  ["pemilih-genderang-badai", "Pemilih Genderang Badai", "elemental", ["badai", "api"], "Legendary", 7, 5, 7, 3.4,
    "Terbang + petir 1", "griffin", ["flying"], "storm-drum-valkyrie", null,
    [["raijin", "Japanese", 6], ["valkyrie", "Norse", 2]],
    "Genderang dipukul sekali. Yang gugur dipilih sebelum guntur tiba."],

  // ---- Secret (9): exact pair only, never generic, effect-led ----
  ["phoenix-ratapan", "Phoenix Ratapan", "secret", ["api", "malam"], "Legendary", 8, 6, 7, 4.4,
    "Bangkit sekali dengan 3 HP", "revive3", ["revive", "flying"], "wailing-phoenix", "Api yang menolak padam bertemu suara yang mengumumkan kematian.",
    [["phoenix", "Greek", 6], ["banshee", "Celtic", 3]],
    "Ratapannya bukan untuk yang mati. Ratapannya untuk api yang kembali."],
  ["tatapan-sungai-batu", "Tatapan Sungai Batu", "secret", ["es", "malam"], "Legendary", 8, 5, 7, 5.4,
    "Tatapan: bekukan 1 unit", "freeze1", ["freeze"], "stone-river-gaze", "Yang menatap dari sungai bertemu yang mengubah tatapan jadi batu.",
    [["medusa", "Greek", 7], ["rusalka", "Slavic", 2]],
    "Air sungai berhenti mengalir. Patung di tepinya dulu berenang."],
  ["penimbang-lentera", "Penimbang Lentera", "secret", ["malam", "tanah"], "Legendary", 7, 5, 6, 4.2,
    "Antar jiwa: bangkitkan unit murah", "reviveCheap", ["revive"], "lantern-weigher", "Lentera yang tersesat ditimbang oleh penimbang jiwa.",
    [["anubis", "Egyptian", 7], ["roh-pengembara", "Greek", 1]],
    "Satu lentera kecil cukup untuk menimbang satu jiwa yang hilang."],
  ["raja-hutan-tanduk", "Raja Hutan Tanduk", "secret", ["tanah", "malam"], "Legendary", 9, 6, 9, 4.4,
    "Strategi: unit segaris +1 ATK", "laneAura", ["buff"], "antler-forest-king", "Dua tuan hutan dari dua benua mengakui satu takhta.",
    [["cernunnos", "Celtic", 7], ["leshy", "Slavic", 3]],
    "Pohon-pohon menunduk. Bukan karena angin."],
  ["dua-pahlawan-liar", "Dua Pahlawan Liar", "secret", ["tanah", "api"], "Legendary", 8, 7, 7, 3.6,
    "Amuk: +1 ATK saat terluka", "enrage", ["enrage", "buff"], "two-wild-heroes", "Manusia liar dari tanah liat bertemu anjing perang yang mengamuk.",
    [["enkidu", "Mesopotamian", 4], ["cu-chulainn", "Celtic", 5]],
    "Dua legenda mengamuk dalam satu tubuh. Arena terasa sempit."],
  ["penguasa-uap-lava", "Penguasa Uap Lava", "secret", ["api", "es"], "Legendary", 8, 6, 7, 4.4,
    "Panah api: bakar 1", "burn", ["poison"], "lava-steam-ruler", "Lava bertemu sungai: yang lahir adalah uap yang berkuasa.",
    [["pele", "Polynesian", 7], ["kappa", "Japanese", 2]],
    "Sungai mendidih dengan sopan. Lava menjawab dengan hormat."],
  ["dua-pemilih-gugur", "Dua Pemilih Gugur", "secret", ["malam", "badai"], "Legendary", 8, 6, 6, 5.2,
    "Lacak: serang unit terlemah", "huntWeak", ["hunt", "flying"], "two-choosers-of-slain", "Gagak perang dan pemilih yang gugur terbang dalam satu sayap.",
    [["morrigan", "Celtic", 7], ["valkyrie", "Norse", 2]],
    "Dua pemilih, satu daftar nama. Tidak ada nama yang terlewat."],
  ["bintang-nyanyian-fajar", "Bintang Nyanyian Fajar", "secret", ["badai", "es"], "Legendary", 9, 5, 8, 6.2,
    "Nyanyian: musuh segaris -1 ATK", "sirenAura", ["buff"], "dawn-song-star", "Bintang fajar menyanyikan lagu yang menenggelamkan kapten.",
    [["ishtar", "Mesopotamian", 7], ["siren", "Greek", 3]],
    "Fajar datang bernyanyi. Kapal-kapal lupa arah pulang."],
  ["dua-penipu-ilusi", "Dua Penipu Ilusi", "secret", ["malam", "api"], "Legendary", 7, 5, 6, 4.2,
    "Ilusi: musuh segaris -1 ATK", "sirenAura", ["buff"], "two-trickster-illusion", "Penipu ulung dan rubah berekor tiga saling menipu sampai menyatu.",
    [["loki", "Norse", 5], ["kitsune", "Japanese", 3]],
    "Yang kamu lihat bukan dia. Yang dia lihat juga bukan kamu."],

  // ---- Counter (9): opposing domains; effect answers one strategy ----
  ["penjaga-sayap-teka-teki", "Penjaga Sayap Teka-Teki", "counter", ["tanah", "badai"], "Epic", 6, 4, 7, 2.6,
    "Tentakel: kunci 2 unit musuh", "root2", ["root"], "riddle-wing-warden", "flying",
    [["sphinx", "Egyptian", 4], ["harpy", "Greek", 3]],
    "Sayap boleh terbang. Teka-teki membuatnya mendarat."],
  ["pelahap-gerbang", "Pelahap Gerbang", "counter", ["malam", "tanah"], "Legendary", 7, 5, 7, 3.4,
    "Sentuhan maut: bunuh unit HP<=2", "execute", ["execute", "hunt"], "gate-devourer", "revive",
    [["ammit", "Egyptian", 6], ["anjing-kubur", "Greek", 2]],
    "Yang bangkit lemah tidak sempat bangkit dua kali."],
  ["raksasa-serigala-amuk", "Raksasa Serigala Amuk", "counter", ["es", "api"], "Legendary", 9, 7, 8, 4.2,
    "Amuk: +1 ATK saat terluka", "enrage", ["enrage", "spell-immune"], "ogre-wolf-rampage", "freeze",
    [["oni", "Japanese", 6], ["fenrir", "Norse", 4]],
    "Es membekukan rantai. Amuk mematahkan esnya."],
  ["ratapan-strategi", "Ratapan Strategi", "counter", ["malam", "badai"], "Legendary", 7, 4, 7, 4.6,
    "Nyanyian: musuh segaris -1 ATK", "sirenAura", ["buff"], "strategy-wail", "buff",
    [["banshee", "Celtic", 3], ["athena", "Greek", 5]],
    "Strategi terbaik pun runtuh saat kematian ikut bernyanyi."],
  ["penjaga-tatapan-batu", "Penjaga Tatapan Batu", "counter", ["tanah", "malam"], "Legendary", 7, 5, 6, 4.2,
    "Perisai gerhana: kebal spell", "spellImmune", ["shield", "spell-immune"], "stone-gaze-warden", "spell",
    [["sphinx", "Egyptian", 4], ["gorgon-muda", "Greek", 4]],
    "Spell menatapnya. Spell yang menjadi batu."],
  ["penyeberang-tipu-daya", "Penyeberang Tipu Daya", "counter", ["malam", "es"], "Legendary", 9, 7, 9, 3.4,
    "Pisahkan fusion musuh segaris kembali jadi bahannya (1 HP, lelah)", "splitFusion", ["pull"], "trickster-ferryman", "fusion",
    [["loki", "Norse", 5], ["charon", "Greek", 5]],
    "Satu koin untuk menyeberang. Dua tubuh untuk kembali."],
  ["benteng-sayap-karang", "Benteng Sayap Karang", "counter", ["es", "badai"], "Epic", 6, 3, 8, 2.8,
    "Perisai: -1 damage pertama", "shield", ["shield"], "reef-wing-bastion", "crystal-damage",
    [["kepiting-karang", "Greek", 2], ["tengu", "Japanese", 5]],
    "Sayap gunung di atas benteng karang: kristal di belakangnya aman."],
  ["angin-hisap-malam", "Angin Hisap Malam", "counter", ["badai", "malam"], "Legendary", 7, 5, 6, 4.2,
    "Sentuhan maut: bunuh unit HP<=2", "execute", ["execute", "flying"], "night-drain-wind", "lifesteal",
    [["pazuzu", "Mesopotamian", 5], ["strix", "Greek", 3]],
    "Ia menghisap yang menghisap. Malam tetap yang menang."],
  ["manusia-liar-selat", "Manusia Liar Selat", "counter", ["es", "tanah"], "Legendary", 9, 7, 8, 4.2,
    "Kepala banyak: serang 2 target", "multi2", ["multi-attack"], "strait-wild-man", "multi-attack",
    [["enkidu", "Mesopotamian", 4], ["scylla", "Greek", 6]],
    "Selat ini sekarang membayar dengan dua kepala sekaligus."],
];

export const MYTHOLOGY_FUSIONS = RAW.map(
  ([id, name, fusionClass, elements, rarity, cost, atk, hp, effectValue,
    effect, fx, keywords, model, note, ingredients, flavour]) => {
    const ingredientCost = ingredients[0][2] + ingredients[1][2];
    return {
      id, slug: id, name,
      epithet: `Fusion ${ingredients[0][1]} × ${ingredients[1][1]} (ciptaan)`,
      faction: "Fusion", rarity, type: "Fusion",
      fusionClass, elements,
      mythologies: [ingredients[0][1], ingredients[1][1]],
      recipe: [ingredients[0][0], ingredients[1][0]],
      ingredients: ingredients.map(([iid, mythology, icost]) =>
        ({ id: iid, mythology, cost: icost })),
      ingredientCost,
      discount: ingredientCost - cost,
      energyCost: FUSION_RULES.energyCost,
      totalInvested: ingredientCost + FUSION_RULES.energyCost,
      cost, atk, hp, effect, effectValue, fx, keywords, model, flavour,
      // secret: discovery hint (shown in the album, never the pair itself)
      // counter: the strategy/keyword this fusion answers
      hint: fusionClass === "secret" ? note : null,
      counterTarget: fusionClass === "counter" ? note : null,
      art: `assets/art/${id}.jpg`, cardArt: `assets/cards/${id}.jpg`,
      artFocus: { x: 0.5, y: 0.42 },
      legendaryArrival: true, // every fusion gets the cinematic arrival
    };
  },
);

export const fusionById = Object.fromEntries(
  MYTHOLOGY_FUSIONS.map((c) => [c.id, c]));

// ---- balance helpers (identical formula to cards.js) ----
export const cardValue = (c) => c.atk + c.hp * 0.8 + c.effectValue;
export const cardBudget = (c) => c.cost * 2.1 + 0.6;
export const balanceRatio = (c) => cardValue(c) / cardBudget(c);

// Generic elemental fallback: any two friendly units in one lane that share
// an element tag may form an ELEMENTAL fusion whose printed cost does not
// exceed their combined cost (discount 0) and whose ratio is <= 0.95.
// Secret and counter fusions are exact-recipe only — generic play can never
// produce them, so a pure-faction deck is never locked out of fusion but
// also never lucks into a secret. Returns the eligible fusion cards.
export function genericElementalOptions(unitA, unitB, elementTags) {
  const shared = (elementTags[unitA.id] || []).filter(
    (e) => (elementTags[unitB.id] || []).includes(e));
  if (!shared.length) return [];
  // An exact-recipe pair forms its named fusion, never a generic result.
  const pair = [unitA.id, unitB.id].sort().join("+");
  if (MYTHOLOGY_FUSIONS.some((f) => [...f.recipe].sort().join("+") === pair))
    return [];
  const combined = unitA.cost + unitB.cost;
  const eligible = MYTHOLOGY_FUSIONS.filter((f) =>
    f.fusionClass === "elemental" &&
    shared.includes(f.elements[0]) && // primary element only: a flying
    // pair must never generic-fuse into a sea creature via a secondary tag
    f.cost <= combined &&
    balanceRatio(f) <= FUSION_RULES.genericFallbackRatioCap);
  if (!eligible.length) return [];
  // Exactly ONE generic result, never a menu: choosing the best effect for
  // the situation is unpriced power. Deterministic pick: highest printed
  // cost, then lowest ratio.
  eligible.sort((a, b) => b.cost - a.cost || balanceRatio(a) - balanceRatio(b));
  return [eligible[0]];
}

// Pure legality predicate for the engine/AI/UI to share. `ctx`:
// { fusion, unitA, unitB, energy, fusionsThisTurn, fusionsInLane,
//   fusionsOnBoard, reaction } where unitA/unitB are board units carrying
// at least { id, type, lane, side, hp, maxHp, rarity } and the caller has
// already established both belong to the acting player.
// Returns { ok, why, energyCost, entersHp } — never mutates anything.
export function fusionLegality(ctx) {
  const { fusion, unitA, unitB } = ctx;
  const R = FUSION_RULES;
  const no = (why) => ({ ok: false, why, energyCost: 0, entersHp: 0 });
  if (!fusion || fusion.type !== "Fusion") return no("bukan kartu fusion");
  if (!unitA || !unitB || unitA === unitB) return no("butuh dua unit berbeda");
  if (unitA.type !== "Unit" || unitB.type !== "Unit")
    return no("bahan harus unit (bukan spell/artefak/fusion)");
  if (unitA.lane !== unitB.lane) return no("bahan harus segaris");
  const pair = [unitA.id, unitB.id].sort().join("+");
  const recipe = [...fusion.recipe].sort().join("+");
  const exact = pair === recipe;
  // An exact-recipe pair must form ITS fusion: no shopping the generic
  // pool with a pair that already has a named result.
  if (!exact && MYTHOLOGY_FUSIONS.some(
        (f) => [...f.recipe].sort().join("+") === pair))
    return no("pasangan resep persis harus jadi fusion resepnya");
  if (!exact && fusion.fusionClass !== "elemental")
    return no("fusion secret/counter hanya dari resep persis");
  if (!exact && fusion.cost > unitA.cost + unitB.cost)
    return no("fusion generik: biaya cetak melebihi gabungan bahan");
  const legendaries = [unitA, unitB].filter((u) => u.rarity === "Legendary").length;
  if (legendaries > R.maxLegendaryIngredients)
    return no("maksimal satu bahan legendaris");
  if (unitA.cost + unitB.cost > R.maxCombinedIngredientCost)
    return no("gabungan biaya bahan melebihi batas");
  if (ctx.fusionsThisTurn >= 1 && R.oncePerPlayerPerTurn)
    return no("sudah fusion giliran ini");
  if (ctx.fusionsInLane >= R.maxFusionsPerLane)
    return no("jalur ini sudah punya fusion");
  if (ctx.fusionsOnBoard >= R.maxFusionsPerPlayerOnBoard)
    return no("papan sudah punya dua fusion");
  const energyCost = R.energyCost +
    (ctx.reaction && fusion.fusionClass === "counter"
      ? R.counterReactionExtraEnergy : 0);
  if (ctx.reaction && fusion.fusionClass !== "counter")
    return no("hanya fusion counter yang bisa dibentuk sebagai reaksi");
  if ((ctx.energy ?? 0) < energyCost) return no("energi tidak cukup");
  const bothWounded = unitA.hp * 2 < unitA.maxHp && unitB.hp * 2 < unitB.maxHp;
  const entersHp = bothWounded
    ? Math.ceil(fusion.hp * R.woundedPairHpFraction)
    : fusion.hp;
  return { ok: true, why: exact ? "resep persis" : "elemental generik",
           energyCost, entersHp };
}

// Arrival animation spec (see doc §7 for the full storyboard). Durations
// are milliseconds from the moment the player confirms the fusion; the
// whole sequence is skippable and never blocks input longer than `lockMs`.
export const FUSION_ARRIVAL = {
  totalMs: 2400,
  lockMs: 900,            // input locked only until the burst; rest is cosmetic
  skippableAfterMs: 400,  // tap/click/key skips to the landed state
  reducedMotionMs: 600,   // crossfade + name banner, no camera move/shake
  phases: [
    { name: "converge", fromMs: 0,    toMs: 650,
      what: "Both ingredient cards lift, tilt toward each other and orbit " +
            "the lane slot; element-coloured trails (primary/secondary) " +
            "spiral inward. Ingredient 3D forms shrink into their cards." },
    { name: "merge",    fromMs: 650,  toMs: 1050,
      what: "Cards spin together into one vertical fusion card, back " +
            "facing camera; aether ring contracts; rising two-note chime " +
            "(one note per mythology voice profile)." },
    { name: "burst",    fromMs: 1050, toMs: 1400,
      what: "Aether burst in primary element colour, camera push-in " +
            "(fov -6deg) + small shake (0.15 units, 180ms); card flips; " +
            "name banner + recipe icons (ingredient portraits + myth " +
            "sigils) readable for the rest of the sequence." },
    { name: "emerge",   fromMs: 1400, toMs: 2050,
      what: "3D form emerges from the card at cinematic scale (1.6x, as " +
            "emergenceFor in cards.js): head/wings/tail first, landing " +
            "with contact shadow + dust ring in the lane slot." },
    { name: "settle",   fromMs: 2050, toMs: 2400,
      what: "Idle breathing/sway begins, particles thin out, camera " +
            "returns; exhausted marker (dimmed base ring) shows it " +
            "cannot attack this turn." },
  ],
  perClass: {
    elemental: { ring: "single element ring", banner: "element colour",
                 extra: "lane element icon pulses once" },
    secret:    { ring: "double ring, second ring counter-rotates",
                 banner: "gold trim + 'Fusion Rahasia' tag",
                 extra: "first discovery only: album toast + hint retired" },
    counter:   { ring: "ring breaks outward toward the countered lane",
                 banner: "counter icon (crossed keyword glyph)",
                 extra: "reaction formation: banner reads 'Counter!'" },
  },
  caps: { particles: 220, shakeUnits: 0.15, cameraFovDeltaDeg: -6 },
};

// Self-validation. Pass a merged catalogue byId (optional) to also verify
// every ingredient id/cost/mythology against the real catalogue; without
// it, internal consistency is still fully checked. Returns [] when clean.
export function validateMythologyFusions(catalogueById = null) {
  const problems = [];
  const R = FUSION_RULES;
  const counts = { elemental: 0, secret: 0, counter: 0 };
  const ingredientUse = {};
  const ids = new Set();
  for (const f of MYTHOLOGY_FUSIONS) {
    if (ids.has(f.id)) problems.push(`duplicate id ${f.id}`);
    ids.add(f.id);
    if (EXISTING_FUSION_IDS.includes(f.id))
      problems.push(`${f.id}: collides with existing fusion pool`);
    if (!FUSION_CLASSES.includes(f.fusionClass))
      problems.push(`${f.id}: bad class ${f.fusionClass}`);
    else counts[f.fusionClass]++;
    if (f.mythologies[0] === f.mythologies[1])
      problems.push(`${f.id}: not cross-mythology (${f.mythologies[0]})`);
    if (f.recipe.length !== 2 || f.recipe[0] === f.recipe[1])
      problems.push(`${f.id}: recipe must be two distinct units`);
    for (const ing of f.ingredients) {
      ingredientUse[ing.id] = (ingredientUse[ing.id] || 0) + 1;
      if (EXISTING_FUSION_IDS.includes(ing.id) || fusionById[ing.id])
        problems.push(`${f.id}: ingredient ${ing.id} is a fusion (chain)`);
      if (catalogueById) {
        const real = catalogueById[ing.id];
        if (!real) problems.push(`${f.id}: unknown ingredient ${ing.id}`);
        else {
          if (real.type !== "Unit")
            problems.push(`${f.id}: ingredient ${ing.id} is ${real.type}`);
          if (real.cost !== ing.cost)
            problems.push(`${f.id}: ingredient ${ing.id} cost ${ing.cost} != catalogue ${real.cost}`);
        }
      }
    }
    const wantDiscount = R.discountByClass[f.fusionClass];
    if (f.discount !== wantDiscount)
      problems.push(`${f.id}: discount ${f.discount} != ${wantDiscount} for ${f.fusionClass}`);
    if (f.ingredientCost > R.maxCombinedIngredientCost)
      problems.push(`${f.id}: combined ingredient cost ${f.ingredientCost} > cap`);
    if (f.cost > R.maxPrintedCost || f.atk > R.maxAtk || f.hp > R.maxHp)
      problems.push(`${f.id}: printed stats over cap`);
    if (f.keywords.length > R.maxKeywords)
      problems.push(`${f.id}: too many keywords`);
    const ratio = balanceRatio(f);
    if (ratio < R.ratioBand[0] || ratio > R.ratioBand[1])
      problems.push(`${f.id}: ratio ${ratio.toFixed(3)} outside 0.90-1.10`);
    if (ratio > R.fusionRatioCap)
      problems.push(`${f.id}: ratio ${ratio.toFixed(3)} over fusion cap 1.00`);
    if (f.fusionClass === "secret" && !f.hint)
      problems.push(`${f.id}: secret without discovery hint`);
    if (f.fusionClass === "counter" && !f.counterTarget)
      problems.push(`${f.id}: counter without counterTarget`);
    for (const e of f.elements)
      if (!ELEMENTS[e]) problems.push(`${f.id}: unknown element ${e}`);
  }
  if (MYTHOLOGY_FUSIONS.length !== 30)
    problems.push(`expected 30 fusions, got ${MYTHOLOGY_FUSIONS.length}`);
  if (counts.elemental !== 12 || counts.secret !== 9 || counts.counter !== 9)
    problems.push(`class counts ${JSON.stringify(counts)} != 12/9/9`);
  for (const [id, n] of Object.entries(ingredientUse))
    if (n > 2) problems.push(`ingredient ${id} used ${n} times (cap 2)`);
  return problems;
}

export default MYTHOLOGY_FUSIONS;
