// Aether Duel — canonical card catalogue (Agent 1: catalogue + balance + art).
// ES module: loadable in browser (<script type="module">) and Node (import).
// Stats/effect text/fx keys are identical to catalogue.py + game/src/data.js
// (engine compatibility); this module adds keywords, effectValue, art paths,
// artFocus (crop focal point), model key for the 3D emergence builder,
// flavour text, and fusion recipes. It does not replace data.js by itself —
// the coordinator wires the import.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card's ratio value/budget is inside 0.90–1.10 (see
// docs/catalogue-balance.md). Helpers below recompute it, never hardcode.
//
// Art: `art` = raw painted panel (flat 2D, no baked text), `cardArt` =
// pre-composed framed card. Raw panels are tall; when the UI crops `art`
// into the card window it MUST use artFocus as object-position /
// background-position, otherwise mid-frame subjects (crab, dragon, griffin,
// fisher, nereid, scylla…) get chopped by a top-biased default crop.
//
// Model: `model` is the 3D archetype key for Agent 2. The emerged form must
// match the artwork (same creature, pose language, colours, weapon/armour);
// rarity only scales size/drama (see emergenceFor).

export const FACTIONS = ["Olympus", "Sea", "Underworld", "Fusion"];
export const RARITIES = ["Common", "Rare", "Epic", "Legendary"];
export const TYPES = ["Unit", "Spell", "Artefact", "Fusion"];

// Controlled keyword vocabulary. "poison" is the damage-over-time family
// (burn counts); "buff" covers auras/stat gains; engine fx keys stay the
// source of truth for exact behaviour.
export const KEYWORDS = [
  "shield", "poison", "double", "revive", "buff", "flying", "freeze",
  "lifesteal", "execute", "heal", "draw", "root", "pull", "move",
  "multi-attack", "spell-immune", "hunt", "enrage", "crystal-damage",
];

const art = (id) => `assets/art/${id}.jpg`;
const cardArt = (id) => `assets/cards/${id}.jpg`;

// [id, name, epithet, faction, rarity, type, cost, atk, hp, effectValue,
//  effect, fx, keywords, model, artFocusY, flavour]
const RAW = [
  // ---- Olympus (12) ----
  ["sprite-petir", "Sprite Petir", "Percik Langit", "Olympus", "Common", "Unit", 1, 1, 2, 0.2,
    "Serangan pertama +1 damage", "firstStrike", ["buff"], "lightning-sprite", 0.52,
    "Ia lahir dari sambaran pertama dan tidak pernah menunggu sambaran kedua."],
  ["prajurit-perunggu", "Prajurit Perunggu", "Tombak Olympus", "Olympus", "Common", "Unit", 2, 2, 3, 0.6,
    "Perisai: -1 damage pertama", "shield", ["shield"], "bronze-hoplite", 0.30,
    "Perunggu boleh penyok, barisannya tidak."],
  ["pemanah-api", "Pemanah Api", "Panah Pertama", "Olympus", "Rare", "Unit", 3, 3, 3, 1.0,
    "Panah api: bakar 1", "burn", ["poison"], "fire-archer", 0.35,
    "Satu panah untuk peringatan. Panah berikutnya tidak pakai peringatan."],
  ["pegasus", "Pegasus", "Sayap Fajar", "Olympus", "Rare", "Unit", 3, 2, 4, 1.2,
    "Terbang: lewati unit darat", "flying", ["flying"], "winged-horse", 0.35,
    "Dinding kota tidak pernah jadi masalah baginya."],
  ["minotaur-muda", "Minotaur Muda", "Tanduk Muda", "Olympus", "Rare", "Unit", 4, 4, 4, 1.2,
    "Amuk: +1 ATK saat terluka", "enrage", ["enrage", "buff"], "minotaur", 0.35,
    "Semakin berdarah, semakin jujur tanduknya."],
  ["hercules", "Hercules", "Anak Zeus", "Olympus", "Epic", "Unit", 6, 5, 7, 1.6,
    "Kuat: damage ke kristal +2", "crystalBonus", ["crystal-damage"], "lion-cloak-hero", 0.35,
    "Dua belas tugas selesai. Ini tugas ketiga belas."],
  ["achilles", "Achilles", "Tumit Terkenal", "Olympus", "Epic", "Unit", 5, 5, 4, 2.0,
    "Serangan ganda sekali", "doubleOnce", ["double"], "bronze-hero", 0.35,
    "Semua orang tahu kelemahannya. Sedikit yang sempat mencapainya."],
  ["athena", "Athena", "Dewi Strategi", "Olympus", "Epic", "Unit", 5, 4, 5, 2.0,
    "Strategi: unit segaris +1 ATK", "laneAura", ["buff"], "athena-owl", 0.30,
    "Ia sudah memenangkan perang ini kemarin. Hari ini hanya formalitas."],
  ["phoenix", "Phoenix", "Api Abadi", "Olympus", "Legendary", "Unit", 6, 4, 4, 5.2,
    "Bangkit sekali dengan 3 HP", "revive3", ["revive"], "phoenix", 0.42,
    "Abu bukan akhir. Abu adalah janji."],
  ["zeus", "Zeus", "Raja Petir", "Olympus", "Legendary", "Unit", 8, 6, 7, 4.6,
    "Petir: 3 damage ke satu jalur", "zeusLane", ["poison"], "zeus-lightning", 0.35,
    "Langit tidak berunding. Langit memutuskan."],
  ["petir-olympus", "Petir Olympus", "Sambaran Langit", "Olympus", "Rare", "Spell", 3, 0, 0, 7.0,
    "3 damage ke satu unit", "spellBolt", [], "spell-lightning", 0.45,
    "Guntur hanya bunyi penyesalan yang terlambat."],
  ["aegis", "Aegis", "Perisai Athena", "Olympus", "Epic", "Artefact", 4, 0, 0, 8.5,
    "Unitmu -1 damage diterima", "artAegis", ["shield"], "artefact-shield", 0.45,
    "Di balik perisai ini, keberanian jadi masuk akal."],

  // ---- Sea (12) ----
  ["nelayan-tombak", "Nelayan Tombak", "Pemburu Arus", "Sea", "Common", "Unit", 2, 2, 3, 0.6,
    "+1 ATK di jalur Es", "esBonus", ["buff"], "spear-fisher", 0.42,
    "Ia membaca arus seperti orang membaca wajah."],
  ["kepiting-karang", "Kepiting Karang", "Benteng Karang", "Sea", "Common", "Unit", 2, 1, 5, 0.1,
    "Cangkang: -1 damage pertama", "shield", ["shield"], "reef-crab", 0.55,
    "Pelan, keras, dan tidak pernah mundur selangkah pun."],
  ["siren", "Siren", "Suara Karang", "Sea", "Rare", "Unit", 3, 2, 3, 2.4,
    "Nyanyian: musuh segaris -1 ATK", "sirenAura", ["buff"], "siren", 0.35,
    "Lagu terakhir yang didengar banyak kapten."],
  ["hippocampus", "Hippocampus", "Kuda Laut", "Sea", "Rare", "Unit", 3, 3, 4, 0.8,
    "Arus: pindah jalur sekali", "moveOnce", ["move"], "sea-horse", 0.35,
    "Di mana ombak pecah, di situ ia sudah menunggu."],
  ["nereid", "Nereid", "Putri Ombak", "Sea", "Rare", "Unit", 3, 2, 4, 1.4,
    "Sembuhkan kristal 2", "healCrystal", ["heal"], "nereid", 0.48,
    "Laut juga tahu cara memaafkan."],
  ["scylla", "Scylla", "Teror Selat", "Sea", "Epic", "Unit", 6, 5, 6, 2.6,
    "Kepala banyak: serang 2 target", "multi2", ["multi-attack"], "scylla", 0.48,
    "Lewat selat ini, semua orang membayar. Dengan apa, terserah Scylla."],
  ["triton", "Triton", "Penjaga Kedalaman", "Sea", "Epic", "Unit", 5, 4, 5, 2.4,
    "Sangkakala: unit Laut +1 HP", "tritonBuff", ["buff"], "triton-conch", 0.40,
    "Satu tiupan, seluruh kedalaman bangun."],
  ["charybdis", "Charybdis", "Mulut Pusaran", "Sea", "Epic", "Unit", 6, 3, 7, 3.6,
    "Pusaran: tarik musuh ke jalurnya", "pull", ["pull"], "whirlpool-maw", 0.45,
    "Ia tidak mengejar. Ia membuat laut yang mengantar mangsanya."],
  ["kraken", "Kraken", "Raja Kedalaman", "Sea", "Legendary", "Unit", 8, 5, 8, 4.6,
    "Tentakel: kunci 2 unit musuh", "root2", ["root"], "kraken-tentacles", 0.45,
    "Kapal hanya terlihat besar sampai tentakel pertama muncul."],
  ["poseidon", "Poseidon", "Penguasa Laut", "Sea", "Legendary", "Unit", 8, 6, 7, 4.6,
    "Gempa laut: 2 damage semua jalur", "poseidonWave", [], "poseidon-trident", 0.32,
    "Saat trisulanya menghantam, pantai pun ikut gemetar."],
  ["gelombang-pasang", "Gelombang Pasang", "Tembok Air", "Sea", "Rare", "Spell", 4, 0, 0, 8.2,
    "2 damage + dorong mundur", "spellWave", ["pull"], "spell-wave", 0.42,
    "Air tidak perlu marah untuk menghancurkan."],
  ["trisula-poseidon", "Trisula Poseidon", "Tombak Tiga Mata", "Sea", "Epic", "Artefact", 4, 0, 0, 8.5,
    "Unit Laut +1 ATK", "artTrisula", ["buff"], "artefact-trident", 0.40,
    "Tiga mata, satu perintah: maju."],

  // ---- Underworld (13) ----
  ["roh-pengembara", "Roh Pengembara", "Lentera Hilang", "Underworld", "Common", "Unit", 1, 1, 2, 0.2,
    "Saat mati: tarik 1 kartu", "deathDraw", ["draw"], "lantern-ghost", 0.38,
    "Lenteranya masih menyala. Pemiliknya sudah lama tidak."],
  ["prajurit-tulang", "Prajurit Tulang", "Barisan Mati", "Underworld", "Common", "Unit", 2, 2, 3, 0.6,
    "Bangkit lemah sekali", "reviveWeak", ["revive"], "skeleton-warrior", 0.35,
    "Ia sudah kalah sekali. Itu tidak menghentikannya."],
  ["anjing-kubur", "Anjing Kubur", "Penjaga Makam", "Underworld", "Common", "Unit", 2, 3, 2, 0.4,
    "Lacak: serang unit terlemah", "huntWeak", ["hunt"], "grave-hound", 0.45,
    "Ia selalu tahu siapa yang paling takut."],
  ["harpy", "Harpy", "Sayap Busuk", "Underworld", "Rare", "Unit", 3, 3, 3, 1.0,
    "Terbang: lewati unit darat", "flying", ["flying", "poison"], "harpy", 0.35,
    "Bau busuknya tiba sebelum cakarnya."],
  ["gorgon-muda", "Gorgon Muda", "Rambut Ular", "Underworld", "Rare", "Unit", 4, 3, 4, 2.2,
    "Tatapan: bekukan 1 unit", "freeze1", ["freeze"], "young-gorgon", 0.35,
    "Jangan tatap balik. Serius."],
  ["strix", "Strix", "Burung Malam", "Underworld", "Rare", "Unit", 3, 2, 3, 2.4,
    "Hisap: sembuh sebesar damage", "lifesteal", ["lifesteal", "heal"], "night-owl", 0.38,
    "Malam memberinya makan. Ia membalas dengan kesetiaan."],
  ["charon", "Charon", "Penyeberang Styx", "Underworld", "Epic", "Unit", 5, 3, 6, 2.4,
    "Antar jiwa: bangkitkan unit murah", "reviveCheap", ["revive"], "charon-ferryman", 0.40,
    "Satu koin untuk menyeberang. Kadang ia memberi tumpangan pulang."],
  ["thanatos", "Thanatos", "Sayap Kematian", "Underworld", "Epic", "Unit", 6, 5, 5, 3.2,
    "Sentuhan maut: bunuh unit HP<=2", "execute", ["execute", "flying"], "thanatos-wings", 0.40,
    "Ia tidak terburu-buru. Semua orang akhirnya sampai padanya."],
  ["medusa", "Medusa", "Tatapan Batu", "Underworld", "Legendary", "Unit", 7, 4, 6, 5.2,
    "Tatapan batu: bekukan satu jalur", "freezeLane", ["freeze"], "medusa", 0.35,
    "Patung-patung di jalurnya dulu adalah para pemberani."],
  ["cerberus", "Cerberus", "Anjing Gerbang", "Underworld", "Legendary", "Unit", 7, 5, 7, 3.6,
    "Tiga kepala: serang 3 arah", "cerberus", ["multi-attack"], "cerberus", 0.38,
    "Tiga kepala, satu kesepakatan: tidak ada yang lewat."],
  ["hades", "Hades", "Raja Mati", "Underworld", "Legendary", "Unit", 8, 6, 7, 4.6,
    "Panggil jiwa: bangkitkan unit epic", "reviveEpic", ["revive"], "hades-throne", 0.40,
    "Semua kerajaan akhirnya membayar pajak ke sini."],
  ["kabut-styx", "Kabut Styx", "Napas Sungai Mati", "Underworld", "Rare", "Spell", 3, 0, 0, 7.0,
    "Musuh segaris -2 ATK 1 ronde", "spellFog", ["poison", "buff"], "spell-fog", 0.45,
    "Di dalam kabut ini, keberanian ikut menguap."],
  ["helm-hades", "Helm Hades", "Helm Tak Terlihat", "Underworld", "Epic", "Artefact", 4, 0, 0, 8.5,
    "Unitmu tak bisa ditarget spell", "artHelm", ["spell-immune", "shield"], "artefact-helm", 0.42,
    "Yang tidak terlihat tidak bisa disambar."],

  // ---- Fusion (6) — summoned by fusing 2 units in one lane, +1 energy ----
  ["griffin-badai", "Griffin Badai", "Sayap Badai", "Fusion", "Epic", "Fusion", 5, 4, 5, 2.2,
    "Terbang + petir 1", "griffin", ["flying"], "griffin", 0.45,
    "Dua makhluk, satu badai."],
  ["ksatria-eclipse", "Ksatria Eclipse", "Ksatria Gerhana", "Fusion", "Epic", "Fusion", 6, 5, 6, 2.4,
    "Perisai gerhana: kebal spell", "spellImmune", ["shield", "spell-immune"], "eclipse-knight", 0.42,
    "Ia bertarung di antara cahaya dan gelap, milik keduanya, tunduk pada tak satu pun."],
  ["leviathan-es", "Leviathan Es", "Ular Beku", "Fusion", "Epic", "Fusion", 6, 4, 7, 2.6,
    "Bekukan jalur lawan", "freezeLane", ["freeze"], "ice-leviathan", 0.40,
    "Laut membeku hanya untuk memberi jalan padanya."],
  ["naga-aether", "Naga Aether", "Fusion Legendaris", "Fusion", "Legendary", "Fusion", 7, 6, 7, 2.2,
    "Semburan aether: 2 damage segaris", "nagaBlast", [], "aether-dragon", 0.45,
    "Langit dan jurang sepakat sekali saja: lahirlah dia."],
  ["hydra-api", "Hydra Api", "Sembilan Kepala", "Fusion", "Legendary", "Fusion", 7, 5, 8, 2.8,
    "Kepala tumbuh: +1 ATK tiap terluka", "hydraGrow", ["enrage", "buff", "multi-attack"], "fire-hydra", 0.38,
    "Potong satu kepala, dua masalah baru tumbuh."],
  ["titan-aether", "Titan Aether", "Raksasa Aether", "Fusion", "Legendary", "Fusion", 9, 7, 9, 3.8,
    "Guncang arena: 2 damage semua", "titanQuake", [], "aether-titan", 0.32,
    "Arena ini dibangun di atas punggungnya. Ia baru saja bangun."],
];

export const CARDS = RAW.map(
  ([id, name, epithet, faction, rarity, type, cost, atk, hp, effectValue,
    effect, fx, keywords, model, focusY, flavour]) => ({
    id, slug: id, name, epithet, faction, rarity, type, cost, atk, hp,
    effect, effectValue, fx, keywords, model, flavour,
    art: art(id), cardArt: cardArt(id),
    artFocus: { x: 0.5, y: focusY },
    legendaryArrival: rarity === "Legendary" || type === "Fusion",
  }),
);

export const byId = Object.fromEntries(CARDS.map((c) => [c.id, c]));
export const bySlug = byId; // data.js compatibility

// Fusion recipes: the named pair is the thematic recipe. Engine fallback
// (coordinator's call): any 2 friendly units in one lane whose combined
// cost >= minCombinedCost may fuse into it for +1 energy, so faction decks
// are never hard-locked out of fusion.
export const FUSIONS = [
  { id: "griffin-badai", recipe: ["pegasus", "sprite-petir"], minCombinedCost: 4, energyCost: 1 },
  { id: "ksatria-eclipse", recipe: ["achilles", "charon"], minCombinedCost: 5, energyCost: 1 },
  { id: "leviathan-es", recipe: ["hippocampus", "kepiting-karang"], minCombinedCost: 5, energyCost: 1 },
  { id: "naga-aether", recipe: ["pegasus", "scylla"], minCombinedCost: 6, energyCost: 1 },
  { id: "hydra-api", recipe: ["minotaur-muda", "phoenix"], minCombinedCost: 6, energyCost: 1 },
  { id: "titan-aether", recipe: ["hercules", "charybdis"], minCombinedCost: 8, energyCost: 1 },
].map((f) => ({ ...f, card: byId[f.id] }));

// ---- balance helpers ----
export const cardValue = (c) => c.atk + c.hp * 0.8 + c.effectValue;
export const cardBudget = (c) => c.cost * 2.1 + 0.6;
export const balanceRatio = (c) => cardValue(c) / cardBudget(c);
export const inBand = (c, lo = 0.9, hi = 1.1) => {
  const r = balanceRatio(c);
  return r >= lo && r <= hi;
};

// ---- catalogue helpers ----
export const cardsByFaction = (faction) => CARDS.filter((c) => c.faction === faction);
export const cardsByRarity = (rarity) => CARDS.filter((c) => c.rarity === rarity);
export const cardsByType = (type) => CARDS.filter((c) => c.type === type);
export const deckPool = (faction) =>
  CARDS.filter((c) => c.faction === faction && c.type !== "Fusion");

// 3D emergence scale/drama per rarity (Agent 2): every card emerges alive;
// legendary + fusion get the special cinematic arrival.
export function emergenceFor(card) {
  if (card.type === "Fusion" || card.rarity === "Legendary")
    return { scale: 1.6, arrival: "cinematic", particles: "large", camera: "zoom-shake" };
  if (card.rarity === "Epic")
    return { scale: 1.3, arrival: "dramatic", particles: "medium", camera: "push-in" };
  if (card.rarity === "Rare")
    return { scale: 1.1, arrival: "clear", particles: "small", camera: "none" };
  return { scale: 0.85, arrival: "simple", particles: "tiny", camera: "none" };
}

export function validateCatalogue() {
  const problems = [];
  const ids = new Set();
  for (const c of CARDS) {
    if (ids.has(c.id)) problems.push(`duplicate id ${c.id}`);
    ids.add(c.id);
    if (!FACTIONS.includes(c.faction)) problems.push(`${c.id}: bad faction`);
    if (!RARITIES.includes(c.rarity)) problems.push(`${c.id}: bad rarity`);
    if (!TYPES.includes(c.type)) problems.push(`${c.id}: bad type`);
    if (!inBand(c)) problems.push(`${c.id}: ratio ${balanceRatio(c).toFixed(2)} out of band`);
    if (!c.art || !c.model || !c.flavour) problems.push(`${c.id}: missing art/model/flavour`);
    for (const k of c.keywords)
      if (!KEYWORDS.includes(k)) problems.push(`${c.id}: unknown keyword ${k}`);
  }
  for (const f of FUSIONS)
    for (const r of f.recipe)
      if (!byId[r]) problems.push(`fusion ${f.id}: unknown ingredient ${r}`);
  return problems;
}

export default CARDS;
