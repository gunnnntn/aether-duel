// Aether Duel — World Mythology Registry (51 mythologies, 408 roster cards).
// ES module: loadable in browser (<script type="module">) and Node (import).
// Gun research rule: every character MUST be researched before making.
// Each card carries a research sheet (sources, canonical appearance,
// body/head/limbs, clothing, weapons, symbols, colours, variants,
// sacred/respectful limits, must-not-change). 2D art + 3D model must match
// the sheet as exactly as possible; phase builders QA close-ups vs sheet.
// Cards marked consultation-gated must NOT be built until permission /
// consultant sign-off is recorded. This registry is a catalogue/plan,
// not finished card stats/art/models.
export const MYTHOLOGIES = [
 {
  "id": "greek",
  "name": "Greek — Olympians & Heroes",
  "region": "Greece / Aegean",
  "family": "Classical Mediterranean",
  "phase": 1,
  "cards": [
   {
    "slug": "greek-hoplite-of-the-phalanx",
    "name": "Hoplite of the Phalanx",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece",
     "canonicalAppearance": "adult human warrior, crested Corinthian helmet, muscular limbs; bronze cuirass, red cloak, greaves",
     "bodyHeadLimbs": "adult human warrior, crested Corinthian helmet, muscular limbs",
     "clothing": "bronze cuirass, red cloak, greaves",
     "weapons": "round aspis shield, long dory spear",
     "symbols": "round aspis shield, long dory spear",
     "colours": "bronze, crimson, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
     "mustNotChange": "Keep exactly: adult human warrior, crested Corinthian helmet, muscular limbs; signature: round aspis shield, long dory spear; palette: bronze, crimson, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "greek-siren-of-the-rocks",
    "name": "Siren of the Rocks",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece",
     "canonicalAppearance": "woman head/torso, bird wings and taloned legs (archaic form); feathered mantle, no modern mermaid tail",
     "bodyHeadLimbs": "woman head/torso, bird wings and taloned legs (archaic form)",
     "clothing": "feathered mantle, no modern mermaid tail",
     "weapons": "lyre, beckoning song waves",
     "symbols": "lyre, beckoning song waves",
     "colours": "sea-teal, gold, bone",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
     "mustNotChange": "Keep exactly: woman head/torso, bird wings and taloned legs (archaic form); signature: lyre, beckoning song waves; palette: sea-teal, gold, bone. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "greek-pegasus",
    "name": "Pegasus",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece",
     "canonicalAppearance": "white winged horse, feathered wings from shoulders, four equine legs; none; gold bridle in some variants",
     "bodyHeadLimbs": "white winged horse, feathered wings from shoulders, four equine legs",
     "clothing": "none; gold bridle in some variants",
     "weapons": "hooves striking spring, star mark",
     "symbols": "hooves striking spring, star mark",
     "colours": "white, silver, sky-blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
     "mustNotChange": "Keep exactly: white winged horse, feathered wings from shoulders, four equine legs; signature: hooves striking spring, star mark; palette: white, silver, sky-blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "greek-olympian-lightning",
    "name": "Olympian Lightning",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece",
     "canonicalAppearance": "forked thunderbolt descending from storm cloud, no character body; n/a — energy effect",
     "bodyHeadLimbs": "forked thunderbolt descending from storm cloud, no character body",
     "clothing": "n/a — energy effect",
     "weapons": "thunderbolt, eagle silhouette",
     "symbols": "thunderbolt, eagle silhouette",
     "colours": "electric white, gold, storm grey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
     "mustNotChange": "Keep exactly: forked thunderbolt descending from storm cloud, no character body; signature: thunderbolt, eagle silhouette; palette: electric white, gold, storm grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "greek-heracles",
    "name": "Heracles",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece",
     "canonicalAppearance": "powerfully muscled bearded hero, lion head as hood; Nemean lion skin over shoulder, bare chest",
     "bodyHeadLimbs": "powerfully muscled bearded hero, lion head as hood",
     "clothing": "Nemean lion skin over shoulder, bare chest",
     "weapons": "olive-wood club, bow",
     "symbols": "olive-wood club, bow",
     "colours": "lion tawny, bronze, deep red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
     "mustNotChange": "Keep exactly: powerfully muscled bearded hero, lion head as hood; signature: olive-wood club, bow; palette: lion tawny, bronze, deep red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "greek-aegis-of-athena",
    "name": "Aegis of Athena",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece",
     "canonicalAppearance": "round/oval shield bearing Gorgoneion face, serpent fringe; n/a — artefact",
     "bodyHeadLimbs": "round/oval shield bearing Gorgoneion face, serpent fringe",
     "clothing": "n/a — artefact",
     "weapons": "Gorgon head, snakes, owl mark",
     "symbols": "Gorgon head, snakes, owl mark",
     "colours": "bronze, ivory, dark teal",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
     "mustNotChange": "Keep exactly: round/oval shield bearing Gorgoneion face, serpent fringe; signature: Gorgon head, snakes, owl mark; palette: bronze, ivory, dark teal. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "greek-athena",
    "name": "Athena",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece",
     "canonicalAppearance": "tall goddess, calm face, long hair under Corinthian helmet pushed up; peplos, aegis breastplate",
     "bodyHeadLimbs": "tall goddess, calm face, long hair under Corinthian helmet pushed up",
     "clothing": "peplos, aegis breastplate",
     "weapons": "spear, shield, owl companion",
     "symbols": "spear, shield, owl companion",
     "colours": "white, gold, olive",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
     "mustNotChange": "Keep exactly: tall goddess, calm face, long hair under Corinthian helmet pushed up; signature: spear, shield, owl companion; palette: white, gold, olive. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "greek-zeus",
    "name": "Zeus",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece",
     "canonicalAppearance": "mature bearded sky king, broad torso, commanding stance; himation over one shoulder, laurel/oak wreath",
     "bodyHeadLimbs": "mature bearded sky king, broad torso, commanding stance",
     "clothing": "himation over one shoulder, laurel/oak wreath",
     "weapons": "forked thunderbolt, eagle, sceptre",
     "symbols": "forked thunderbolt, eagle, sceptre",
     "colours": "white, gold, storm blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
     "mustNotChange": "Keep exactly: mature bearded sky king, broad torso, commanding stance; signature: forked thunderbolt, eagle, sceptre; palette: white, gold, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Olympian Judgement: deal 1 to a lane, gain Shield if a Legendary is present",
  "arena": "Mount Olympus marble terraces above Aegean storm-sea",
  "voice": "Resonant theatrical baritone/alto, epithet-first lines, lyre+thunder bed",
  "fusion": "Zeus + Thor (Norse) = Sky-Father Tempest, double thunderbolt-hammer",
  "respect": "Ancient, widely retold; keep epithets dignified, no modern religious mockery. Verify against primary texts, not pop summaries.",
  "sources": "Hesiod Theogony; Homer Iliad/Odyssey; Apollodorus Library; Pausanias Description of Greece"
 },
 {
  "id": "norse",
  "name": "Norse — Aesir, Vanir & Ragnarök",
  "region": "Scandinavia / Iceland",
  "family": "Germanic",
  "phase": 1,
  "cards": [
   {
    "slug": "norse-einherjar-spearman",
    "name": "Einherjar Spearman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones",
     "canonicalAppearance": "human warrior, bearded, round shield arm; mail shirt, wool cloak, conical helmet",
     "bodyHeadLimbs": "human warrior, bearded, round shield arm",
     "clothing": "mail shirt, wool cloak, conical helmet",
     "weapons": "spear, round painted shield",
     "symbols": "spear, round painted shield",
     "colours": "iron, undyed wool, red/white shield",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
     "mustNotChange": "Keep exactly: human warrior, bearded, round shield arm; signature: spear, round painted shield; palette: iron, undyed wool, red/white shield. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "norse-huginn-muninn",
    "name": "Huginn & Muninn",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones",
     "canonicalAppearance": "two black ravens, sharp beaks, spread wings; none",
     "bodyHeadLimbs": "two black ravens, sharp beaks, spread wings",
     "clothing": "none",
     "weapons": "thought/memory wing runes (subtle)",
     "symbols": "thought/memory wing runes (subtle)",
     "colours": "black, iridescent blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
     "mustNotChange": "Keep exactly: two black ravens, sharp beaks, spread wings; signature: thought/memory wing runes (subtle); palette: black, iridescent blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "norse-valkyrie",
    "name": "Valkyrie",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones",
     "canonicalAppearance": "armoured woman warrior, long braided hair, feather cloak in some variants; mail, cloak, helmet (winged helmet is modern opera — avoid as canonical)",
     "bodyHeadLimbs": "armoured woman warrior, long braided hair, feather cloak in some variants",
     "clothing": "mail, cloak, helmet (winged helmet is modern opera — avoid as canonical)",
     "weapons": "spear, shield, horse optional",
     "symbols": "spear, shield, horse optional",
     "colours": "steel, white, blood-red accent",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
     "mustNotChange": "Keep exactly: armoured woman warrior, long braided hair, feather cloak in some variants; signature: spear, shield, horse optional; palette: steel, white, blood-red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "norse-seir-thread",
    "name": "Seiðr Thread",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones",
     "canonicalAppearance": "glowing fate threads on distaff/spindle, no body; n/a",
     "bodyHeadLimbs": "glowing fate threads on distaff/spindle, no body",
     "clothing": "n/a",
     "weapons": "distaff, spindle, thread web",
     "symbols": "distaff, spindle, thread web",
     "colours": "pale gold, ash grey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
     "mustNotChange": "Keep exactly: glowing fate threads on distaff/spindle, no body; signature: distaff, spindle, thread web; palette: pale gold, ash grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "norse-fenrir",
    "name": "Fenrir",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones",
     "canonicalAppearance": "colossal wolf, grey-black fur, bared fangs, chain-scarred legs; broken Gleipnir ribbon-chain",
     "bodyHeadLimbs": "colossal wolf, grey-black fur, bared fangs, chain-scarred legs",
     "clothing": "broken Gleipnir ribbon-chain",
     "weapons": "jaws, broken fetter",
     "symbols": "jaws, broken fetter",
     "colours": "ash grey, black, silver",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
     "mustNotChange": "Keep exactly: colossal wolf, grey-black fur, bared fangs, chain-scarred legs; signature: jaws, broken fetter; palette: ash grey, black, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "norse-mjolnir",
    "name": "Mjölnir",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones",
     "canonicalAppearance": "short-handled hammer, blocky head, leather loop; n/a",
     "bodyHeadLimbs": "short-handled hammer, blocky head, leather loop",
     "clothing": "n/a",
     "weapons": "hammer, lightning, goat motif",
     "symbols": "hammer, lightning, goat motif",
     "colours": "iron, bronze, lightning white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
     "mustNotChange": "Keep exactly: short-handled hammer, blocky head, leather loop; signature: hammer, lightning, goat motif; palette: iron, bronze, lightning white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "norse-freya",
    "name": "Freya",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones",
     "canonicalAppearance": "goddess, long hair, falcon-feather cloak; cloak, Brísingamen necklace",
     "bodyHeadLimbs": "goddess, long hair, falcon-feather cloak",
     "clothing": "cloak, Brísingamen necklace",
     "weapons": "falcon cloak, cats/chariot optional",
     "symbols": "falcon cloak, cats/chariot optional",
     "colours": "gold, amber, falcon brown",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
     "mustNotChange": "Keep exactly: goddess, long hair, falcon-feather cloak; signature: falcon cloak, cats/chariot optional; palette: gold, amber, falcon brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "norse-thor",
    "name": "Thor",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones",
     "canonicalAppearance": "red-bearded broad god, fierce eyes; tunic, iron gloves Járngreipr, Megingjörð belt",
     "bodyHeadLimbs": "red-bearded broad god, fierce eyes",
     "clothing": "tunic, iron gloves Járngreipr, Megingjörð belt",
     "weapons": "Mjölnir, goat chariot",
     "symbols": "Mjölnir, goat chariot",
     "colours": "red, iron, storm blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
     "mustNotChange": "Keep exactly: red-bearded broad god, fierce eyes; signature: Mjölnir, goat chariot; palette: red, iron, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Ragnarök Clock: each turn a doom counter; at 3, all units gain Enrage",
  "arena": "Yggdrasil roots over fjord, aurora and ash-fall",
  "voice": "Gravelly saga cadence, kennings, war-horn and raven cries",
  "fusion": "Thor + Perkūnas (Baltic) = Oak-Thunder Charioteer",
  "respect": "Living Heathenry exists; dignified epithets, avoid Nazi-era iconography entirely, no invented runic claims.",
  "sources": "Poetic Edda; Prose Edda (Snorri); sagas; archaeological pendants/runestones"
 },
 {
  "id": "egyptian",
  "name": "Egyptian — Gods of the Nile",
  "region": "Egypt / Nile Valley",
  "family": "Ancient Near East & Africa",
  "phase": 1,
  "cards": [
   {
    "slug": "egyptian-medjay-archer",
    "name": "Medjay Archer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only",
     "canonicalAppearance": "lean human archer, dark skin, shaved/short hair; white shendyt kilt, broad collar",
     "bodyHeadLimbs": "lean human archer, dark skin, shaved/short hair",
     "clothing": "white shendyt kilt, broad collar",
     "weapons": "composite bow, quiver",
     "symbols": "composite bow, quiver",
     "colours": "white linen, gold, turquoise",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
     "mustNotChange": "Keep exactly: lean human archer, dark skin, shaved/short hair; signature: composite bow, quiver; palette: white linen, gold, turquoise. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "egyptian-scarab-of-khepri",
    "name": "Scarab of Khepri",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only",
     "canonicalAppearance": "large scarab beetle, wing cases, six legs pushing sun disc; none",
     "bodyHeadLimbs": "large scarab beetle, wing cases, six legs pushing sun disc",
     "clothing": "none",
     "weapons": "sun disc, dung ball as sun symbol",
     "symbols": "sun disc, dung ball as sun symbol",
     "colours": "lapis, turquoise, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
     "mustNotChange": "Keep exactly: large scarab beetle, wing cases, six legs pushing sun disc; signature: sun disc, dung ball as sun symbol; palette: lapis, turquoise, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "egyptian-anubis",
    "name": "Anubis",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only",
     "canonicalAppearance": "man body, black jackal head with tall ears, long snout; shendyt, broad collar, armlets",
     "bodyHeadLimbs": "man body, black jackal head with tall ears, long snout",
     "clothing": "shendyt, broad collar, armlets",
     "weapons": "was-sceptre, flail",
     "symbols": "was-sceptre, flail",
     "colours": "black, gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
     "mustNotChange": "Keep exactly: man body, black jackal head with tall ears, long snout; signature: was-sceptre, flail; palette: black, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "egyptian-flood-of-the-nile",
    "name": "Flood of the Nile",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only",
     "canonicalAppearance": "rising green-blue floodwater with papyrus and lotus, no body; n/a",
     "bodyHeadLimbs": "rising green-blue floodwater with papyrus and lotus, no body",
     "clothing": "n/a",
     "weapons": "inundation wave, ankh droplets",
     "symbols": "inundation wave, ankh droplets",
     "colours": "Nile green, lapis, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
     "mustNotChange": "Keep exactly: rising green-blue floodwater with papyrus and lotus, no body; signature: inundation wave, ankh droplets; palette: Nile green, lapis, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "egyptian-bastet",
    "name": "Bastet",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only",
     "canonicalAppearance": "woman body, cat head (or full cat variant), elegant limbs; tight dress, broad collar, earrings",
     "bodyHeadLimbs": "woman body, cat head (or full cat variant), elegant limbs",
     "clothing": "tight dress, broad collar, earrings",
     "weapons": "sistrum, aegis shield",
     "symbols": "sistrum, aegis shield",
     "colours": "gold, black, carnelian",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
     "mustNotChange": "Keep exactly: woman body, cat head (or full cat variant), elegant limbs; signature: sistrum, aegis shield; palette: gold, black, carnelian. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "egyptian-eye-of-horus",
    "name": "Eye of Horus",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only",
     "canonicalAppearance": "stylised falcon eye with brow and spiral cheek mark; n/a",
     "bodyHeadLimbs": "stylised falcon eye with brow and spiral cheek mark",
     "clothing": "n/a",
     "weapons": "wedjat eye, protection",
     "symbols": "wedjat eye, protection",
     "colours": "lapis, gold, black",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
     "mustNotChange": "Keep exactly: stylised falcon eye with brow and spiral cheek mark; signature: wedjat eye, protection; palette: lapis, gold, black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "egyptian-isis",
    "name": "Isis",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only",
     "canonicalAppearance": "goddess, long hair, throne hieroglyph crown or cow horns+sun disc variant; sheath dress, broad collar, winged arms variant",
     "bodyHeadLimbs": "goddess, long hair, throne hieroglyph crown or cow horns+sun disc variant",
     "clothing": "sheath dress, broad collar, winged arms variant",
     "weapons": "ankh, wings, throne sign",
     "symbols": "ankh, wings, throne sign",
     "colours": "white, gold, lapis",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
     "mustNotChange": "Keep exactly: goddess, long hair, throne hieroglyph crown or cow horns+sun disc variant; signature: ankh, wings, throne sign; palette: white, gold, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "egyptian-ra",
    "name": "Ra",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only",
     "canonicalAppearance": "man body, falcon head, sun disc encircled by uraeus serpent; shendyt, broad collar",
     "bodyHeadLimbs": "man body, falcon head, sun disc encircled by uraeus serpent",
     "clothing": "shendyt, broad collar",
     "weapons": "was-sceptre, ankh, solar barque",
     "symbols": "was-sceptre, ankh, solar barque",
     "colours": "gold, red sun, lapis",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
     "mustNotChange": "Keep exactly: man body, falcon head, sun disc encircled by uraeus serpent; signature: was-sceptre, ankh, solar barque; palette: gold, red sun, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Book of the Dead: revive a fallen unit as a blessed spirit once per match",
  "arena": "Nile temple pylons, sphinx avenue, dawn over papyrus marsh",
  "voice": "Measured temple chant, sistrum and deep drum, formal epithets",
  "fusion": "Ra + Amaterasu (Japanese) = Twin Suns of Dawn",
  "respect": "Ancient religion with modern Kemetic revival; hieroglyphs must be real/checked, never decorative fake script; dignified funerary treatment.",
  "sources": "Pyramid/Coffin Texts; Book of the Dead; temple reliefs (Karnak, Dendera); Plutarch for late variants only"
 },
 {
  "id": "japanese",
  "name": "Japanese — Kami & Yokai",
  "region": "Japan",
  "family": "East Asia",
  "phase": 1,
  "cards": [
   {
    "slug": "japanese-kitsune-messenger",
    "name": "Kitsune Messenger",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography",
     "canonicalAppearance": "fox with multiple tails (up to nine for elder), sharp ears; red votive bib (yodarekake) variant",
     "bodyHeadLimbs": "fox with multiple tails (up to nine for elder), sharp ears",
     "clothing": "red votive bib (yodarekake) variant",
     "weapons": "foxfire orbs, key/scroll variant",
     "symbols": "foxfire orbs, key/scroll variant",
     "colours": "white/red, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
     "mustNotChange": "Keep exactly: fox with multiple tails (up to nine for elder), sharp ears; signature: foxfire orbs, key/scroll variant; palette: white/red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "japanese-tanuki-trickster",
    "name": "Tanuki Trickster",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography",
     "canonicalAppearance": "round raccoon-dog, belly drum, leaf on head; straw hat variant",
     "bodyHeadLimbs": "round raccoon-dog, belly drum, leaf on head",
     "clothing": "straw hat variant",
     "weapons": "sake flask, leaf transformation",
     "symbols": "sake flask, leaf transformation",
     "colours": "brown, cream, green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
     "mustNotChange": "Keep exactly: round raccoon-dog, belly drum, leaf on head; signature: sake flask, leaf transformation; palette: brown, cream, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "japanese-tengu-of-the-mountain",
    "name": "Tengu of the Mountain",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography",
     "canonicalAppearance": "humanoid, long nose (daitengu) or crow beak (karasu), feather wings; yamabushi robe, tokin cap, geta",
     "bodyHeadLimbs": "humanoid, long nose (daitengu) or crow beak (karasu), feather wings",
     "clothing": "yamabushi robe, tokin cap, geta",
     "weapons": "feather fan hauchiwa, shakujo staff",
     "symbols": "feather fan hauchiwa, shakujo staff",
     "colours": "red face, indigo, black feathers",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
     "mustNotChange": "Keep exactly: humanoid, long nose (daitengu) or crow beak (karasu), feather wings; signature: feather fan hauchiwa, shakujo staff; palette: red face, indigo, black feathers. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "japanese-purifying-rain",
    "name": "Purifying Rain",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography",
     "canonicalAppearance": "gentle rain through torii, shide paper streamers, no body; n/a",
     "bodyHeadLimbs": "gentle rain through torii, shide paper streamers, no body",
     "clothing": "n/a",
     "weapons": "shide, sacred rope shimenawa",
     "symbols": "shide, sacred rope shimenawa",
     "colours": "white, vermilion, rain blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
     "mustNotChange": "Keep exactly: gentle rain through torii, shide paper streamers, no body; signature: shide, sacred rope shimenawa; palette: white, vermilion, rain blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "japanese-raijin",
    "name": "Raijin",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography",
     "canonicalAppearance": "muscular oni-like god, wild hair, drums in ring behind back; tiger-skin loincloth variant",
     "bodyHeadLimbs": "muscular oni-like god, wild hair, drums in ring behind back",
     "clothing": "tiger-skin loincloth variant",
     "weapons": "drumsticks, taiko ring, lightning",
     "symbols": "drumsticks, taiko ring, lightning",
     "colours": "red skin, gold drums, storm grey",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
     "mustNotChange": "Keep exactly: muscular oni-like god, wild hair, drums in ring behind back; signature: drumsticks, taiko ring, lightning; palette: red skin, gold drums, storm grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "japanese-kusanagi-sword",
    "name": "Kusanagi Sword",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography",
     "canonicalAppearance": "straight double-edged ancient sword, plain sacred mounting; n/a — imperial regalia reference: stylised, never loot framing",
     "bodyHeadLimbs": "straight double-edged ancient sword, plain sacred mounting",
     "clothing": "n/a — imperial regalia reference: stylised, never loot framing",
     "weapons": "sword, grass-cutting wind",
     "symbols": "sword, grass-cutting wind",
     "colours": "steel, white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
     "mustNotChange": "Keep exactly: straight double-edged ancient sword, plain sacred mounting; signature: sword, grass-cutting wind; palette: steel, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "japanese-inari",
    "name": "Inari",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography",
     "canonicalAppearance": "androgynous kami or elder/fox variants — choose one documented form per sheet; court/shrine robes, white fox attendants",
     "bodyHeadLimbs": "androgynous kami or elder/fox variants — choose one documented form per sheet",
     "clothing": "court/shrine robes, white fox attendants",
     "weapons": "rice sheaf, key, foxes",
     "symbols": "rice sheaf, key, foxes",
     "colours": "white, vermilion, rice gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
     "mustNotChange": "Keep exactly: androgynous kami or elder/fox variants — choose one documented form per sheet; signature: rice sheaf, key, foxes; palette: white, vermilion, rice gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "japanese-amaterasu",
    "name": "Amaterasu",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography",
     "canonicalAppearance": "radiant sun goddess, long black hair, serene face; white/red shrine maiden-inspired court robes (dignified)",
     "bodyHeadLimbs": "radiant sun goddess, long black hair, serene face",
     "clothing": "white/red shrine maiden-inspired court robes (dignified)",
     "weapons": "mirror Yata, magatama jewels, sun rays",
     "symbols": "mirror Yata, magatama jewels, sun rays",
     "colours": "white, gold, vermilion",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
     "mustNotChange": "Keep exactly: radiant sun goddess, long black hair, serene face; signature: mirror Yata, magatama jewels, sun rays; palette: white, gold, vermilion. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Kami Blessing: cleanse a lane and heal units standing in shrine light",
  "arena": "Torii gate, cherry blossom, misty mountain shrine",
  "voice": "Soft formal Japanese-inflected delivery, koto/shakuhachi, seasonal imagery",
  "fusion": "Amaterasu + Ra (Egyptian) = Dawn Sovereign",
  "respect": "Shinto is living: no mockery of shrine rites, no depicting imperial regalia as loot; yokai playful but not sacred-rite parody. Consult Japanese sources for names/kanji.",
  "sources": "Kojiki; Nihon Shoki; Engishiki; folklore collections (Yanagita); shrine iconography"
 },
 {
  "id": "hindu",
  "name": "Hindu — Devas & Epics",
  "region": "South Asia / India",
  "family": "South Asia",
  "phase": 1,
  "cards": [
   {
    "slug": "hindu-vanara-scout",
    "name": "Vanara Scout",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)",
     "canonicalAppearance": "monkey warrior, long tail, agile limbs, expressive face; simple dhoti, sacred thread variant",
     "bodyHeadLimbs": "monkey warrior, long tail, agile limbs, expressive face",
     "clothing": "simple dhoti, sacred thread variant",
     "weapons": "mace/gada small, banner",
     "symbols": "mace/gada small, banner",
     "colours": "brown/grey fur, saffron",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
     "mustNotChange": "Keep exactly: monkey warrior, long tail, agile limbs, expressive face; signature: mace/gada small, banner; palette: brown/grey fur, saffron. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hindu-naga-guardian",
    "name": "Naga Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)",
     "canonicalAppearance": "serpent body, cobra hood(s), human torso variant in some traditions; jewels, sacred thread variant",
     "bodyHeadLimbs": "serpent body, cobra hood(s), human torso variant in some traditions",
     "clothing": "jewels, sacred thread variant",
     "weapons": "hood canopy, jewel",
     "symbols": "hood canopy, jewel",
     "colours": "emerald, gold, ruby",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
     "mustNotChange": "Keep exactly: serpent body, cobra hood(s), human torso variant in some traditions; signature: hood canopy, jewel; palette: emerald, gold, ruby. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hindu-hanuman",
    "name": "Hanuman",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)",
     "canonicalAppearance": "powerful vanara, long tail, devoted expression; dhoti, sacred thread, tilak",
     "bodyHeadLimbs": "powerful vanara, long tail, devoted expression",
     "clothing": "dhoti, sacred thread, tilak",
     "weapons": "gada mace, mountain herb variant",
     "symbols": "gada mace, mountain herb variant",
     "colours": "golden-brown, saffron, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
     "mustNotChange": "Keep exactly: powerful vanara, long tail, devoted expression; signature: gada mace, mountain herb variant; palette: golden-brown, saffron, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hindu-monsoon-blessing",
    "name": "Monsoon Blessing",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)",
     "canonicalAppearance": "monsoon rain over lotus and temple lamps, no body; n/a",
     "bodyHeadLimbs": "monsoon rain over lotus and temple lamps, no body",
     "clothing": "n/a",
     "weapons": "lotus, rain, diya lamps",
     "symbols": "lotus, rain, diya lamps",
     "colours": "deep blue, lotus pink, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
     "mustNotChange": "Keep exactly: monsoon rain over lotus and temple lamps, no body; signature: lotus, rain, diya lamps; palette: deep blue, lotus pink, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hindu-durga",
    "name": "Durga",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)",
     "canonicalAppearance": "goddess with multiple arms (8/10), calm fierce face, lion/tiger mount; red sari, gold crown/jewellery",
     "bodyHeadLimbs": "goddess with multiple arms (8/10), calm fierce face, lion/tiger mount",
     "clothing": "red sari, gold crown/jewellery",
     "weapons": "trishul, sword, bow, conch, chakra in hands",
     "symbols": "trishul, sword, bow, conch, chakra in hands",
     "colours": "red, gold, lion tawny",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
     "mustNotChange": "Keep exactly: goddess with multiple arms (8/10), calm fierce face, lion/tiger mount; signature: trishul, sword, bow, conch, chakra in hands; palette: red, gold, lion tawny. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hindu-sudarshana-chakra",
    "name": "Sudarshana Chakra",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)",
     "canonicalAppearance": "spinning discus with serrated fiery rim; n/a",
     "bodyHeadLimbs": "spinning discus with serrated fiery rim",
     "clothing": "n/a",
     "weapons": "chakra disc, flames",
     "symbols": "chakra disc, flames",
     "colours": "gold, white fire",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
     "mustNotChange": "Keep exactly: spinning discus with serrated fiery rim; signature: chakra disc, flames; palette: gold, white fire. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hindu-arjuna",
    "name": "Arjuna",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)",
     "canonicalAppearance": "heroic archer prince, youthful, focused gaze; royal dhoti, armour, crown/tiara",
     "bodyHeadLimbs": "heroic archer prince, youthful, focused gaze",
     "clothing": "royal dhoti, armour, crown/tiara",
     "weapons": "Gandiva bow, quiver, chariot banner",
     "symbols": "Gandiva bow, quiver, chariot banner",
     "colours": "gold, deep blue, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
     "mustNotChange": "Keep exactly: heroic archer prince, youthful, focused gaze; signature: Gandiva bow, quiver, chariot banner; palette: gold, deep blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hindu-vishnu",
    "name": "Vishnu",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)",
     "canonicalAppearance": "four-armed god, serene, dark blue skin in canonical iconography; yellow silk dhoti, crown, Vaijayanti garland, Kaustubha jewel",
     "bodyHeadLimbs": "four-armed god, serene, dark blue skin in canonical iconography",
     "clothing": "yellow silk dhoti, crown, Vaijayanti garland, Kaustubha jewel",
     "weapons": "conch Panchajanya, chakra, gada, lotus",
     "symbols": "conch Panchajanya, chakra, gada, lotus",
     "colours": "deep blue, yellow gold, lotus pink",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
     "mustNotChange": "Keep exactly: four-armed god, serene, dark blue skin in canonical iconography; signature: conch Panchajanya, chakra, gada, lotus; palette: deep blue, yellow gold, lotus pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Dharma Wheel: balance the board — weakest friendly unit gains strength of strongest",
  "arena": "Temple gopuram, lotus pond, Himalayan dawn",
  "voice": "Reverent, Sanskrit epithets pronounced carefully, veena/tabla/temple bell; never comic accent",
  "fusion": "Vishnu + Odin (Norse) = Preserver of Worlds (consultation-gated fusion)",
  "respect": "LIVING religion: highest respect. No deity as joke/villain, no sacred mantra as gibberish, no beef/leather jokes, avoid depicting supreme forms in degrading defeat poses; seek Hindu consultant review before release.",
  "sources": "Rigveda; Mahabharata; Ramayana; Puranas; temple iconography (shilpa shastra proportions)"
 },
 {
  "id": "chinese",
  "name": "Chinese — Celestial Court & Legends",
  "region": "China",
  "family": "East Asia",
  "phase": 1,
  "cards": [
   {
    "slug": "chinese-terracotta-spearman",
    "name": "Terracotta Spearman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography",
     "canonicalAppearance": "clay soldier, topknot, stern face, armoured torso; lamellar armour over robe",
     "bodyHeadLimbs": "clay soldier, topknot, stern face, armoured torso",
     "clothing": "lamellar armour over robe",
     "weapons": "spear, shield",
     "symbols": "spear, shield",
     "colours": "terracotta, dark bronze",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
     "mustNotChange": "Keep exactly: clay soldier, topknot, stern face, armoured torso; signature: spear, shield; palette: terracotta, dark bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "chinese-jade-rabbit",
    "name": "Jade Rabbit",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography",
     "canonicalAppearance": "white rabbit upright, long ears; none; mortar beside",
     "bodyHeadLimbs": "white rabbit upright, long ears",
     "clothing": "none; mortar beside",
     "weapons": "jade mortar and pestle, moon",
     "symbols": "jade mortar and pestle, moon",
     "colours": "white jade, pale green, moon silver",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
     "mustNotChange": "Keep exactly: white rabbit upright, long ears; signature: jade mortar and pestle, moon; palette: white jade, pale green, moon silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "chinese-nezha",
    "name": "Nezha",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography",
     "canonicalAppearance": "youthful deity, twin buns, fierce child-hero face; lotus-leaf skirt variant, red armillary sash",
     "bodyHeadLimbs": "youthful deity, twin buns, fierce child-hero face",
     "clothing": "lotus-leaf skirt variant, red armillary sash",
     "weapons": "Fire-tipped Spear, Wind-Fire Wheels, Universe Ring",
     "symbols": "Fire-tipped Spear, Wind-Fire Wheels, Universe Ring",
     "colours": "red, gold, lotus green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
     "mustNotChange": "Keep exactly: youthful deity, twin buns, fierce child-hero face; signature: Fire-tipped Spear, Wind-Fire Wheels, Universe Ring; palette: red, gold, lotus green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "chinese-talisman-of-thunder",
    "name": "Talisman of Thunder",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography",
     "canonicalAppearance": "yellow talisman paper with checked seal script, lightning, no body; n/a",
     "bodyHeadLimbs": "yellow talisman paper with checked seal script, lightning, no body",
     "clothing": "n/a",
     "weapons": "fu talisman (real characters, verified)",
     "symbols": "fu talisman (real characters, verified)",
     "colours": "talisman yellow, cinnabar red, ink black",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
     "mustNotChange": "Keep exactly: yellow talisman paper with checked seal script, lightning, no body; signature: fu talisman (real characters, verified); palette: talisman yellow, cinnabar red, ink black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "chinese-sun-wukong",
    "name": "Sun Wukong",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography",
     "canonicalAppearance": "monkey king, golden eyes, tiger-skin skirt variant, tail; tiger skin, golden fillet headband",
     "bodyHeadLimbs": "monkey king, golden eyes, tiger-skin skirt variant, tail",
     "clothing": "tiger skin, golden fillet headband",
     "weapons": "Ruyi Jingu Bang staff (size-changing)",
     "symbols": "Ruyi Jingu Bang staff (size-changing)",
     "colours": "golden brown, red, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
     "mustNotChange": "Keep exactly: monkey king, golden eyes, tiger-skin skirt variant, tail; signature: Ruyi Jingu Bang staff (size-changing); palette: golden brown, red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "chinese-ruyi-jingu-bang",
    "name": "Ruyi Jingu Bang",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography",
     "canonicalAppearance": "iron staff with gold bands at both ends; n/a",
     "bodyHeadLimbs": "iron staff with gold bands at both ends",
     "clothing": "n/a",
     "weapons": "staff, sea-calming pillar motif",
     "symbols": "staff, sea-calming pillar motif",
     "colours": "black iron, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
     "mustNotChange": "Keep exactly: iron staff with gold bands at both ends; signature: staff, sea-calming pillar motif; palette: black iron, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "chinese-guanyin",
    "name": "Guanyin",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography",
     "canonicalAppearance": "serene bodhisattva, gentle face, long earlobes; white flowing robes, crown with Amitabha image",
     "bodyHeadLimbs": "serene bodhisattva, gentle face, long earlobes",
     "clothing": "white flowing robes, crown with Amitabha image",
     "weapons": "willow branch, vase of pure water, lotus",
     "symbols": "willow branch, vase of pure water, lotus",
     "colours": "white, pale gold, lotus pink",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
     "mustNotChange": "Keep exactly: serene bodhisattva, gentle face, long earlobes; signature: willow branch, vase of pure water, lotus; palette: white, pale gold, lotus pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "chinese-jade-emperor",
    "name": "Jade Emperor",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography",
     "canonicalAppearance": "majestic bearded sovereign, solemn face; imperial robe, flat-topped mianguan crown with bead strings",
     "bodyHeadLimbs": "majestic bearded sovereign, solemn face",
     "clothing": "imperial robe, flat-topped mianguan crown with bead strings",
     "weapons": "jade tablet hu, sceptre",
     "symbols": "jade tablet hu, sceptre",
     "colours": "jade green, imperial yellow, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
     "mustNotChange": "Keep exactly: majestic bearded sovereign, solemn face; signature: jade tablet hu, sceptre; palette: jade green, imperial yellow, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Mandate of Heaven: the leading player is taxed, the trailing player blessed",
  "arena": "Celestial palace clouds, jade terraces, pine and crane",
  "voice": "Formal court cadence, guzheng/erhu, four-character idiom flavour (checked)",
  "fusion": "Sun Wukong + Hanuman (Hindu) = Monkey Kings of Two Heavens (consultation-gated)",
  "respect": "Living folk religion/Taoism/Buddhism intertwined; real hanzi only, checked; no queue/stereotype caricature; Jade Emperor dignified.",
  "sources": "Shan Hai Jing; Fengshen Yanyi; Journey to the West; Taoist canon; temple iconography"
 },
 {
  "id": "aztec-maya",
  "name": "Aztec & Maya — Mexica and Maya Worlds",
  "region": "Mesoamerica (Mexico / Guatemala / Yucatán)",
  "family": "Mesoamerica",
  "phase": 1,
  "cards": [
   {
    "slug": "aztec-maya-eagle-warrior",
    "name": "Eagle Warrior (Mexica)",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae",
     "canonicalAppearance": "warrior in eagle suit, beaked helmet head; feathered eagle costume, shield",
     "bodyHeadLimbs": "warrior in eagle suit, beaked helmet head",
     "clothing": "feathered eagle costume, shield",
     "weapons": "macuahuitl (obsidian-edged club), shield",
     "symbols": "macuahuitl (obsidian-edged club), shield",
     "colours": "brown/gold feathers, obsidian black",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
     "mustNotChange": "Keep exactly: warrior in eagle suit, beaked helmet head; signature: macuahuitl (obsidian-edged club), shield; palette: brown/gold feathers, obsidian black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aztec-maya-jaguar-warrior",
    "name": "Jaguar Warrior (Mexica)",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae",
     "canonicalAppearance": "warrior in jaguar pelt suit, jaguar head helmet; spotted pelt, shield",
     "bodyHeadLimbs": "warrior in jaguar pelt suit, jaguar head helmet",
     "clothing": "spotted pelt, shield",
     "weapons": "macuahuitl, shield",
     "symbols": "macuahuitl, shield",
     "colours": "jaguar gold/black spots",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
     "mustNotChange": "Keep exactly: warrior in jaguar pelt suit, jaguar head helmet; signature: macuahuitl, shield; palette: jaguar gold/black spots. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aztec-maya-xolotl",
    "name": "Xolotl",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae",
     "canonicalAppearance": "dog-headed god, long ears, skeletal/eyeless variant in some codices; loincloth, ornaments",
     "bodyHeadLimbs": "dog-headed god, long ears, skeletal/eyeless variant in some codices",
     "clothing": "loincloth, ornaments",
     "weapons": "lightning, ballgame motif",
     "symbols": "lightning, ballgame motif",
     "colours": "dark brown/black, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
     "mustNotChange": "Keep exactly: dog-headed god, long ears, skeletal/eyeless variant in some codices; signature: lightning, ballgame motif; palette: dark brown/black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aztec-maya-rain-of-tlaloc",
    "name": "Rain of Tlaloc",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae",
     "canonicalAppearance": "rain falling from Tlaloc mask clouds, maize sprouting, no body; n/a",
     "bodyHeadLimbs": "rain falling from Tlaloc mask clouds, maize sprouting, no body",
     "clothing": "n/a",
     "weapons": "goggle eyes, fangs mask motif, rain drops",
     "symbols": "goggle eyes, fangs mask motif, rain drops",
     "colours": "turquoise, maize gold, rain blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
     "mustNotChange": "Keep exactly: rain falling from Tlaloc mask clouds, maize sprouting, no body; signature: goggle eyes, fangs mask motif, rain drops; palette: turquoise, maize gold, rain blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aztec-maya-ix-chel",
    "name": "Ix Chel (Maya)",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae",
     "canonicalAppearance": "elder/young goddess variants — choose documented form, weaving/rainbow associations; huipil-style garment (regional, checked)",
     "bodyHeadLimbs": "elder/young goddess variants — choose documented form, weaving/rainbow associations",
     "clothing": "huipil-style garment (regional, checked)",
     "weapons": "loom, rainbow, water jar variant",
     "symbols": "loom, rainbow, water jar variant",
     "colours": "rainbow bands, white, jade",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
     "mustNotChange": "Keep exactly: elder/young goddess variants — choose documented form, weaving/rainbow associations; signature: loom, rainbow, water jar variant; palette: rainbow bands, white, jade. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aztec-maya-calendar-stone",
    "name": "Calendar Stone",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae",
     "canonicalAppearance": "carved circular Mexica calendar stone, central face, day signs ring; n/a",
     "bodyHeadLimbs": "carved circular Mexica calendar stone, central face, day signs ring",
     "clothing": "n/a",
     "weapons": "sun stone carvings (accurate glyphs)",
     "symbols": "sun stone carvings (accurate glyphs)",
     "colours": "basalt grey, ochre, turquoise",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
     "mustNotChange": "Keep exactly: carved circular Mexica calendar stone, central face, day signs ring; signature: sun stone carvings (accurate glyphs); palette: basalt grey, ochre, turquoise. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aztec-maya-huitzilopochtli",
    "name": "Huitzilopochtli (Mexica)",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae",
     "canonicalAppearance": "warrior god, hummingbird feathers, blue face paint variant; feather headdress, shield",
     "bodyHeadLimbs": "warrior god, hummingbird feathers, blue face paint variant",
     "clothing": "feather headdress, shield",
     "weapons": "Xiuhcoatl fire serpent weapon, shield",
     "symbols": "Xiuhcoatl fire serpent weapon, shield",
     "colours": "hummingbird teal, blue, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
     "mustNotChange": "Keep exactly: warrior god, hummingbird feathers, blue face paint variant; signature: Xiuhcoatl fire serpent weapon, shield; palette: hummingbird teal, blue, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aztec-maya-kukulkan",
    "name": "Kukulkan (Maya)",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae",
     "canonicalAppearance": "feathered serpent, quetzal plumes, rattlesnake body; none",
     "bodyHeadLimbs": "feathered serpent, quetzal plumes, rattlesnake body",
     "clothing": "none",
     "weapons": "feathered serpent, pyramid shadow motif",
     "symbols": "feathered serpent, pyramid shadow motif",
     "colours": "quetzal green, gold, jade",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
     "mustNotChange": "Keep exactly: feathered serpent, quetzal plumes, rattlesnake body; signature: feathered serpent, pyramid shadow motif; palette: quetzal green, gold, jade. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Calendar Round: every 5th turn a festival surge empowers all units",
  "arena": "Tenochtitlan lake temple / Maya pyramid in jungle, cenote light",
  "voice": "Nahuatl/Yucatec Maya terms pronounced with care, conch, drum, ocarina; no 'human sacrifice' gore framing",
  "fusion": "Quetzalcoatl + Kukulkan treated as related-but-distinct regional forms, not duplicates",
  "respect": "Living Nahua and Maya peoples; distinguish Mexica vs Maya (not one culture); avoid sacrifice spectacle; sacred calendar handled respectfully; Indigenous consultant review.",
  "sources": "Florentine Codex; Popol Vuh; Dresden Codex; Mexica codices; Maya stelae"
 },
 {
  "id": "celtic",
  "name": "Celtic — Tuatha Dé Danann & Otherworld",
  "region": "Ireland / Wales / Scotland / Brittany",
  "family": "Celtic Europe",
  "phase": 1,
  "cards": [
   {
    "slug": "celtic-fianna-spearman",
    "name": "Fianna Spearman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art",
     "canonicalAppearance": "human warrior, cloak, brooch; wool tunic, cloak, torc",
     "bodyHeadLimbs": "human warrior, cloak, brooch",
     "clothing": "wool tunic, cloak, torc",
     "weapons": "spear, round shield",
     "symbols": "spear, round shield",
     "colours": "green, bronze, undyed wool",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
     "mustNotChange": "Keep exactly: human warrior, cloak, brooch; signature: spear, round shield; palette: green, bronze, undyed wool. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "celtic-salmon-of-knowledge",
    "name": "Salmon of Knowledge",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art",
     "canonicalAppearance": "large salmon, spotted, wise eye; none",
     "bodyHeadLimbs": "large salmon, spotted, wise eye",
     "clothing": "none",
     "weapons": "hazelnuts, river light",
     "symbols": "hazelnuts, river light",
     "colours": "silver, pink, hazel brown",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
     "mustNotChange": "Keep exactly: large salmon, spotted, wise eye; signature: hazelnuts, river light; palette: silver, pink, hazel brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "celtic-morrigan",
    "name": "Morrigan",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art",
     "canonicalAppearance": "goddess/woman or crow form — choose one, dark hair, fierce calm; dark cloak, brooch",
     "bodyHeadLimbs": "goddess/woman or crow form — choose one, dark hair, fierce calm",
     "clothing": "dark cloak, brooch",
     "weapons": "crow feathers, spear variant",
     "symbols": "crow feathers, spear variant",
     "colours": "black, blood-red, silver",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
     "mustNotChange": "Keep exactly: goddess/woman or crow form — choose one, dark hair, fierce calm; signature: crow feathers, spear variant; palette: black, blood-red, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "celtic-mist-of-annwn",
    "name": "Mist of Annwn",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art",
     "canonicalAppearance": "Otherworld mist over standing stones, no body; n/a",
     "bodyHeadLimbs": "Otherworld mist over standing stones, no body",
     "clothing": "n/a",
     "weapons": "mist, stone circle, apple branch",
     "symbols": "mist, stone circle, apple branch",
     "colours": "mist white, green, silver",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
     "mustNotChange": "Keep exactly: Otherworld mist over standing stones, no body; signature: mist, stone circle, apple branch; palette: mist white, green, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "celtic-cu-chulainn",
    "name": "Cú Chulainn",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art",
     "canonicalAppearance": "youthful hero, beardless, warp-spasm variant only as transformation; cloak, brooch, torc",
     "bodyHeadLimbs": "youthful hero, beardless, warp-spasm variant only as transformation",
     "clothing": "cloak, brooch, torc",
     "weapons": "Gáe Bulg spear, shield",
     "symbols": "Gáe Bulg spear, shield",
     "colours": "red/gold, bronze, green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
     "mustNotChange": "Keep exactly: youthful hero, beardless, warp-spasm variant only as transformation; signature: Gáe Bulg spear, shield; palette: red/gold, bronze, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "celtic-lia-fail",
    "name": "Lia Fáil",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art",
     "canonicalAppearance": "standing stone of destiny, carved spirals; n/a",
     "bodyHeadLimbs": "standing stone of destiny, carved spirals",
     "clothing": "n/a",
     "weapons": "stone, spiral carvings",
     "symbols": "stone, spiral carvings",
     "colours": "grey stone, moss green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
     "mustNotChange": "Keep exactly: standing stone of destiny, carved spirals; signature: stone, spiral carvings; palette: grey stone, moss green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "celtic-lugh",
    "name": "Lugh",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art",
     "canonicalAppearance": "radiant youthful god, skilled hands; cloak, torc, brooch",
     "bodyHeadLimbs": "radiant youthful god, skilled hands",
     "clothing": "cloak, torc, brooch",
     "weapons": "spear (Spear of Lugh), sling",
     "symbols": "spear (Spear of Lugh), sling",
     "colours": "gold, white, sun yellow",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
     "mustNotChange": "Keep exactly: radiant youthful god, skilled hands; signature: spear (Spear of Lugh), sling; palette: gold, white, sun yellow. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "celtic-dagda",
    "name": "Dagda",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art",
     "canonicalAppearance": "large bearded father god, immense strength, gentle humour; tunic, cloak",
     "bodyHeadLimbs": "large bearded father god, immense strength, gentle humour",
     "clothing": "tunic, cloak",
     "weapons": "club (one end kills, one restores), cauldron, harp",
     "symbols": "club (one end kills, one restores), cauldron, harp",
     "colours": "earth brown, bronze, green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
     "mustNotChange": "Keep exactly: large bearded father god, immense strength, gentle humour; signature: club (one end kills, one restores), cauldron, harp; palette: earth brown, bronze, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Otherworld Mist: units phase — untargetable for a turn, then strike",
  "arena": "Standing stones, misty green hills, salmon river",
  "voice": "Irish/Welsh names pronounced carefully, harp and bodhrán, bardic epithets",
  "fusion": "Cú Chulainn + Achilles (Greek) = Heroes of the Warp-Spasm & Heel",
  "respect": "Distinguish Irish/Welsh/Scottish traditions; living languages — diacritics matter; no leprechaun caricature.",
  "sources": "Lebor Gabála Érenn; Táin Bó Cúailnge; Mabinogion; Welsh triads; La Tène art"
 },
 {
  "id": "mesopotamian",
  "name": "Mesopotamian — Epic of Gilgamesh World",
  "region": "Iraq / Tigris-Euphrates",
  "family": "Ancient Near East (family hub)",
  "phase": 1,
  "cards": [
   {
    "slug": "mesopotamian-cedar-forest-guardian",
    "name": "Cedar Forest Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals",
     "canonicalAppearance": "giant humanoid guardian, wild hair/beard (Humbaba variant separate); animal skins, cedar branches",
     "bodyHeadLimbs": "giant humanoid guardian, wild hair/beard (Humbaba variant separate)",
     "clothing": "animal skins, cedar branches",
     "weapons": "axe, roar waves",
     "symbols": "axe, roar waves",
     "colours": "cedar green, bronze",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
     "mustNotChange": "Keep exactly: giant humanoid guardian, wild hair/beard (Humbaba variant separate); signature: axe, roar waves; palette: cedar green, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mesopotamian-scorpion-man",
    "name": "Scorpion-Man (Aqrabuamelu)",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals",
     "canonicalAppearance": "human torso/head, scorpion body, pincers, stinger tail; cap, beard",
     "bodyHeadLimbs": "human torso/head, scorpion body, pincers, stinger tail",
     "clothing": "cap, beard",
     "weapons": "pincers, stinger, bow variant",
     "symbols": "pincers, stinger, bow variant",
     "colours": "sand, obsidian, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
     "mustNotChange": "Keep exactly: human torso/head, scorpion body, pincers, stinger tail; signature: pincers, stinger, bow variant; palette: sand, obsidian, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mesopotamian-enkidu",
    "name": "Enkidu",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals",
     "canonicalAppearance": "wild man, long hair covering body, powerful limbs; animal skin variant",
     "bodyHeadLimbs": "wild man, long hair covering body, powerful limbs",
     "clothing": "animal skin variant",
     "weapons": "axe, wrestling stance",
     "symbols": "axe, wrestling stance",
     "colours": "earth brown, black hair",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
     "mustNotChange": "Keep exactly: wild man, long hair covering body, powerful limbs; signature: axe, wrestling stance; palette: earth brown, black hair. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mesopotamian-flood-of-utnapishtim",
    "name": "Flood of Utnapishtim",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals",
     "canonicalAppearance": "great flood waters, boat on mountain, dove/raven, no body; n/a",
     "bodyHeadLimbs": "great flood waters, boat on mountain, dove/raven, no body",
     "clothing": "n/a",
     "weapons": "ark-boat, birds",
     "symbols": "ark-boat, birds",
     "colours": "flood blue, reed gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
     "mustNotChange": "Keep exactly: great flood waters, boat on mountain, dove/raven, no body; signature: ark-boat, birds; palette: flood blue, reed gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mesopotamian-humbaba",
    "name": "Humbaba",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals",
     "canonicalAppearance": "monstrous guardian, coiled intestine-like facial features in some depictions — verify variant; cedar garland",
     "bodyHeadLimbs": "monstrous guardian, coiled intestine-like facial features in some depictions — verify variant",
     "clothing": "cedar garland",
     "weapons": "roar, cedar aura",
     "symbols": "roar, cedar aura",
     "colours": "green, ochre, black",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
     "mustNotChange": "Keep exactly: monstrous guardian, coiled intestine-like facial features in some depictions — verify variant; signature: roar, cedar aura; palette: green, ochre, black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mesopotamian-tablet-of-destinies",
    "name": "Tablet of Destinies",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals",
     "canonicalAppearance": "clay tablet with cuneiform (real signs or blank-sealed), cord seal; n/a",
     "bodyHeadLimbs": "clay tablet with cuneiform (real signs or blank-sealed), cord seal",
     "clothing": "n/a",
     "weapons": "tablet, seal cylinder",
     "symbols": "tablet, seal cylinder",
     "colours": "clay, lapis, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
     "mustNotChange": "Keep exactly: clay tablet with cuneiform (real signs or blank-sealed), cord seal; signature: tablet, seal cylinder; palette: clay, lapis, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mesopotamian-shamhat",
    "name": "Shamhat",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals",
     "canonicalAppearance": "priestess of Uruk in epic, dignified woman who civilises Enkidu; flounced dress, jewellery",
     "bodyHeadLimbs": "priestess of Uruk in epic, dignified woman who civilises Enkidu",
     "clothing": "flounced dress, jewellery",
     "weapons": "offering vessel, temple motif",
     "symbols": "offering vessel, temple motif",
     "colours": "lapis, gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
     "mustNotChange": "Keep exactly: priestess of Uruk in epic, dignified woman who civilises Enkidu; signature: offering vessel, temple motif; palette: lapis, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mesopotamian-gilgamesh",
    "name": "Gilgamesh",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals",
     "canonicalAppearance": "king-hero, curled beard/hair, holding lion variant in art; royal robe, headband, axe",
     "bodyHeadLimbs": "king-hero, curled beard/hair, holding lion variant in art",
     "clothing": "royal robe, headband, axe",
     "weapons": "axe, dagger, lion",
     "symbols": "axe, dagger, lion",
     "colours": "gold, lapis, cedar brown",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
     "mustNotChange": "Keep exactly: king-hero, curled beard/hair, holding lion variant in art; signature: axe, dagger, lion; palette: gold, lapis, cedar brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Tablet of Destinies: rewrite one card's cost for a turn",
  "arena": "Ziggurat at dusk, cedar forest, lapis gates",
  "voice": "Deep formal cadence, lyre and reed flute, Akkadian epithets checked",
  "fusion": "Gilgamesh + Heracles (Greek) = Cedar-Forest Heroes",
  "respect": "Family hub set = epic heroes/monsters shared across region; deity sets split into Sumerian/Akkadian/Assyrian to avoid duplicates. Cuneiform must be real or omitted.",
  "sources": "Epic of Gilgamesh (Standard Babylonian); Enuma Elish (for context); cylinder seals"
 },
 {
  "id": "slavic",
  "name": "Slavic — Gods of Thunder & Forest",
  "region": "Eastern Europe",
  "family": "Slavic Europe",
  "phase": 1,
  "cards": [
   {
    "slug": "slavic-leshy",
    "name": "Leshy",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines",
     "canonicalAppearance": "forest spirit, tall, mossy hair/beard, variable height; bark/leaf clothing",
     "bodyHeadLimbs": "forest spirit, tall, mossy hair/beard, variable height",
     "clothing": "bark/leaf clothing",
     "weapons": "staff, forest animals",
     "symbols": "staff, forest animals",
     "colours": "moss green, bark brown",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
     "mustNotChange": "Keep exactly: forest spirit, tall, mossy hair/beard, variable height; signature: staff, forest animals; palette: moss green, bark brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "slavic-rusalka",
    "name": "Rusalka",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines",
     "canonicalAppearance": "woman spirit by water, long wet hair — dignified, not sexualised; white shift variant (regional)",
     "bodyHeadLimbs": "woman spirit by water, long wet hair — dignified, not sexualised",
     "clothing": "white shift variant (regional)",
     "weapons": "water, comb variant",
     "symbols": "water, comb variant",
     "colours": "pale white, river green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
     "mustNotChange": "Keep exactly: woman spirit by water, long wet hair — dignified, not sexualised; signature: water, comb variant; palette: pale white, river green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "slavic-veles",
    "name": "Veles",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines",
     "canonicalAppearance": "bearded god, cattle/serpent associations, underworld aspect; cloak, horned variant in later folklore — verify",
     "bodyHeadLimbs": "bearded god, cattle/serpent associations, underworld aspect",
     "clothing": "cloak, horned variant in later folklore — verify",
     "weapons": "staff, cattle, serpent",
     "symbols": "staff, cattle, serpent",
     "colours": "dark green, black, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
     "mustNotChange": "Keep exactly: bearded god, cattle/serpent associations, underworld aspect; signature: staff, cattle, serpent; palette: dark green, black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "slavic-storm-of-perun",
    "name": "Storm of Perun",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines",
     "canonicalAppearance": "lightning splitting oak, rain, no body; n/a",
     "bodyHeadLimbs": "lightning splitting oak, rain, no body",
     "clothing": "n/a",
     "weapons": "oak, lightning, eagle variant",
     "symbols": "oak, lightning, eagle variant",
     "colours": "storm grey, oak green, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
     "mustNotChange": "Keep exactly: lightning splitting oak, rain, no body; signature: oak, lightning, eagle variant; palette: storm grey, oak green, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "slavic-baba-yaga",
    "name": "Baba Yaga",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines",
     "canonicalAppearance": "elder woman, iron teeth variant, mortar-and-pestle flight; headscarf, layered skirts (regional dress checked)",
     "bodyHeadLimbs": "elder woman, iron teeth variant, mortar-and-pestle flight",
     "clothing": "headscarf, layered skirts (regional dress checked)",
     "weapons": "mortar, pestle, broom, chicken-leg hut motif",
     "symbols": "mortar, pestle, broom, chicken-leg hut motif",
     "colours": "earth tones, red scarf",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
     "mustNotChange": "Keep exactly: elder woman, iron teeth variant, mortar-and-pestle flight; signature: mortar, pestle, broom, chicken-leg hut motif; palette: earth tones, red scarf. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "slavic-firebird-feather",
    "name": "Firebird Feather",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines",
     "canonicalAppearance": "single glowing feather, flame-like barbs; n/a",
     "bodyHeadLimbs": "single glowing feather, flame-like barbs",
     "clothing": "n/a",
     "weapons": "feather, firelight",
     "symbols": "feather, firelight",
     "colours": "gold, orange, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
     "mustNotChange": "Keep exactly: single glowing feather, flame-like barbs; signature: feather, firelight; palette: gold, orange, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "slavic-mokosh",
    "name": "Mokosh",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines",
     "canonicalAppearance": "goddess, long arms variant in folklore, spinning/flax associations; embroidered dress (regional pattern checked)",
     "bodyHeadLimbs": "goddess, long arms variant in folklore, spinning/flax associations",
     "clothing": "embroidered dress (regional pattern checked)",
     "weapons": "spindle, flax, sheaves",
     "symbols": "spindle, flax, sheaves",
     "colours": "white, red embroidery, flax gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
     "mustNotChange": "Keep exactly: goddess, long arms variant in folklore, spinning/flax associations; signature: spindle, flax, sheaves; palette: white, red embroidery, flax gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "slavic-perun",
    "name": "Perun",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines",
     "canonicalAppearance": "bearded thunder god, stern, muscular; cloak, armour variant",
     "bodyHeadLimbs": "bearded thunder god, stern, muscular",
     "clothing": "cloak, armour variant",
     "weapons": "axe, lightning, oak, eagle",
     "symbols": "axe, lightning, oak, eagle",
     "colours": "iron, oak brown, storm blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
     "mustNotChange": "Keep exactly: bearded thunder god, stern, muscular; signature: axe, lightning, oak, eagle; palette: iron, oak brown, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Perun's Oak: lightning strikes the tallest enemy each storm turn",
  "arena": "Oak grove, wooden idol shrine, river bend at storm-light",
  "voice": "Old Slavic epithets, gusli/drum, forest hush then thunder",
  "fusion": "Perun + Thor (Norse) = Thunder Oak Brothers",
  "respect": "Living Rodnovery exists; sources are fragmentary/chronicle-based — mark reconstructions honestly, avoid nationalist iconography.",
  "sources": "Primary Chronicle; Saxo Grammaticus (Arkona); folklore collections; archaeology of shrines"
 },
 {
  "id": "polynesian",
  "name": "Polynesian — Voyaging Ancestors (Central)",
  "region": "Central Polynesia / voyaging triangle",
  "family": "Polynesian (family hub)",
  "phase": 1,
  "cards": [
   {
    "slug": "polynesian-voyager-navigator",
    "name": "Voyager Navigator",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records",
     "canonicalAppearance": "human navigator, tattoo patterns (generic, not copying sacred moko/tatau designs); woven cloak, shell ornaments",
     "bodyHeadLimbs": "human navigator, tattoo patterns (generic, not copying sacred moko/tatau designs)",
     "clothing": "woven cloak, shell ornaments",
     "weapons": "star compass, paddle",
     "symbols": "star compass, paddle",
     "colours": "woven tan, shell white, ocean blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
     "mustNotChange": "Keep exactly: human navigator, tattoo patterns (generic, not copying sacred moko/tatau designs); signature: star compass, paddle; palette: woven tan, shell white, ocean blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "polynesian-frigate-bird-messenger",
    "name": "Frigate Bird Messenger",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records",
     "canonicalAppearance": "black frigate bird, forked tail, red throat pouch male; none",
     "bodyHeadLimbs": "black frigate bird, forked tail, red throat pouch male",
     "clothing": "none",
     "weapons": "wind lines, star path",
     "symbols": "wind lines, star path",
     "colours": "black, red, sky blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
     "mustNotChange": "Keep exactly: black frigate bird, forked tail, red throat pouch male; signature: wind lines, star path; palette: black, red, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "polynesian-hina",
    "name": "Hina",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records",
     "canonicalAppearance": "goddess/ancestor woman, moon associations, tapa-making variant; tapa cloth garment (regional pattern checked)",
     "bodyHeadLimbs": "goddess/ancestor woman, moon associations, tapa-making variant",
     "clothing": "tapa cloth garment (regional pattern checked)",
     "weapons": "moon, tapa beater variant",
     "symbols": "moon, tapa beater variant",
     "colours": "white tapa, moon silver, brown",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
     "mustNotChange": "Keep exactly: goddess/ancestor woman, moon associations, tapa-making variant; signature: moon, tapa beater variant; palette: white tapa, moon silver, brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "polynesian-trade-wind-blessing",
    "name": "Trade Wind Blessing",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records",
     "canonicalAppearance": "wind filling crab-claw sail, star path, no body; n/a",
     "bodyHeadLimbs": "wind filling crab-claw sail, star path, no body",
     "clothing": "n/a",
     "weapons": "sail, wind, stars",
     "symbols": "sail, wind, stars",
     "colours": "ocean teal, sail tan, star white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
     "mustNotChange": "Keep exactly: wind filling crab-claw sail, star path, no body; signature: sail, wind, stars; palette: ocean teal, sail tan, star white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "polynesian-tinirau",
    "name": "Tinirau",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records",
     "canonicalAppearance": "chiefly ancestor, guardian of fish/whales in traditions; chiefly cloak, ornaments",
     "bodyHeadLimbs": "chiefly ancestor, guardian of fish/whales in traditions",
     "clothing": "chiefly cloak, ornaments",
     "weapons": "whale companion, fish school",
     "symbols": "whale companion, fish school",
     "colours": "deep blue, gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
     "mustNotChange": "Keep exactly: chiefly ancestor, guardian of fish/whales in traditions; signature: whale companion, fish school; palette: deep blue, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "polynesian-star-compass",
    "name": "Star Compass",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records",
     "canonicalAppearance": "carved navigation compass with star houses ring; n/a",
     "bodyHeadLimbs": "carved navigation compass with star houses ring",
     "clothing": "n/a",
     "weapons": "compass, stars, canoe motif",
     "symbols": "compass, stars, canoe motif",
     "colours": "wood brown, shell white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
     "mustNotChange": "Keep exactly: carved navigation compass with star houses ring; signature: compass, stars, canoe motif; palette: wood brown, shell white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "polynesian-tangaroa",
    "name": "Tangaroa (central form; local forms in family sets)",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records",
     "canonicalAppearance": "sea god/ancestor, powerful figure emerging from waves; woven garments, shell ornaments",
     "bodyHeadLimbs": "sea god/ancestor, powerful figure emerging from waves",
     "clothing": "woven garments, shell ornaments",
     "weapons": "waves, fish, octopus variant",
     "symbols": "waves, fish, octopus variant",
     "colours": "sea green, foam white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
     "mustNotChange": "Keep exactly: sea god/ancestor, powerful figure emerging from waves; signature: waves, fish, octopus variant; palette: sea green, foam white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "polynesian-maui",
    "name": "Māui",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records",
     "canonicalAppearance": "trickster hero, youthful, strong, topknot variant; woven garments, hei matau variant (checked)",
     "bodyHeadLimbs": "trickster hero, youthful, strong, topknot variant",
     "clothing": "woven garments, hei matau variant (checked)",
     "weapons": "fishhook (ancestor jawbone in Māori telling — local sheet governs), rope for sun",
     "symbols": "fishhook (ancestor jawbone in Māori telling — local sheet governs), rope for sun",
     "colours": "tan, red, bone white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
     "mustNotChange": "Keep exactly: trickster hero, youthful, strong, topknot variant; signature: fishhook (ancestor jawbone in Māori telling — local sheet governs), rope for sun; palette: tan, red, bone white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Star Compass: navigate — reorder your hand, gain energy if you play in sequence",
  "arena": "Double-hulled voyaging canoe, star path over open ocean",
  "voice": "Chant-like cadence, conch and pahu drum, navigator epithets",
  "fusion": "Māui + Sun Wukong (Chinese) = Tricksters Who Stole Fire/Sun",
  "respect": "Family hub = shared voyaging ancestors; local sets (Māori/Hawaiian/Samoan-Tongan) use local names/forms, no duplicate cards. Living cultures: macrons/diacritics, consultant review.",
  "sources": "Voyaging traditions; Cook Islands/Tahitian oral histories; navigation star compass records"
 },
 {
  "id": "roman",
  "name": "Roman — Gods of the City & Empire",
  "region": "Italy / Roman world",
  "family": "Classical Mediterranean",
  "phase": 2,
  "cards": [
   {
    "slug": "roman-legionary",
    "name": "Legionary",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography",
     "canonicalAppearance": "human soldier, galea helmet, disciplined stance; lorica segmentata, red tunic, cloak",
     "bodyHeadLimbs": "human soldier, galea helmet, disciplined stance",
     "clothing": "lorica segmentata, red tunic, cloak",
     "weapons": "gladius, pilum, scutum shield",
     "symbols": "gladius, pilum, scutum shield",
     "colours": "iron, legion red, bronze",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
     "mustNotChange": "Keep exactly: human soldier, galea helmet, disciplined stance; signature: gladius, pilum, scutum shield; palette: iron, legion red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "roman-lares-guardian",
    "name": "Lares Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography",
     "canonicalAppearance": "youthful household spirit, dancing pose in Pompeian art; short tunic, fluttering cloak",
     "bodyHeadLimbs": "youthful household spirit, dancing pose in Pompeian art",
     "clothing": "short tunic, fluttering cloak",
     "weapons": "rhyton, patera offering bowl",
     "symbols": "rhyton, patera offering bowl",
     "colours": "white, red, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
     "mustNotChange": "Keep exactly: youthful household spirit, dancing pose in Pompeian art; signature: rhyton, patera offering bowl; palette: white, red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "roman-vesta",
    "name": "Vesta",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography",
     "canonicalAppearance": "veiled goddess, modest, flame in hand variant; stola, veil (palla)",
     "bodyHeadLimbs": "veiled goddess, modest, flame in hand variant",
     "clothing": "stola, veil (palla)",
     "weapons": "sacred flame, hearth",
     "symbols": "sacred flame, hearth",
     "colours": "white, flame orange, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
     "mustNotChange": "Keep exactly: veiled goddess, modest, flame in hand variant; signature: sacred flame, hearth; palette: white, flame orange, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "roman-auspices",
    "name": "Auspices",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography",
     "canonicalAppearance": "eagles circling over forum, augur staff, no body; n/a",
     "bodyHeadLimbs": "eagles circling over forum, augur staff, no body",
     "clothing": "n/a",
     "weapons": "lituus staff, eagle flight",
     "symbols": "lituus staff, eagle flight",
     "colours": "sky blue, marble white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
     "mustNotChange": "Keep exactly: eagles circling over forum, augur staff, no body; signature: lituus staff, eagle flight; palette: sky blue, marble white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "roman-mars",
    "name": "Mars",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography",
     "canonicalAppearance": "armoured war god, mature, stern — also agricultural guardian aspect; muscle cuirass, helmet, cloak",
     "bodyHeadLimbs": "armoured war god, mature, stern — also agricultural guardian aspect",
     "clothing": "muscle cuirass, helmet, cloak",
     "weapons": "spear, shield, wolf/woodpecker symbols",
     "symbols": "spear, shield, wolf/woodpecker symbols",
     "colours": "iron, red, bronze",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
     "mustNotChange": "Keep exactly: armoured war god, mature, stern — also agricultural guardian aspect; signature: spear, shield, wolf/woodpecker symbols; palette: iron, red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "roman-aquila-standard",
    "name": "Aquila Standard",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography",
     "canonicalAppearance": "golden eagle on pole, legion standard; n/a",
     "bodyHeadLimbs": "golden eagle on pole, legion standard",
     "clothing": "n/a",
     "weapons": "eagle, SPQR banner (checked lettering)",
     "symbols": "eagle, SPQR banner (checked lettering)",
     "colours": "gold, legion red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
     "mustNotChange": "Keep exactly: golden eagle on pole, legion standard; signature: eagle, SPQR banner (checked lettering); palette: gold, legion red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "roman-minerva",
    "name": "Minerva",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography",
     "canonicalAppearance": "goddess, helmet, wise calm — Roman civic craft aspect distinct from Athena sheet; stola, aegis variant",
     "bodyHeadLimbs": "goddess, helmet, wise calm — Roman civic craft aspect distinct from Athena sheet",
     "clothing": "stola, aegis variant",
     "weapons": "spear, owl, olive",
     "symbols": "spear, owl, olive",
     "colours": "white, gold, olive",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
     "mustNotChange": "Keep exactly: goddess, helmet, wise calm — Roman civic craft aspect distinct from Athena sheet; signature: spear, owl, olive; palette: white, gold, olive. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "roman-jupiter-optimus-maximus",
    "name": "Jupiter Optimus Maximus",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography",
     "canonicalAppearance": "bearded sovereign, commanding, eagle at feet; toga over shoulder, laurel",
     "bodyHeadLimbs": "bearded sovereign, commanding, eagle at feet",
     "clothing": "toga over shoulder, laurel",
     "weapons": "thunderbolt, sceptre, eagle",
     "symbols": "thunderbolt, sceptre, eagle",
     "colours": "white, gold, purple accent",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
     "mustNotChange": "Keep exactly: bearded sovereign, commanding, eagle at feet; signature: thunderbolt, sceptre, eagle; palette: white, gold, purple accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "SPQR Discipline: units in formation gain Shield",
  "arena": "Forum marble, aqueduct, legion standards at dawn",
  "voice": "Latin epithets, formal oratory, brass and marching drum",
  "fusion": "Mars + Ares contrast set / Jupiter + Zeus as interpretatio pair, distinct cards",
  "respect": "Distinct from Greek: Roman civic/household religion, not Greek copies with Latin names. Avoid fascist-era iconography.",
  "sources": "Ovid Fasti/Metamorphoses; Virgil Aeneid; Livy; Roman temple/coin iconography"
 },
 {
  "id": "persian",
  "name": "Persian — Zoroastrian & Shahnameh Heroes",
  "region": "Iran / Persia",
  "family": "Iranian",
  "phase": 2,
  "cards": [
   {
    "slug": "persian-immortal-guard",
    "name": "Immortal Guard",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs",
     "canonicalAppearance": "elite human guard, beard, tall fluted cap variant; scaled armour, patterned robe (checked)",
     "bodyHeadLimbs": "elite human guard, beard, tall fluted cap variant",
     "clothing": "scaled armour, patterned robe (checked)",
     "weapons": "spear with apple counterweight, bow, shield",
     "symbols": "spear with apple counterweight, bow, shield",
     "colours": "gold, deep blue, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
     "mustNotChange": "Keep exactly: elite human guard, beard, tall fluted cap variant; signature: spear with apple counterweight, bow, shield; palette: gold, deep blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "persian-peri",
    "name": "Peri",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs",
     "canonicalAppearance": "beautiful winged spirit woman, feathered wings; flowing garments, jewellery",
     "bodyHeadLimbs": "beautiful winged spirit woman, feathered wings",
     "clothing": "flowing garments, jewellery",
     "weapons": "feathers, light",
     "symbols": "feathers, light",
     "colours": "white, gold, rose",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
     "mustNotChange": "Keep exactly: beautiful winged spirit woman, feathered wings; signature: feathers, light; palette: white, gold, rose. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "persian-rostam",
    "name": "Rostam",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs",
     "canonicalAppearance": "immense hero, beard, tiger-skin armour variant; babr-e bayan armour, helmet",
     "bodyHeadLimbs": "immense hero, beard, tiger-skin armour variant",
     "clothing": "babr-e bayan armour, helmet",
     "weapons": "mace, sword, bow, Rakhsh horse optional",
     "symbols": "mace, sword, bow, Rakhsh horse optional",
     "colours": "tiger tawny, steel, red",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
     "mustNotChange": "Keep exactly: immense hero, beard, tiger-skin armour variant; signature: mace, sword, bow, Rakhsh horse optional; palette: tiger tawny, steel, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "persian-fire-temple-flame",
    "name": "Fire Temple Flame",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs",
     "canonicalAppearance": "sacred flame in temple brazier, cypress, no body — reverent framing; n/a",
     "bodyHeadLimbs": "sacred flame in temple brazier, cypress, no body — reverent framing",
     "clothing": "n/a",
     "weapons": "Atar flame, brazier",
     "symbols": "Atar flame, brazier",
     "colours": "flame gold, white, cypress green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
     "mustNotChange": "Keep exactly: sacred flame in temple brazier, cypress, no body — reverent framing; signature: Atar flame, brazier; palette: flame gold, white, cypress green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "persian-anahita",
    "name": "Anahita",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs",
     "canonicalAppearance": "goddess of waters, tall, radiant, crown with rays variant; golden embroidered robe, crown, earrings",
     "bodyHeadLimbs": "goddess of waters, tall, radiant, crown with rays variant",
     "clothing": "golden embroidered robe, crown, earrings",
     "weapons": "water vessel, lotus, beaver-skin cloak in hymn description",
     "symbols": "water vessel, lotus, beaver-skin cloak in hymn description",
     "colours": "gold, river blue, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
     "mustNotChange": "Keep exactly: goddess of waters, tall, radiant, crown with rays variant; signature: water vessel, lotus, beaver-skin cloak in hymn description; palette: gold, river blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "persian-faravahar",
    "name": "Faravahar",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs",
     "canonicalAppearance": "winged disc with human figure — sacred symbol, use only with consultant approval, never as loot; n/a",
     "bodyHeadLimbs": "winged disc with human figure — sacred symbol, use only with consultant approval, never as loot",
     "clothing": "n/a",
     "weapons": "winged disc, ring",
     "symbols": "winged disc, ring",
     "colours": "gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
     "mustNotChange": "Keep exactly: winged disc with human figure — sacred symbol, use only with consultant approval, never as loot; signature: winged disc, ring; palette: gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "persian-simurgh",
    "name": "Simurgh",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs",
     "canonicalAppearance": "vast benevolent bird, peacock-like plumage, dog/lion features in some art — verify variant; none",
     "bodyHeadLimbs": "vast benevolent bird, peacock-like plumage, dog/lion features in some art — verify variant",
     "clothing": "none",
     "weapons": "feathers given to heroes, mountain nest",
     "symbols": "feathers given to heroes, mountain nest",
     "colours": "iridescent green/gold/crimson",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
     "mustNotChange": "Keep exactly: vast benevolent bird, peacock-like plumage, dog/lion features in some art — verify variant; signature: feathers given to heroes, mountain nest; palette: iridescent green/gold/crimson. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "persian-ahura-mazda",
    "name": "Ahura Mazda",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs",
     "canonicalAppearance": "supreme wise lord — often represented symbolically; human form only if consultant-approved, otherwise radiant light form; white robes in art variants",
     "bodyHeadLimbs": "supreme wise lord — often represented symbolically; human form only if consultant-approved, otherwise radiant light form",
     "clothing": "white robes in art variants",
     "weapons": "light, ring of covenant in reliefs",
     "symbols": "light, ring of covenant in reliefs",
     "colours": "white, gold, sky blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
     "mustNotChange": "Keep exactly: supreme wise lord — often represented symbolically; human form only if consultant-approved, otherwise radiant light form; signature: light, ring of covenant in reliefs; palette: white, gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Flame of Asha: truth burns lies — reveal and weaken hidden/buffed enemies",
  "arena": "Fire temple, cypress, Mount Damavand dawn",
  "voice": "Persian epithets, daf and setar, epic Shahnameh cadence",
  "fusion": "Simurgh + Phoenix (Greek) = Birds of Renewal",
  "respect": "Zoroastrianism is living: Ahura Mazda treated with supreme dignity, sacred fire never as joke; distinguish Zoroastrian theology from Shahnameh epic heroes.",
  "sources": "Avesta; Shahnameh (Ferdowsi); Bundahishn; Achaemenid reliefs"
 },
 {
  "id": "arab-pre-islamic",
  "name": "Arab Pre-Islamic — Gods of the Kaaba & Desert",
  "region": "Arabian Peninsula (pre-7th c.)",
  "family": "Arabian",
  "phase": 3,
  "cards": [
   {
    "slug": "arab-pre-islamic-bedouin-poet-warrior",
    "name": "Bedouin Poet-Warrior",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art",
     "canonicalAppearance": "human, beard, keen gaze; thobe-like robe (period checked), headcloth, cloak",
     "bodyHeadLimbs": "human, beard, keen gaze",
     "clothing": "thobe-like robe (period checked), headcloth, cloak",
     "weapons": "sword, spear, bow",
     "symbols": "sword, spear, bow",
     "colours": "sand, indigo, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
     "mustNotChange": "Keep exactly: human, beard, keen gaze; signature: sword, spear, bow; palette: sand, indigo, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "arab-pre-islamic-jinn-of-the-dunes",
    "name": "Jinn of the Dunes",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art",
     "canonicalAppearance": "smokeless-fire spirit, shifting humanoid form, ember eyes; flowing veils of smoke",
     "bodyHeadLimbs": "smokeless-fire spirit, shifting humanoid form, ember eyes",
     "clothing": "flowing veils of smoke",
     "weapons": "fire, whirlwind",
     "symbols": "fire, whirlwind",
     "colours": "ember orange, smoke grey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
     "mustNotChange": "Keep exactly: smokeless-fire spirit, shifting humanoid form, ember eyes; signature: fire, whirlwind; palette: ember orange, smoke grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "arab-pre-islamic-manat",
    "name": "Manat",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art",
     "canonicalAppearance": "goddess of fate/time, veiled dignified figure — sparse sources, mark reconstruction; dark veils, ornaments (reconstruction flagged)",
     "bodyHeadLimbs": "goddess of fate/time, veiled dignified figure — sparse sources, mark reconstruction",
     "clothing": "dark veils, ornaments (reconstruction flagged)",
     "weapons": "fate thread, black stone association",
     "symbols": "fate thread, black stone association",
     "colours": "black, silver, sand",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
     "mustNotChange": "Keep exactly: goddess of fate/time, veiled dignified figure — sparse sources, mark reconstruction; signature: fate thread, black stone association; palette: black, silver, sand. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "arab-pre-islamic-desert-star-path",
    "name": "Desert Star Path",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art",
     "canonicalAppearance": "stars over dunes, caravan trail, no body; n/a",
     "bodyHeadLimbs": "stars over dunes, caravan trail, no body",
     "clothing": "n/a",
     "weapons": "stars, astrolabe motif (later — avoid anachronism, use star chart)",
     "symbols": "stars, astrolabe motif (later — avoid anachronism, use star chart)",
     "colours": "night blue, star gold, sand",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
     "mustNotChange": "Keep exactly: stars over dunes, caravan trail, no body; signature: stars, astrolabe motif (later — avoid anachronism, use star chart); palette: night blue, star gold, sand. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "arab-pre-islamic-hubal",
    "name": "Hubal",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art",
     "canonicalAppearance": "idol-form god as described in sources — red agate statue description, reconstruction flagged; statue form, arrows for divination in sources",
     "bodyHeadLimbs": "idol-form god as described in sources — red agate statue description, reconstruction flagged",
     "clothing": "statue form, arrows for divination in sources",
     "weapons": "divination arrows",
     "symbols": "divination arrows",
     "colours": "red agate, gold, stone",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
     "mustNotChange": "Keep exactly: idol-form god as described in sources — red agate statue description, reconstruction flagged; signature: divination arrows; palette: red agate, gold, stone. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "arab-pre-islamic-black-stone-shrine-marker",
    "name": "Black Stone Shrine Marker",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art",
     "canonicalAppearance": "standing stone shrine marker — NOT the Islamic Kaaba/Black Stone as loot; generic pre-Islamic baetyl; n/a",
     "bodyHeadLimbs": "standing stone shrine marker — NOT the Islamic Kaaba/Black Stone as loot; generic pre-Islamic baetyl",
     "clothing": "n/a",
     "weapons": "baetyl stone, offerings",
     "symbols": "baetyl stone, offerings",
     "colours": "dark stone, sand, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
     "mustNotChange": "Keep exactly: standing stone shrine marker — NOT the Islamic Kaaba/Black Stone as loot; generic pre-Islamic baetyl; signature: baetyl stone, offerings; palette: dark stone, sand, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "arab-pre-islamic-al-lat",
    "name": "Al-Lat",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art",
     "canonicalAppearance": "goddess, dignified veiled figure, lion association at Palmyra variant; robes, crown variant",
     "bodyHeadLimbs": "goddess, dignified veiled figure, lion association at Palmyra variant",
     "clothing": "robes, crown variant",
     "weapons": "lion, crescent variant",
     "symbols": "lion, crescent variant",
     "colours": "white, gold, sand",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
     "mustNotChange": "Keep exactly: goddess, dignified veiled figure, lion association at Palmyra variant; signature: lion, crescent variant; palette: white, gold, sand. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "arab-pre-islamic-al-uzza",
    "name": "Al-Uzza",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art",
     "canonicalAppearance": "goddess of might/morning star associations, radiant figure; robes, star ornaments",
     "bodyHeadLimbs": "goddess of might/morning star associations, radiant figure",
     "clothing": "robes, star ornaments",
     "weapons": "morning star, acacia tree association",
     "symbols": "morning star, acacia tree association",
     "colours": "dawn gold, deep blue, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
     "mustNotChange": "Keep exactly: goddess of might/morning star associations, radiant figure; signature: morning star, acacia tree association; palette: dawn gold, deep blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Caravan of Stars: night navigation — draw and gain energy under desert stars",
  "arena": "Desert caravan, standing stones, oasis at night",
  "voice": "Classical Arabic epithets checked, oud and frame drum, poetic saj' cadence",
  "fusion": "Al-Uzza + Astarte (Canaanite) = Star Goddesses of Two Deserts",
  "respect": "Handle with care: pre-Islamic deities in a Muslim-majority context; historical/educational framing, no mockery of Islam, no depicting Prophet or Islamic sacred sites as game props. Scholar review.",
  "sources": "Ibn al-Kalbi Kitab al-Asnam; pre-Islamic poetry; South Arabian inscriptions; Nabataean art"
 },
 {
  "id": "canaanite",
  "name": "Canaanite / Phoenician — Gods of Tyre & Sidon",
  "region": "Levant coast / Phoenicia",
  "family": "Ancient Near East (family)",
  "phase": 3,
  "cards": [
   {
    "slug": "canaanite-phoenician-sailor",
    "name": "Phoenician Sailor",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre",
     "canonicalAppearance": "human mariner, beard, headband; tunic, cloak",
     "bodyHeadLimbs": "human mariner, beard, headband",
     "clothing": "tunic, cloak",
     "weapons": "oar, curved sword variant",
     "symbols": "oar, curved sword variant",
     "colours": "sea blue, purple accent, linen",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
     "mustNotChange": "Keep exactly: human mariner, beard, headband; signature: oar, curved sword variant; palette: sea blue, purple accent, linen. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "canaanite-hippos-ship",
    "name": "Hippos Ship",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre",
     "canonicalAppearance": "horse-headed prow ship as living vessel-creature (game form of hippos prow); sail, rigging",
     "bodyHeadLimbs": "horse-headed prow ship as living vessel-creature (game form of hippos prow)",
     "clothing": "sail, rigging",
     "weapons": "horse prow, ram",
     "symbols": "horse prow, ram",
     "colours": "cedar brown, purple sail",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
     "mustNotChange": "Keep exactly: horse-headed prow ship as living vessel-creature (game form of hippos prow); signature: horse prow, ram; palette: cedar brown, purple sail. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "canaanite-astarte",
    "name": "Astarte",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre",
     "canonicalAppearance": "goddess, crown with horns/disc variant, regal; long robe, jewellery",
     "bodyHeadLimbs": "goddess, crown with horns/disc variant, regal",
     "clothing": "long robe, jewellery",
     "weapons": "sceptre, lion/throne variant",
     "symbols": "sceptre, lion/throne variant",
     "colours": "purple, gold, ivory",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
     "mustNotChange": "Keep exactly: goddess, crown with horns/disc variant, regal; signature: sceptre, lion/throne variant; palette: purple, gold, ivory. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "canaanite-tyrian-purple-dye",
    "name": "Tyrian Purple Dye",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre",
     "canonicalAppearance": "purple dye swirling from murex shells, no body; n/a",
     "bodyHeadLimbs": "purple dye swirling from murex shells, no body",
     "clothing": "n/a",
     "weapons": "murex shell, purple cloth",
     "symbols": "murex shell, purple cloth",
     "colours": "Tyrian purple, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
     "mustNotChange": "Keep exactly: purple dye swirling from murex shells, no body; signature: murex shell, purple cloth; palette: Tyrian purple, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "canaanite-eshmun",
    "name": "Eshmun",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre",
     "canonicalAppearance": "healing god, youthful, serpent staff association; robes, ornaments",
     "bodyHeadLimbs": "healing god, youthful, serpent staff association",
     "clothing": "robes, ornaments",
     "weapons": "serpent, healing herbs",
     "symbols": "serpent, healing herbs",
     "colours": "white, green, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
     "mustNotChange": "Keep exactly: healing god, youthful, serpent staff association; signature: serpent, healing herbs; palette: white, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "canaanite-sign-of-tanit",
    "name": "Sign of Tanit",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre",
     "canonicalAppearance": "triangle-disc-arc symbol on stela — Carthaginian/Phoenician, accurate form; n/a",
     "bodyHeadLimbs": "triangle-disc-arc symbol on stela — Carthaginian/Phoenician, accurate form",
     "clothing": "n/a",
     "weapons": "Tanit sign",
     "symbols": "Tanit sign",
     "colours": "stone, purple, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
     "mustNotChange": "Keep exactly: triangle-disc-arc symbol on stela — Carthaginian/Phoenician, accurate form; signature: Tanit sign; palette: stone, purple, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "canaanite-baal-hammon",
    "name": "Baal Hammon",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre",
     "canonicalAppearance": "elder bearded god, ram horns variant at Carthage; long robe, crown",
     "bodyHeadLimbs": "elder bearded god, ram horns variant at Carthage",
     "clothing": "long robe, crown",
     "weapons": "sceptre, ram, crescent-disc",
     "symbols": "sceptre, ram, crescent-disc",
     "colours": "purple, gold, ivory",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
     "mustNotChange": "Keep exactly: elder bearded god, ram horns variant at Carthage; signature: sceptre, ram, crescent-disc; palette: purple, gold, ivory. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "canaanite-melqart",
    "name": "Melqart",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre",
     "canonicalAppearance": "city god of Tyre, bearded, lion skin variant in later art; robes/armour variant",
     "bodyHeadLimbs": "city god of Tyre, bearded, lion skin variant in later art",
     "clothing": "robes/armour variant",
     "weapons": "club, lion, cedar",
     "symbols": "club, lion, cedar",
     "colours": "purple, gold, cedar brown",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
     "mustNotChange": "Keep exactly: city god of Tyre, bearded, lion skin variant in later art; signature: club, lion, cedar; palette: purple, gold, cedar brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Purple of Tyre: trade — convert energy to cards, cards to energy",
  "arena": "Phoenician harbour, purple dye vats, cedar ships",
  "voice": "Phoenician epithets checked, lyre and frame drum, maritime cadence",
  "fusion": "Melqart + Heracles (Greek) = Tyrian Hero (ancient identification, distinct cards)",
  "respect": "Family: coastal Phoenician set distinct from Ugaritic Baal Cycle set. Child-sacrifice claims are contested — never spectacle.",
  "sources": "Phoenician inscriptions; Philo of Byblos fragments; Carthage stelae; Herodotus on Tyre"
 },
 {
  "id": "hittite",
  "name": "Hittite — Thousand Gods of Hatti",
  "region": "Anatolia (Turkey)",
  "family": "Ancient Near East (family)",
  "phase": 3,
  "cards": [
   {
    "slug": "hittite-hittite-charioteer",
    "name": "Hittite Charioteer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives",
     "canonicalAppearance": "human warrior in light chariot, pointed helmet variant; tunic, armour, cloak",
     "bodyHeadLimbs": "human warrior in light chariot, pointed helmet variant",
     "clothing": "tunic, armour, cloak",
     "weapons": "bow, spear, chariot",
     "symbols": "bow, spear, chariot",
     "colours": "bronze, red, leather",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
     "mustNotChange": "Keep exactly: human warrior in light chariot, pointed helmet variant; signature: bow, spear, chariot; palette: bronze, red, leather. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hittite-illuyanka",
    "name": "Illuyanka",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives",
     "canonicalAppearance": "great serpent/dragon, coiled body, open jaws; none",
     "bodyHeadLimbs": "great serpent/dragon, coiled body, open jaws",
     "clothing": "none",
     "weapons": "serpent coils, feast motif",
     "symbols": "serpent coils, feast motif",
     "colours": "green-black, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
     "mustNotChange": "Keep exactly: great serpent/dragon, coiled body, open jaws; signature: serpent coils, feast motif; palette: green-black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hittite-inara",
    "name": "Inara",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives",
     "canonicalAppearance": "goddess, protective/hunting aspect, dignified; long robe, horned crown variant",
     "bodyHeadLimbs": "goddess, protective/hunting aspect, dignified",
     "clothing": "long robe, horned crown variant",
     "weapons": "feast vessel, rope",
     "symbols": "feast vessel, rope",
     "colours": "red, gold, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
     "mustNotChange": "Keep exactly: goddess, protective/hunting aspect, dignified; signature: feast vessel, rope; palette: red, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hittite-disappearing-god-mist",
    "name": "Disappearing God Mist",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives",
     "canonicalAppearance": "fertility mist withdrawing/returning over fields, bee motif, no body; n/a",
     "bodyHeadLimbs": "fertility mist withdrawing/returning over fields, bee motif, no body",
     "clothing": "n/a",
     "weapons": "bee, mist, wheat",
     "symbols": "bee, mist, wheat",
     "colours": "mist white, wheat gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
     "mustNotChange": "Keep exactly: fertility mist withdrawing/returning over fields, bee motif, no body; signature: bee, mist, wheat; palette: mist white, wheat gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hittite-telipinu",
    "name": "Telipinu",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives",
     "canonicalAppearance": "youthful agriculture god, calm after anger; robes, cap variant",
     "bodyHeadLimbs": "youthful agriculture god, calm after anger",
     "clothing": "robes, cap variant",
     "weapons": "wheat, vine, eagle/bee symbols",
     "symbols": "wheat, vine, eagle/bee symbols",
     "colours": "green, gold, earth",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
     "mustNotChange": "Keep exactly: youthful agriculture god, calm after anger; signature: wheat, vine, eagle/bee symbols; palette: green, gold, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hittite-lion-gate",
    "name": "Lion Gate",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives",
     "canonicalAppearance": "stone gate with paired lion statues, Hattusa style; n/a",
     "bodyHeadLimbs": "stone gate with paired lion statues, Hattusa style",
     "clothing": "n/a",
     "weapons": "lions, gate",
     "symbols": "lions, gate",
     "colours": "limestone, bronze",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
     "mustNotChange": "Keep exactly: stone gate with paired lion statues, Hattusa style; signature: lions, gate; palette: limestone, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hittite-sun-goddess-of-arinna",
    "name": "Sun Goddess of Arinna",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives",
     "canonicalAppearance": "supreme goddess, regal, seated/standing with disc variant; long robe, horned crown, jewellery",
     "bodyHeadLimbs": "supreme goddess, regal, seated/standing with disc variant",
     "clothing": "long robe, horned crown, jewellery",
     "weapons": "sun disc, sceptre",
     "symbols": "sun disc, sceptre",
     "colours": "gold, white, red",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
     "mustNotChange": "Keep exactly: supreme goddess, regal, seated/standing with disc variant; signature: sun disc, sceptre; palette: gold, white, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hittite-tarhunna",
    "name": "Tarhunna",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives",
     "canonicalAppearance": "bearded storm god, pointed cap, standing on mountain gods variant; short tunic, cloak",
     "bodyHeadLimbs": "bearded storm god, pointed cap, standing on mountain gods variant",
     "clothing": "short tunic, cloak",
     "weapons": "triple thunderbolt, mace, bulls",
     "symbols": "triple thunderbolt, mace, bulls",
     "colours": "storm blue, bronze, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
     "mustNotChange": "Keep exactly: bearded storm god, pointed cap, standing on mountain gods variant; signature: triple thunderbolt, mace, bulls; palette: storm blue, bronze, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Thousand Gods: summon a random minor god spirit each turn",
  "arena": "Hattusa lion gate, Yazilikaya rock reliefs, storm over plateau",
  "voice": "Hittite epithets checked, lyre and drum, treaty-oath formality",
  "fusion": "Tarhunna + Zeus (Greek) = Storm Kings of Anatolia & Olympus",
  "respect": "Family: Anatolian state cult distinct from Hurrian Kumarbi cycle (shared figures allocated once).",
  "sources": "Hittite texts CTH 321 Illuyanka, CTH 324 Telipinu; Yazilikaya reliefs; Hattusa archives"
 },
 {
  "id": "armenian",
  "name": "Armenian — Gods of the Highlands",
  "region": "Armenian Highlands",
  "family": "Caucasus & Anatolia",
  "phase": 2,
  "cards": [
   {
    "slug": "armenian-highland-archer",
    "name": "Highland Archer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs",
     "canonicalAppearance": "human archer, beard variant; wool tunic, cloak, cap",
     "bodyHeadLimbs": "human archer, beard variant",
     "clothing": "wool tunic, cloak, cap",
     "weapons": "bow, quiver, dagger",
     "symbols": "bow, quiver, dagger",
     "colours": "earth red, wool grey, bronze",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
     "mustNotChange": "Keep exactly: human archer, beard variant; signature: bow, quiver, dagger; palette: earth red, wool grey, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "armenian-vishap-dragon",
    "name": "Vishap Dragon",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs",
     "canonicalAppearance": "serpentine dragon, stone vishap-stele form variant; none",
     "bodyHeadLimbs": "serpentine dragon, stone vishap-stele form variant",
     "clothing": "none",
     "weapons": "water, storm clouds",
     "symbols": "water, storm clouds",
     "colours": "stone grey, river blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
     "mustNotChange": "Keep exactly: serpentine dragon, stone vishap-stele form variant; signature: water, storm clouds; palette: stone grey, river blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "armenian-astghik",
    "name": "Astghik",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs",
     "canonicalAppearance": "goddess of love/water, star association, youthful; flowing robes, jewellery",
     "bodyHeadLimbs": "goddess of love/water, star association, youthful",
     "clothing": "flowing robes, jewellery",
     "weapons": "star, roses, water vessel",
     "symbols": "star, roses, water vessel",
     "colours": "rose, silver, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
     "mustNotChange": "Keep exactly: goddess of love/water, star association, youthful; signature: star, roses, water vessel; palette: rose, silver, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "armenian-birth-song-of-vahagn",
    "name": "Birth Song of Vahagn",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs",
     "canonicalAppearance": "reed in purple sea, flame and sun rising, no body; n/a",
     "bodyHeadLimbs": "reed in purple sea, flame and sun rising, no body",
     "clothing": "n/a",
     "weapons": "reed, flame, sun",
     "symbols": "reed, flame, sun",
     "colours": "purple sea, flame gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
     "mustNotChange": "Keep exactly: reed in purple sea, flame and sun rising, no body; signature: reed, flame, sun; palette: purple sea, flame gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "armenian-mihr",
    "name": "Mihr",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs",
     "canonicalAppearance": "god of light/covenant, radiant youthful; robes, crown variant",
     "bodyHeadLimbs": "god of light/covenant, radiant youthful",
     "clothing": "robes, crown variant",
     "weapons": "sun rays, covenant ring",
     "symbols": "sun rays, covenant ring",
     "colours": "gold, white, sky blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
     "mustNotChange": "Keep exactly: god of light/covenant, radiant youthful; signature: sun rays, covenant ring; palette: gold, white, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "armenian-khachkar-stone",
    "name": "Khachkar Stone",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs",
     "canonicalAppearance": "carved cross-stone — Christian heritage: use only as cultural artefact with respect, or replace with pre-Christian stele if consultant advises; n/a",
     "bodyHeadLimbs": "carved cross-stone — Christian heritage: use only as cultural artefact with respect, or replace with pre-Christian stele if consultant advises",
     "clothing": "n/a",
     "weapons": "carved rosette, interlace (accurate)",
     "symbols": "carved rosette, interlace (accurate)",
     "colours": "tuff stone pink/grey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
     "mustNotChange": "Keep exactly: carved cross-stone — Christian heritage: use only as cultural artefact with respect, or replace with pre-Christian stele if consultant advises; signature: carved rosette, interlace (accurate); palette: tuff stone pink/grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "armenian-anahit",
    "name": "Anahit",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs",
     "canonicalAppearance": "great mother goddess, regal, fertility/water; long robe, crown, jewellery",
     "bodyHeadLimbs": "great mother goddess, regal, fertility/water",
     "clothing": "long robe, crown, jewellery",
     "weapons": "water vessel, wheat, lion variant",
     "symbols": "water vessel, wheat, lion variant",
     "colours": "gold, white, river blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
     "mustNotChange": "Keep exactly: great mother goddess, regal, fertility/water; signature: water vessel, wheat, lion variant; palette: gold, white, river blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "armenian-vahagn",
    "name": "Vahagn",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs",
     "canonicalAppearance": "dragon-slayer god, fiery hair, sun-like eyes in birth hymn; armour/robes variant",
     "bodyHeadLimbs": "dragon-slayer god, fiery hair, sun-like eyes in birth hymn",
     "clothing": "armour/robes variant",
     "weapons": "sword, dragon, flame",
     "symbols": "sword, dragon, flame",
     "colours": "flame red, gold, bronze",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
     "mustNotChange": "Keep exactly: dragon-slayer god, fiery hair, sun-like eyes in birth hymn; signature: sword, dragon, flame; palette: flame red, gold, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Dragon-Slayer's Birth: fire and sun empower your strongest unit",
  "arena": "Mount Ararat view, highland temple, apricot orchards",
  "voice": "Armenian epithets checked, duduk and dhol, hymn cadence",
  "fusion": "Vahagn + Heracles (Greek) = Dragon-Slayers",
  "respect": "Pre-Christian pantheon via Christian-era sources — mark reconstruction; Armenian Apostolic heritage respected.",
  "sources": "Movses Khorenatsi; Agathangelos; Strabo; Nemrut/Arsameia reliefs"
 },
 {
  "id": "caucasus",
  "name": "Caucasus — Nart Sagas",
  "region": "North Caucasus",
  "family": "Caucasus & Anatolia",
  "phase": 3,
  "cards": [
   {
    "slug": "caucasus-nart-horseman",
    "name": "Nart Horseman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record",
     "canonicalAppearance": "human hero on mountain horse, cloak flying; cherkeska-style coat (period checked), papakha variant",
     "bodyHeadLimbs": "human hero on mountain horse, cloak flying",
     "clothing": "cherkeska-style coat (period checked), papakha variant",
     "weapons": "sabre, bow, shield",
     "symbols": "sabre, bow, shield",
     "colours": "black, silver, mountain grey",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
     "mustNotChange": "Keep exactly: human hero on mountain horse, cloak flying; signature: sabre, bow, shield; palette: black, silver, mountain grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "caucasus-tlepsh-the-smith",
    "name": "Tlepsh the Smith",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record",
     "canonicalAppearance": "smith hero, muscular arms, forge glow; smith apron, rolled sleeves",
     "bodyHeadLimbs": "smith hero, muscular arms, forge glow",
     "clothing": "smith apron, rolled sleeves",
     "weapons": "hammer, anvil, sickle invention motif",
     "symbols": "hammer, anvil, sickle invention motif",
     "colours": "iron, forge orange",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
     "mustNotChange": "Keep exactly: smith hero, muscular arms, forge glow; signature: hammer, anvil, sickle invention motif; palette: iron, forge orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "caucasus-badynoko",
    "name": "Badynoko",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record",
     "canonicalAppearance": "hero of courage, stern, feast-averse in Circassian tales; warrior dress",
     "bodyHeadLimbs": "hero of courage, stern, feast-averse in Circassian tales",
     "clothing": "warrior dress",
     "weapons": "sword, shield",
     "symbols": "sword, shield",
     "colours": "steel, dark wool",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
     "mustNotChange": "Keep exactly: hero of courage, stern, feast-averse in Circassian tales; signature: sword, shield; palette: steel, dark wool. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "caucasus-fire-stolen-from-giant",
    "name": "Fire Stolen from Giant",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record",
     "canonicalAppearance": "flame carried down mountain in darkness, no body; n/a",
     "bodyHeadLimbs": "flame carried down mountain in darkness, no body",
     "clothing": "n/a",
     "weapons": "firebrand, mountain path",
     "symbols": "firebrand, mountain path",
     "colours": "flame gold, night blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
     "mustNotChange": "Keep exactly: flame carried down mountain in darkness, no body; signature: firebrand, mountain path; palette: flame gold, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "caucasus-batraz",
    "name": "Batraz",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record",
     "canonicalAppearance": "greatest Nart warrior, steel-like body in Ossetian telling; armour, cloak",
     "bodyHeadLimbs": "greatest Nart warrior, steel-like body in Ossetian telling",
     "clothing": "armour, cloak",
     "weapons": "sword, shield",
     "symbols": "sword, shield",
     "colours": "steel, white, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
     "mustNotChange": "Keep exactly: greatest Nart warrior, steel-like body in Ossetian telling; signature: sword, shield; palette: steel, white, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "caucasus-sword-of-the-narts",
    "name": "Sword of the Narts",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record",
     "canonicalAppearance": "heroic sword, mountain motif pommel; n/a",
     "bodyHeadLimbs": "heroic sword, mountain motif pommel",
     "clothing": "n/a",
     "weapons": "sword",
     "symbols": "sword",
     "colours": "steel, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
     "mustNotChange": "Keep exactly: heroic sword, mountain motif pommel; signature: sword; palette: steel, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "caucasus-satanaya",
    "name": "Satanaya",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record",
     "canonicalAppearance": "mother/matron of Narts, wise, beautiful, unfading youth in tales; elegant dress (regional checked), jewellery",
     "bodyHeadLimbs": "mother/matron of Narts, wise, beautiful, unfading youth in tales",
     "clothing": "elegant dress (regional checked), jewellery",
     "weapons": "counsel, golden cup variant",
     "symbols": "counsel, golden cup variant",
     "colours": "gold, white, deep red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
     "mustNotChange": "Keep exactly: mother/matron of Narts, wise, beautiful, unfading youth in tales; signature: counsel, golden cup variant; palette: gold, white, deep red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "caucasus-sosruko",
    "name": "Sosruko",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record",
     "canonicalAppearance": "stone-born hero, invulnerable except knees (Circassian), cunning; warrior dress, cloak",
     "bodyHeadLimbs": "stone-born hero, invulnerable except knees (Circassian), cunning",
     "clothing": "warrior dress, cloak",
     "weapons": "sword, fire motif",
     "symbols": "sword, fire motif",
     "colours": "stone grey, flame gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
     "mustNotChange": "Keep exactly: stone-born hero, invulnerable except knees (Circassian), cunning; signature: sword, fire motif; palette: stone grey, flame gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Nart Feast: heroes grow stronger together, weaker alone",
  "arena": "Elbrus/Kazbek peaks, stone towers, mountain feast hall",
  "voice": "Epic saga cadence, names in Circassian/Ossetian/Abkhaz variants noted, panduri/drum",
  "fusion": "Sosruko + Prometheus (Greek) = Fire-Bringers of the Caucasus",
  "respect": "Shared by Circassian, Abkhaz, Ossetian, Karachay-Balkar, Chechen-Ingush peoples — each version named, no single 'owner' claim.",
  "sources": "Nart sagas (Circassian/Ossetian/Abkhaz collections); Nogmov early record"
 },
 {
  "id": "finnish",
  "name": "Finnish — Kalevala Singers",
  "region": "Finland / Karelia",
  "family": "Northern Europe",
  "phase": 2,
  "cards": [
   {
    "slug": "finnish-kantele-player",
    "name": "Kantele Player",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections",
     "canonicalAppearance": "human singer, elder/youth variant, seated with kantele; wool tunic, belt, cloak",
     "bodyHeadLimbs": "human singer, elder/youth variant, seated with kantele",
     "clothing": "wool tunic, belt, cloak",
     "weapons": "kantele (pike-jaw/birch in myth)",
     "symbols": "kantele (pike-jaw/birch in myth)",
     "colours": "birch white, wool grey, lake blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
     "mustNotChange": "Keep exactly: human singer, elder/youth variant, seated with kantele; signature: kantele (pike-jaw/birch in myth); palette: birch white, wool grey, lake blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "finnish-hiisi-elk",
    "name": "Hiisi Elk",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections",
     "canonicalAppearance": "great elk of the forest, antlers, swift legs; none",
     "bodyHeadLimbs": "great elk of the forest, antlers, swift legs",
     "clothing": "none",
     "weapons": "antlers, forest mist",
     "symbols": "antlers, forest mist",
     "colours": "elk brown, mist white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
     "mustNotChange": "Keep exactly: great elk of the forest, antlers, swift legs; signature: antlers, forest mist; palette: elk brown, mist white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "finnish-lemminkainen",
    "name": "Lemminkäinen",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections",
     "canonicalAppearance": "reckless youthful hero, handsome, sword at side; tunic, cloak, sword belt",
     "bodyHeadLimbs": "reckless youthful hero, handsome, sword at side",
     "clothing": "tunic, cloak, sword belt",
     "weapons": "sword, skis variant",
     "symbols": "sword, skis variant",
     "colours": "red, steel, snow white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
     "mustNotChange": "Keep exactly: reckless youthful hero, handsome, sword at side; signature: sword, skis variant; palette: red, steel, snow white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "finnish-song-that-binds",
    "name": "Song That Binds",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections",
     "canonicalAppearance": "sung words as golden threads binding foe, no body; n/a",
     "bodyHeadLimbs": "sung words as golden threads binding foe, no body",
     "clothing": "n/a",
     "weapons": "song threads, kantele notes",
     "symbols": "song threads, kantele notes",
     "colours": "gold, lake blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
     "mustNotChange": "Keep exactly: sung words as golden threads binding foe, no body; signature: song threads, kantele notes; palette: gold, lake blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "finnish-louhi",
    "name": "Louhi",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections",
     "canonicalAppearance": "mistress of Pohjola, powerful matriarch, eagle form variant; dark northern garments, jewellery",
     "bodyHeadLimbs": "mistress of Pohjola, powerful matriarch, eagle form variant",
     "clothing": "dark northern garments, jewellery",
     "weapons": "frost, disease winds (dignified, not hag caricature)",
     "symbols": "frost, disease winds (dignified, not hag caricature)",
     "colours": "ice blue, black, silver",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
     "mustNotChange": "Keep exactly: mistress of Pohjola, powerful matriarch, eagle form variant; signature: frost, disease winds (dignified, not hag caricature); palette: ice blue, black, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "finnish-sampo",
    "name": "Sampo",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections",
     "canonicalAppearance": "mysterious mill/device grinding flour, salt, gold — form deliberately wondrous, lid decorated; n/a",
     "bodyHeadLimbs": "mysterious mill/device grinding flour, salt, gold — form deliberately wondrous, lid decorated",
     "clothing": "n/a",
     "weapons": "mill, prosperity streams",
     "symbols": "mill, prosperity streams",
     "colours": "gold, white flour, salt silver",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
     "mustNotChange": "Keep exactly: mysterious mill/device grinding flour, salt, gold — form deliberately wondrous, lid decorated; signature: mill, prosperity streams; palette: gold, white flour, salt silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "finnish-ilmarinen",
    "name": "Ilmarinen",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections",
     "canonicalAppearance": "eternal smith, strong arms, forge-worn; smith apron, rolled sleeves",
     "bodyHeadLimbs": "eternal smith, strong arms, forge-worn",
     "clothing": "smith apron, rolled sleeves",
     "weapons": "hammer, anvil, forged sky motif",
     "symbols": "hammer, anvil, forged sky motif",
     "colours": "iron, forge orange, sky blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
     "mustNotChange": "Keep exactly: eternal smith, strong arms, forge-worn; signature: hammer, anvil, forged sky motif; palette: iron, forge orange, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "finnish-vainamoinen",
    "name": "Väinämöinen",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections",
     "canonicalAppearance": "ancient sage-singer, long white beard, wise eyes; long robe/cloak, belt",
     "bodyHeadLimbs": "ancient sage-singer, long white beard, wise eyes",
     "clothing": "long robe/cloak, belt",
     "weapons": "kantele, song, boat variant",
     "symbols": "kantele, song, boat variant",
     "colours": "white, lake blue, birch",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
     "mustNotChange": "Keep exactly: ancient sage-singer, long white beard, wise eyes; signature: kantele, song, boat variant; palette: white, lake blue, birch. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Song of Creation: sing a unit into being from fragments",
  "arena": "Birch forest, lake, northern lights, Pohjola ice in distance",
  "voice": "Rune-singing trochaic cadence, kantele, alliteration",
  "fusion": "Väinämöinen + Odin (Norse) = Old Singers of the North",
  "respect": "Kalevala is 19th-c compilation of oral poetry — state that; Sámi tradition is separate (own set), not Finnish.",
  "sources": "Kalevala (Lönnrot); Finnish Literature Society Kalevala guide; Karelian rune collections"
 },
 {
  "id": "baltic",
  "name": "Baltic — Dievas, Perkūnas & Saulė",
  "region": "Lithuania / Latvia / Old Prussia",
  "family": "Northern Europe",
  "phase": 2,
  "cards": [
   {
    "slug": "baltic-amber-gatherer",
    "name": "Amber Gatherer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles",
     "canonicalAppearance": "human coastal gatherer, basket of amber; linen garments, woven sash (pattern checked)",
     "bodyHeadLimbs": "human coastal gatherer, basket of amber",
     "clothing": "linen garments, woven sash (pattern checked)",
     "weapons": "amber, net",
     "symbols": "amber, net",
     "colours": "amber gold, linen white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
     "mustNotChange": "Keep exactly: human coastal gatherer, basket of amber; signature: amber, net; palette: amber gold, linen white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "baltic-aitvaras",
    "name": "Aitvaras",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles",
     "canonicalAppearance": "household spirit, fiery flying serpent/drake form; none",
     "bodyHeadLimbs": "household spirit, fiery flying serpent/drake form",
     "clothing": "none",
     "weapons": "grain/milk/gold gifts, fire trail",
     "symbols": "grain/milk/gold gifts, fire trail",
     "colours": "fire orange, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
     "mustNotChange": "Keep exactly: household spirit, fiery flying serpent/drake form; signature: grain/milk/gold gifts, fire trail; palette: fire orange, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "baltic-zemyna",
    "name": "Žemyna",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles",
     "canonicalAppearance": "earth goddess, mature, fertile fields; linen dress, woven sash, wreath variant",
     "bodyHeadLimbs": "earth goddess, mature, fertile fields",
     "clothing": "linen dress, woven sash, wreath variant",
     "weapons": "sheaves, earth, offering bowl",
     "symbols": "sheaves, earth, offering bowl",
     "colours": "earth brown, wheat gold, green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
     "mustNotChange": "Keep exactly: earth goddess, mature, fertile fields; signature: sheaves, earth, offering bowl; palette: earth brown, wheat gold, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "baltic-daina-of-fate",
    "name": "Daina of Fate",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles",
     "canonicalAppearance": "sung fate thread over cradle/field, cuckoo motif, no body; n/a",
     "bodyHeadLimbs": "sung fate thread over cradle/field, cuckoo motif, no body",
     "clothing": "n/a",
     "weapons": "thread, cuckoo, linden",
     "symbols": "thread, cuckoo, linden",
     "colours": "linden green, thread gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
     "mustNotChange": "Keep exactly: sung fate thread over cradle/field, cuckoo motif, no body; signature: thread, cuckoo, linden; palette: linden green, thread gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "baltic-velnias",
    "name": "Velnias",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles",
     "canonicalAppearance": "chthonic god, shapeshifter, cattle/dead associations — not simply 'devil' (Christian overlay noted); dark cloak, horned variant in folklore flagged",
     "bodyHeadLimbs": "chthonic god, shapeshifter, cattle/dead associations — not simply 'devil' (Christian overlay noted)",
     "clothing": "dark cloak, horned variant in folklore flagged",
     "weapons": "staff, cattle, underworld gate",
     "symbols": "staff, cattle, underworld gate",
     "colours": "black, earth, silver",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
     "mustNotChange": "Keep exactly: chthonic god, shapeshifter, cattle/dead associations — not simply 'devil' (Christian overlay noted); signature: staff, cattle, underworld gate; palette: black, earth, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "baltic-amber-sun-disc",
    "name": "Amber Sun Disc",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles",
     "canonicalAppearance": "amber disc with sun rays, Baltic amber; n/a",
     "bodyHeadLimbs": "amber disc with sun rays, Baltic amber",
     "clothing": "n/a",
     "weapons": "amber, sun",
     "symbols": "amber, sun",
     "colours": "amber gold, honey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
     "mustNotChange": "Keep exactly: amber disc with sun rays, Baltic amber; signature: amber, sun; palette: amber gold, honey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "baltic-saule",
    "name": "Saulė",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles",
     "canonicalAppearance": "sun goddess, radiant woman, chariot of copper horses; golden garments, crown/wreath",
     "bodyHeadLimbs": "sun goddess, radiant woman, chariot of copper horses",
     "clothing": "golden garments, crown/wreath",
     "weapons": "sun chariot, loom variant",
     "symbols": "sun chariot, loom variant",
     "colours": "gold, copper, dawn pink",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
     "mustNotChange": "Keep exactly: sun goddess, radiant woman, chariot of copper horses; signature: sun chariot, loom variant; palette: gold, copper, dawn pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "baltic-perkunas",
    "name": "Perkūnas",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles",
     "canonicalAppearance": "thunder god, red-bearded variant, goat chariot; cloak, armour variant",
     "bodyHeadLimbs": "thunder god, red-bearded variant, goat chariot",
     "clothing": "cloak, armour variant",
     "weapons": "axe/hammer, lightning, oak",
     "symbols": "axe/hammer, lightning, oak",
     "colours": "red, iron, storm blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
     "mustNotChange": "Keep exactly: thunder god, red-bearded variant, goat chariot; signature: axe/hammer, lightning, oak; palette: red, iron, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Laima's Thread: fate fixes one unit's health — it cannot fall below 1 this turn",
  "arena": "Oak grove, amber coast, sun chariot over fields",
  "voice": "Daina song cadence, Lithuanian/Latvian names distinguished, kokle/gusli",
  "fusion": "Perkūnas + Thor (Norse) = Oak Thunder",
  "respect": "Lithuanian vs Latvian vs Prussian distinguished; living Romuva/Dievturība respected; sources are songs/chronicles — mark reconstruction.",
  "sources": "Latvian dainas; Lithuanian folklore; Britannica Baltic religion; chronicles"
 },
 {
  "id": "hungarian",
  "name": "Hungarian — Turul & World Tree",
  "region": "Hungary / Carpathian Basin",
  "family": "Central Europe",
  "phase": 3,
  "cards": [
   {
    "slug": "hungarian-horse-archer",
    "name": "Horse Archer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art",
     "canonicalAppearance": "human steppe archer on horse, composite bow drawn; felt cap, tunic, boots",
     "bodyHeadLimbs": "human steppe archer on horse, composite bow drawn",
     "clothing": "felt cap, tunic, boots",
     "weapons": "composite bow, sabre, quiver",
     "symbols": "composite bow, sabre, quiver",
     "colours": "felt grey, leather, red accent",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
     "mustNotChange": "Keep exactly: human steppe archer on horse, composite bow drawn; signature: composite bow, sabre, quiver; palette: felt grey, leather, red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hungarian-tunder",
    "name": "Tündér",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art",
     "canonicalAppearance": "fairy woman, beautiful, nature-associated, dancing variant; flowing white garments, flower wreath",
     "bodyHeadLimbs": "fairy woman, beautiful, nature-associated, dancing variant",
     "clothing": "flowing white garments, flower wreath",
     "weapons": "nature magic, wishes",
     "symbols": "nature magic, wishes",
     "colours": "white, gold, meadow green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
     "mustNotChange": "Keep exactly: fairy woman, beautiful, nature-associated, dancing variant; signature: nature magic, wishes; palette: white, gold, meadow green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hungarian-hunor",
    "name": "Hunor",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art",
     "canonicalAppearance": "heroic ancestor hunter, youthful; hunter dress, cloak",
     "bodyHeadLimbs": "heroic ancestor hunter, youthful",
     "clothing": "hunter dress, cloak",
     "weapons": "bow, spear, stag chase motif",
     "symbols": "bow, spear, stag chase motif",
     "colours": "leather, forest green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
     "mustNotChange": "Keep exactly: heroic ancestor hunter, youthful; signature: bow, spear, stag chase motif; palette: leather, forest green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hungarian-regoles-chant",
    "name": "Regölés Chant",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art",
     "canonicalAppearance": "winter chant, miraculous stag with sun in antlers, no body; n/a",
     "bodyHeadLimbs": "winter chant, miraculous stag with sun in antlers, no body",
     "clothing": "n/a",
     "weapons": "stag, sun, stars",
     "symbols": "stag, sun, stars",
     "colours": "winter white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
     "mustNotChange": "Keep exactly: winter chant, miraculous stag with sun in antlers, no body; signature: stag, sun, stars; palette: winter white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hungarian-sarkany",
    "name": "Sárkány",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art",
     "canonicalAppearance": "dragon, 1-7 heads in tales — choose documented count per sheet, serpentine; none",
     "bodyHeadLimbs": "dragon, 1-7 heads in tales — choose documented count per sheet, serpentine",
     "clothing": "none",
     "weapons": "fire breath, cave hoard variant",
     "symbols": "fire breath, cave hoard variant",
     "colours": "green-black, fire orange",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
     "mustNotChange": "Keep exactly: dragon, 1-7 heads in tales — choose documented count per sheet, serpentine; signature: fire breath, cave hoard variant; palette: green-black, fire orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hungarian-golden-apple-of-vilagfa",
    "name": "Golden Apple of Világfa",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art",
     "canonicalAppearance": "golden apple from World Tree branches; n/a",
     "bodyHeadLimbs": "golden apple from World Tree branches",
     "clothing": "n/a",
     "weapons": "apple, tree branches",
     "symbols": "apple, tree branches",
     "colours": "gold, leaf green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
     "mustNotChange": "Keep exactly: golden apple from World Tree branches; signature: apple, tree branches; palette: gold, leaf green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hungarian-csodaszarvas",
    "name": "Csodaszarvas",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art",
     "canonicalAppearance": "miraculous stag, white/golden, sun between antlers, moon on breast in regölés; none",
     "bodyHeadLimbs": "miraculous stag, white/golden, sun between antlers, moon on breast in regölés",
     "clothing": "none",
     "weapons": "antlers, celestial marks",
     "symbols": "antlers, celestial marks",
     "colours": "white/gold, star silver",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
     "mustNotChange": "Keep exactly: miraculous stag, white/golden, sun between antlers, moon on breast in regölés; signature: antlers, celestial marks; palette: white/gold, star silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hungarian-turul",
    "name": "Turul",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art",
     "canonicalAppearance": "great falcon/eagle of prey, powerful wings, perched on World Tree; none",
     "bodyHeadLimbs": "great falcon/eagle of prey, powerful wings, perched on World Tree",
     "clothing": "none",
     "weapons": "talons, guidance, sword variant in later emblems flagged",
     "symbols": "talons, guidance, sword variant in later emblems flagged",
     "colours": "brown/gold, sky blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
     "mustNotChange": "Keep exactly: great falcon/eagle of prey, powerful wings, perched on World Tree; signature: talons, guidance, sword variant in later emblems flagged; palette: brown/gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "World Tree: units on three lanes gain tiered blessings (upper/middle/lower)",
  "arena": "World Tree Világfa, steppe, Danube bend, golden apples",
  "voice": "Hungarian epithets checked, tárogató/cimbalom, regölés chant flavour",
  "fusion": "Turul + Garuda (Hindu) = Sacred Birds (consultation-gated)",
  "respect": "Pre-Christian reconstruction from folklore/chronicles — mark honestly; Isten now also Christian God — handle naming with care (use Öregisten/Arany Atyácska variants with note).",
  "sources": "Hungarian chronicles (Anonymus, Kézai); folklore collections; archaeology of conquest-era art"
 },
 {
  "id": "basque",
  "name": "Basque — Mari of Anboto",
  "region": "Basque Country (Spain/France)",
  "family": "Western Europe",
  "phase": 3,
  "cards": [
   {
    "slug": "basque-shepherd-of-aralar",
    "name": "Shepherd of Aralar",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Barandiarán collections; Basque legends (Webster); place-name lore",
     "canonicalAppearance": "human shepherd, staff, mountain dog optional; wool garments, beret variant (period checked)",
     "bodyHeadLimbs": "human shepherd, staff, mountain dog optional",
     "clothing": "wool garments, beret variant (period checked)",
     "weapons": "staff, sling",
     "symbols": "staff, sling",
     "colours": "wool grey, green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
     "mustNotChange": "Keep exactly: human shepherd, staff, mountain dog optional; signature: staff, sling; palette: wool grey, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "basque-lamia",
    "name": "Lamia",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Barandiarán collections; Basque legends (Webster); place-name lore",
     "canonicalAppearance": "woman river spirit, bird feet (or fish tail regional), combing golden hair; flowing garments",
     "bodyHeadLimbs": "woman river spirit, bird feet (or fish tail regional), combing golden hair",
     "clothing": "flowing garments",
     "weapons": "golden comb, river",
     "symbols": "golden comb, river",
     "colours": "gold hair, river teal",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
     "mustNotChange": "Keep exactly: woman river spirit, bird feet (or fish tail regional), combing golden hair; signature: golden comb, river; palette: gold hair, river teal. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "basque-basajaun",
    "name": "Basajaun",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Barandiarán collections; Basque legends (Webster); place-name lore",
     "canonicalAppearance": "hairy wild man, lord of forest, one claw-shaped foot in some tales; hair-covered body, minimal garments",
     "bodyHeadLimbs": "hairy wild man, lord of forest, one claw-shaped foot in some tales",
     "clothing": "hair-covered body, minimal garments",
     "weapons": "staff, forest crafts, flock protection",
     "symbols": "staff, forest crafts, flock protection",
     "colours": "dark brown hair, forest green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
     "mustNotChange": "Keep exactly: hairy wild man, lord of forest, one claw-shaped foot in some tales; signature: staff, forest crafts, flock protection; palette: dark brown hair, forest green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "basque-storm-of-sugaar",
    "name": "Storm of Sugaar",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Barandiarán collections; Basque legends (Webster); place-name lore",
     "canonicalAppearance": "thunderstorm between peaks, serpent cloud, no body; n/a",
     "bodyHeadLimbs": "thunderstorm between peaks, serpent cloud, no body",
     "clothing": "n/a",
     "weapons": "lightning, cloud serpent",
     "symbols": "lightning, cloud serpent",
     "colours": "storm grey, lightning white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
     "mustNotChange": "Keep exactly: thunderstorm between peaks, serpent cloud, no body; signature: lightning, cloud serpent; palette: storm grey, lightning white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "basque-jentil",
    "name": "Jentil",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Barandiarán collections; Basque legends (Webster); place-name lore",
     "canonicalAppearance": "giant of old age, immense strength, megalith builder; rough garments",
     "bodyHeadLimbs": "giant of old age, immense strength, megalith builder",
     "clothing": "rough garments",
     "weapons": "boulder, megalith stones",
     "symbols": "boulder, megalith stones",
     "colours": "stone grey, earth",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
     "mustNotChange": "Keep exactly: giant of old age, immense strength, megalith builder; signature: boulder, megalith stones; palette: stone grey, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "basque-golden-comb-of-lamia",
    "name": "Golden Comb of Lamia",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Barandiarán collections; Basque legends (Webster); place-name lore",
     "canonicalAppearance": "golden comb, river motif; n/a",
     "bodyHeadLimbs": "golden comb, river motif",
     "clothing": "n/a",
     "weapons": "comb",
     "symbols": "comb",
     "colours": "gold, river teal",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
     "mustNotChange": "Keep exactly: golden comb, river motif; signature: comb; palette: gold, river teal. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "basque-sugaar",
    "name": "Sugaar",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Barandiarán collections; Basque legends (Webster); place-name lore",
     "canonicalAppearance": "serpent/dragon or man form — choose one, storm consort of Mari; scales or dark garments variant",
     "bodyHeadLimbs": "serpent/dragon or man form — choose one, storm consort of Mari",
     "clothing": "scales or dark garments variant",
     "weapons": "storm, lightning",
     "symbols": "storm, lightning",
     "colours": "black-green scales, storm blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
     "mustNotChange": "Keep exactly: serpent/dragon or man form — choose one, storm consort of Mari; signature: storm, lightning; palette: black-green scales, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "basque-mari",
    "name": "Mari",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Barandiarán collections; Basque legends (Webster); place-name lore",
     "canonicalAppearance": "supreme goddess, woman form with fiery hair variant, cave-dwelling, shape-shifter; elegant dark/red garments variant",
     "bodyHeadLimbs": "supreme goddess, woman form with fiery hair variant, cave-dwelling, shape-shifter",
     "clothing": "elegant dark/red garments variant",
     "weapons": "weather, justice, cave flame",
     "symbols": "weather, justice, cave flame",
     "colours": "red, black, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
     "mustNotChange": "Keep exactly: supreme goddess, woman form with fiery hair variant, cave-dwelling, shape-shifter; signature: weather, justice, cave flame; palette: red, black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Mari's Weather: choose rain (heal) or hail (damage) each turn",
  "arena": "Anboto cave peak, green Pyrenean valleys, cromlech stones",
  "voice": "Basque names checked, txistu and tambourine, mountain echo",
  "fusion": "Mari + Gaia (Greek) = Earth Mothers of Cave & Olympus",
  "respect": "Oral tradition via ethnographers (Barandiarán); Christian overlay noted; Euskara diacritics/names checked.",
  "sources": "Barandiarán collections; Basque legends (Webster); place-name lore"
 },
 {
  "id": "etruscan",
  "name": "Etruscan — Gods of the Twelve Cities",
  "region": "Etruria (Tuscany, Italy)",
  "family": "Classical Mediterranean",
  "phase": 3,
  "cards": [
   {
    "slug": "etruscan-etruscan-hoplite",
    "name": "Etruscan Hoplite",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans",
     "canonicalAppearance": "human warrior, Corinthian-style helmet variant; bronze cuirass, tunic",
     "bodyHeadLimbs": "human warrior, Corinthian-style helmet variant",
     "clothing": "bronze cuirass, tunic",
     "weapons": "spear, round shield",
     "symbols": "spear, round shield",
     "colours": "bronze, red, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
     "mustNotChange": "Keep exactly: human warrior, Corinthian-style helmet variant; signature: spear, round shield; palette: bronze, red, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "etruscan-vanth",
    "name": "Vanth",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans",
     "canonicalAppearance": "winged female death spirit, youthful, key/torch; short tunic, boots, wings",
     "bodyHeadLimbs": "winged female death spirit, youthful, key/torch",
     "clothing": "short tunic, boots, wings",
     "weapons": "key, torch, scroll variant",
     "symbols": "key, torch, scroll variant",
     "colours": "dark wings, gold, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
     "mustNotChange": "Keep exactly: winged female death spirit, youthful, key/torch; signature: key, torch, scroll variant; palette: dark wings, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "etruscan-charun",
    "name": "Charun",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans",
     "canonicalAppearance": "death demon, blue-grey skin variant, hooked nose, pointed ears in art; short tunic",
     "bodyHeadLimbs": "death demon, blue-grey skin variant, hooked nose, pointed ears in art",
     "clothing": "short tunic",
     "weapons": "mallet/hammer",
     "symbols": "mallet/hammer",
     "colours": "blue-grey, black, red",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
     "mustNotChange": "Keep exactly: death demon, blue-grey skin variant, hooked nose, pointed ears in art; signature: mallet/hammer; palette: blue-grey, black, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "etruscan-lightning-divination",
    "name": "Lightning Divination",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans",
     "canonicalAppearance": "lightning over templum sky divisions, no body; n/a",
     "bodyHeadLimbs": "lightning over templum sky divisions, no body",
     "clothing": "n/a",
     "weapons": "lightning, sky grid",
     "symbols": "lightning, sky grid",
     "colours": "storm blue, white, bronze",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
     "mustNotChange": "Keep exactly: lightning over templum sky divisions, no body; signature: lightning, sky grid; palette: storm blue, white, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "etruscan-turan",
    "name": "Turan",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans",
     "canonicalAppearance": "goddess of love, youthful, wings variant, dove/swan; flowing garments, jewellery",
     "bodyHeadLimbs": "goddess of love, youthful, wings variant, dove/swan",
     "clothing": "flowing garments, jewellery",
     "weapons": "dove, mirror",
     "symbols": "dove, mirror",
     "colours": "rose, gold, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
     "mustNotChange": "Keep exactly: goddess of love, youthful, wings variant, dove/swan; signature: dove, mirror; palette: rose, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "etruscan-bronze-liver",
    "name": "Bronze Liver",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans",
     "canonicalAppearance": "bronze liver model with inscribed regions (accurate layout or stylised-flagged); n/a",
     "bodyHeadLimbs": "bronze liver model with inscribed regions (accurate layout or stylised-flagged)",
     "clothing": "n/a",
     "weapons": "liver, inscriptions",
     "symbols": "liver, inscriptions",
     "colours": "bronze, patina green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
     "mustNotChange": "Keep exactly: bronze liver model with inscribed regions (accurate layout or stylised-flagged); signature: liver, inscriptions; palette: bronze, patina green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "etruscan-uni",
    "name": "Uni",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans",
     "canonicalAppearance": "supreme goddess, regal, goatskin cloak variant in art; long robe, diadem",
     "bodyHeadLimbs": "supreme goddess, regal, goatskin cloak variant in art",
     "clothing": "long robe, diadem",
     "weapons": "sceptre, goatskin, pomegranate variant",
     "symbols": "sceptre, goatskin, pomegranate variant",
     "colours": "white, gold, purple",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
     "mustNotChange": "Keep exactly: supreme goddess, regal, goatskin cloak variant in art; signature: sceptre, goatskin, pomegranate variant; palette: white, gold, purple. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "etruscan-tinia",
    "name": "Tinia",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans",
     "canonicalAppearance": "sky god, bearded, thunderbolt in hand; cloak, laurel variant",
     "bodyHeadLimbs": "sky god, bearded, thunderbolt in hand",
     "clothing": "cloak, laurel variant",
     "weapons": "triple thunderbolt, sceptre",
     "symbols": "triple thunderbolt, sceptre",
     "colours": "white, gold, storm blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
     "mustNotChange": "Keep exactly: sky god, bearded, thunderbolt in hand; signature: triple thunderbolt, sceptre; palette: white, gold, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Haruspicy: read the liver — preview opponent's next card",
  "arena": "Tufa tombs, bronze mirrors, cypress hills",
  "voice": "Etruscan names (fragmentary — flagged), aulos and lyre",
  "fusion": "Tinia + Jupiter (Roman) = Sky Kings of Etruria & Rome",
  "respect": "Language/fragmentary sources; Greek/Roman identifications are approximations, marked as such.",
  "sources": "Etruscan inscriptions; bronze liver of Piacenza; tomb paintings; Roman authors on Etruscans"
 },
 {
  "id": "sami",
  "name": "Sámi — Sun, Wind & Reindeer",
  "region": "Sápmi (Norway/Sweden/Finland/Russia)",
  "family": "Northern Europe",
  "phase": 4,
  "cards": [
   {
    "slug": "sami-reindeer-guardian",
    "name": "Reindeer Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship",
     "canonicalAppearance": "reindeer, large antlers, winter coat — animal form, no human costume; none",
     "bodyHeadLimbs": "reindeer, large antlers, winter coat — animal form, no human costume",
     "clothing": "none",
     "weapons": "antlers, aurora light",
     "symbols": "antlers, aurora light",
     "colours": "white/grey, aurora green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
     "mustNotChange": "Keep exactly: reindeer, large antlers, winter coat — animal form, no human costume; signature: antlers, aurora light; palette: white/grey, aurora green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sami-bieggolmai",
    "name": "Bieggolmai",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship",
     "canonicalAppearance": "wind god, man of winds, flowing form; wind-blown garments (consultant-checked)",
     "bodyHeadLimbs": "wind god, man of winds, flowing form",
     "clothing": "wind-blown garments (consultant-checked)",
     "weapons": "wind, weather",
     "symbols": "wind, weather",
     "colours": "wind grey, blue, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
     "mustNotChange": "Keep exactly: wind god, man of winds, flowing form; signature: wind, weather; palette: wind grey, blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sami-sarahkka",
    "name": "Sáráhkká",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship",
     "canonicalAppearance": "goddess of childbirth/fertility, hearth association; garments consultant-checked, no copied gákti patterns",
     "bodyHeadLimbs": "goddess of childbirth/fertility, hearth association",
     "clothing": "garments consultant-checked, no copied gákti patterns",
     "weapons": "hearth fire, cradle motif",
     "symbols": "hearth fire, cradle motif",
     "colours": "hearth orange, earth, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
     "mustNotChange": "Keep exactly: goddess of childbirth/fertility, hearth association; signature: hearth fire, cradle motif; palette: hearth orange, earth, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sami-aurora-veil",
    "name": "Aurora Veil",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship",
     "canonicalAppearance": "northern lights over tundra, no body; n/a",
     "bodyHeadLimbs": "northern lights over tundra, no body",
     "clothing": "n/a",
     "weapons": "aurora curtains",
     "symbols": "aurora curtains",
     "colours": "aurora green/purple, night blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
     "mustNotChange": "Keep exactly: northern lights over tundra, no body; signature: aurora curtains; palette: aurora green/purple, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sami-horagalles",
    "name": "Horagalles",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship",
     "canonicalAppearance": "thunder god, hammer-wielding variant; garments consultant-checked",
     "bodyHeadLimbs": "thunder god, hammer-wielding variant",
     "clothing": "garments consultant-checked",
     "weapons": "hammer, lightning, rainbow",
     "symbols": "hammer, lightning, rainbow",
     "colours": "storm blue, iron, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
     "mustNotChange": "Keep exactly: thunder god, hammer-wielding variant; signature: hammer, lightning, rainbow; palette: storm blue, iron, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sami-sun-disc-of-beaivi",
    "name": "Sun Disc of Beaivi",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship",
     "canonicalAppearance": "sun disc with rays — generic, not copied drum iconography; n/a",
     "bodyHeadLimbs": "sun disc with rays — generic, not copied drum iconography",
     "clothing": "n/a",
     "weapons": "sun disc",
     "symbols": "sun disc",
     "colours": "gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
     "mustNotChange": "Keep exactly: sun disc with rays — generic, not copied drum iconography; signature: sun disc; palette: gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sami-mattarahkka",
    "name": "Máttaráhkká",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship",
     "canonicalAppearance": "foremother goddess, earth/birth, mature dignity; garments consultant-checked",
     "bodyHeadLimbs": "foremother goddess, earth/birth, mature dignity",
     "clothing": "garments consultant-checked",
     "weapons": "earth, childbirth protection",
     "symbols": "earth, childbirth protection",
     "colours": "earth brown, white, red accent",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
     "mustNotChange": "Keep exactly: foremother goddess, earth/birth, mature dignity; signature: earth, childbirth protection; palette: earth brown, white, red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sami-beaivi",
    "name": "Beaivi",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship",
     "canonicalAppearance": "sun goddess/mother of humankind (gender varies by region — sheet specifies); radiant garments consultant-checked",
     "bodyHeadLimbs": "sun goddess/mother of humankind (gender varies by region — sheet specifies)",
     "clothing": "radiant garments consultant-checked",
     "weapons": "sun rays, reindeer along rays in tradition",
     "symbols": "sun rays, reindeer along rays in tradition",
     "colours": "gold, white, dawn pink",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
     "mustNotChange": "Keep exactly: sun goddess/mother of humankind (gender varies by region — sheet specifies); signature: sun rays, reindeer along rays in tradition; palette: gold, white, dawn pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Beaivi's Return: after darkness, dawn heals and reveals",
  "arena": "Tundra, reindeer herd, aurora, lavvu silhouette (respectful, not costume)",
  "voice": "Sámi languages distinguished, joik-inspired only with Sámi musician/consultant — never imitation joik as SFX",
  "fusion": "Beaivi + Saulė (Baltic) = Sun Mothers of the North",
  "respect": "LIVING Indigenous people: consultation required before production; no sacred drum designs copied, no gákti costume caricature, names vary by Sámi language/region.",
  "sources": "Sámi oral traditions; historical missionary records (biased — flagged); modern Sámi scholarship"
 },
 {
  "id": "inuit",
  "name": "Inuit — Sea Mother & Arctic Spirits",
  "region": "Inuit Nunangat / Arctic (Canada/Greenland/Alaska)",
  "family": "Arctic North America",
  "phase": 4,
  "cards": [
   {
    "slug": "inuit-qajaq-hunter",
    "name": "Qajaq Hunter",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art",
     "canonicalAppearance": "human hunter in qajaq, parka with fur trim (consultant-checked); sealskin parka, mittens",
     "bodyHeadLimbs": "human hunter in qajaq, parka with fur trim (consultant-checked)",
     "clothing": "sealskin parka, mittens",
     "weapons": "harpoon, qajaq paddle",
     "symbols": "harpoon, qajaq paddle",
     "colours": "sealskin brown, white fur, sea blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
     "mustNotChange": "Keep exactly: human hunter in qajaq, parka with fur trim (consultant-checked); signature: harpoon, qajaq paddle; palette: sealskin brown, white fur, sea blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inuit-nanook",
    "name": "Nanook",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art",
     "canonicalAppearance": "polar bear, immense, master of bears aspect; none",
     "bodyHeadLimbs": "polar bear, immense, master of bears aspect",
     "clothing": "none",
     "weapons": "claws, ice",
     "symbols": "claws, ice",
     "colours": "white, ice blue, black nose",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
     "mustNotChange": "Keep exactly: polar bear, immense, master of bears aspect; signature: claws, ice; palette: white, ice blue, black nose. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inuit-qailertetang",
    "name": "Qailertetang",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art",
     "canonicalAppearance": "weather spirit, companion of Sedna, guardian of animals; garments consultant-checked",
     "bodyHeadLimbs": "weather spirit, companion of Sedna, guardian of animals",
     "clothing": "garments consultant-checked",
     "weapons": "weather, fish/hunter protection",
     "symbols": "weather, fish/hunter protection",
     "colours": "sea green, white, grey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
     "mustNotChange": "Keep exactly: weather spirit, companion of Sedna, guardian of animals; signature: weather, fish/hunter protection; palette: sea green, white, grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inuit-sila-breath",
    "name": "Sila Breath",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art",
     "canonicalAppearance": "wind/breath over sea ice, spirit light, no body; n/a",
     "bodyHeadLimbs": "wind/breath over sea ice, spirit light, no body",
     "clothing": "n/a",
     "weapons": "wind, breath, aurora",
     "symbols": "wind, breath, aurora",
     "colours": "ice blue, white, aurora green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
     "mustNotChange": "Keep exactly: wind/breath over sea ice, spirit light, no body; signature: wind, breath, aurora; palette: ice blue, white, aurora green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inuit-pinga",
    "name": "Pinga",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art",
     "canonicalAppearance": "goddess of hunt/fertility/medicine in some traditions, celestial aspect; garments consultant-checked",
     "bodyHeadLimbs": "goddess of hunt/fertility/medicine in some traditions, celestial aspect",
     "clothing": "garments consultant-checked",
     "weapons": "caribou, healing",
     "symbols": "caribou, healing",
     "colours": "white, gold, tundra green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
     "mustNotChange": "Keep exactly: goddess of hunt/fertility/medicine in some traditions, celestial aspect; signature: caribou, healing; palette: white, gold, tundra green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inuit-oil-lamp",
    "name": "Oil Lamp (Qulliq)",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art",
     "canonicalAppearance": "soapstone oil lamp with flame, Sedna's lamp motif in some tellings; n/a",
     "bodyHeadLimbs": "soapstone oil lamp with flame, Sedna's lamp motif in some tellings",
     "clothing": "n/a",
     "weapons": "lamp flame",
     "symbols": "lamp flame",
     "colours": "soapstone grey, flame gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
     "mustNotChange": "Keep exactly: soapstone oil lamp with flame, Sedna's lamp motif in some tellings; signature: lamp flame; palette: soapstone grey, flame gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inuit-sila-silap-inua",
    "name": "Sila / Silap Inua",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art",
     "canonicalAppearance": "air/weather power, personified form varies — sheet specifies regional form; wind garments consultant-checked",
     "bodyHeadLimbs": "air/weather power, personified form varies — sheet specifies regional form",
     "clothing": "wind garments consultant-checked",
     "weapons": "wind, weather, breath",
     "symbols": "wind, weather, breath",
     "colours": "sky blue, white, grey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
     "mustNotChange": "Keep exactly: air/weather power, personified form varies — sheet specifies regional form; signature: wind, weather, breath; palette: sky blue, white, grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inuit-sedna",
    "name": "Sedna",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art",
     "canonicalAppearance": "sea mother, woman form with sea-animal associations, hair flowing in water — finger-origin story told dignified, not gore; sea garments consultant-checked",
     "bodyHeadLimbs": "sea mother, woman form with sea-animal associations, hair flowing in water — finger-origin story told dignified, not gore",
     "clothing": "sea garments consultant-checked",
     "weapons": "sea animals, oil lamp basin variant",
     "symbols": "sea animals, oil lamp basin variant",
     "colours": "deep sea blue, black hair, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
     "mustNotChange": "Keep exactly: sea mother, woman form with sea-animal associations, hair flowing in water — finger-origin story told dignified, not gore; signature: sea animals, oil lamp basin variant; palette: deep sea blue, black hair, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Sedna's Gift: sea animals arrive if taboos (game rules) are kept",
  "arena": "Sea ice, iceberg, qajaq, aurora over Arctic ocean",
  "voice": "Inuktitut names checked with speakers, throat-singing only by Inuit artists/consultant, drum dance respect",
  "fusion": "Sedna + Ran (Norse) = Sea Mothers (consultation-gated)",
  "respect": "LIVING Indigenous peoples: consultation required; regional names differ (Sedna/Nuliajuk/Sassuma Arnaa); no 'Eskimo' term, no igloo caricature.",
  "sources": "Inuit oral histories; Rasmussen expeditions (flagged colonial lens); modern Inuit scholarship/art"
 },
 {
  "id": "native-american",
  "name": "Native American — Named Nations (not one mythology)",
  "region": "North America — specific nations per card",
  "family": "Indigenous North America",
  "phase": 4,
  "cards": [
   {
    "slug": "native-american-sky-woman",
    "name": "Sky Woman (Haudenosaunee)",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources",
     "canonicalAppearance": "woman descending from Sky World, dignified; garments Haudenosaunee-consultant-checked",
     "bodyHeadLimbs": "woman descending from Sky World, dignified",
     "clothing": "garments Haudenosaunee-consultant-checked",
     "weapons": "seeds, turtle earth motif",
     "symbols": "seeds, turtle earth motif",
     "colours": "sky blue, white, earth",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
     "mustNotChange": "Keep exactly: woman descending from Sky World, dignified; signature: seeds, turtle earth motif; palette: sky blue, white, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "native-american-raven",
    "name": "Raven (Tlingit)",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources",
     "canonicalAppearance": "raven, black feathers, trickster/creator aspect in Tlingit tradition; none",
     "bodyHeadLimbs": "raven, black feathers, trickster/creator aspect in Tlingit tradition",
     "clothing": "none",
     "weapons": "light box motif (story-specific, consultant-checked)",
     "symbols": "light box motif (story-specific, consultant-checked)",
     "colours": "black, iridescent blue, light gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
     "mustNotChange": "Keep exactly: raven, black feathers, trickster/creator aspect in Tlingit tradition; signature: light box motif (story-specific, consultant-checked); palette: black, iridescent blue, light gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "native-american-hero-twins",
    "name": "Hero Twins (Diné)",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources",
     "canonicalAppearance": "twin youths, heroic, monster-slayer aspect — Diné consultant required; garments Diné-consultant-checked",
     "bodyHeadLimbs": "twin youths, heroic, monster-slayer aspect — Diné consultant required",
     "clothing": "garments Diné-consultant-checked",
     "weapons": "bow, lightning arrows variant",
     "symbols": "bow, lightning arrows variant",
     "colours": "turquoise, white, black",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
     "mustNotChange": "Keep exactly: twin youths, heroic, monster-slayer aspect — Diné consultant required; signature: bow, lightning arrows variant; palette: turquoise, white, black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "native-american-rain-blessing",
    "name": "Rain Blessing (Pueblo — nation specified at production)",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources",
     "canonicalAppearance": "rain over mesa and corn, no body — only with specific Pueblo consultation; n/a",
     "bodyHeadLimbs": "rain over mesa and corn, no body — only with specific Pueblo consultation",
     "clothing": "n/a",
     "weapons": "rain, corn",
     "symbols": "rain, corn",
     "colours": "rain blue, corn gold, mesa red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
     "mustNotChange": "Keep exactly: rain over mesa and corn, no body — only with specific Pueblo consultation; signature: rain, corn; palette: rain blue, corn gold, mesa red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "native-american-changing-woman",
    "name": "Changing Woman (Diné)",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources",
     "canonicalAppearance": "goddess/ancestor, seasonal youth-age cycle aspect; garments Diné-consultant-checked",
     "bodyHeadLimbs": "goddess/ancestor, seasonal youth-age cycle aspect",
     "clothing": "garments Diné-consultant-checked",
     "weapons": "corn, seasons, white shell motif",
     "symbols": "corn, seasons, white shell motif",
     "colours": "white shell, turquoise, corn gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
     "mustNotChange": "Keep exactly: goddess/ancestor, seasonal youth-age cycle aspect; signature: corn, seasons, white shell motif; palette: white shell, turquoise, corn gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "native-american-wampum-belt",
    "name": "Wampum Belt (Haudenosaunee)",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources",
     "canonicalAppearance": "woven shell belt with geometric pattern — diplomatic record, accurate/consultant-approved pattern only; n/a",
     "bodyHeadLimbs": "woven shell belt with geometric pattern — diplomatic record, accurate/consultant-approved pattern only",
     "clothing": "n/a",
     "weapons": "wampum beads",
     "symbols": "wampum beads",
     "colours": "white/purple shell",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
     "mustNotChange": "Keep exactly: woven shell belt with geometric pattern — diplomatic record, accurate/consultant-approved pattern only; signature: wampum beads; palette: white/purple shell. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "native-american-white-buffalo-calf-woman-provisional-sacred",
    "name": "White Buffalo Calf Woman (Lakota) — PROVISIONAL, sacred",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources",
     "canonicalAppearance": "sacred figure — depiction only with Lakota consultation/permission, otherwise replace card; garments Lakota-consultant-checked",
     "bodyHeadLimbs": "sacred figure — depiction only with Lakota consultation/permission, otherwise replace card",
     "clothing": "garments Lakota-consultant-checked",
     "weapons": "sacred pipe (only if permitted)",
     "symbols": "sacred pipe (only if permitted)",
     "colours": "white, red, black, yellow (direction colours if permitted)",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
     "mustNotChange": "Keep exactly: sacred figure — depiction only with Lakota consultation/permission, otherwise replace card; signature: sacred pipe (only if permitted); palette: white, red, black, yellow (direction colours if permitted). 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "native-american-coyote",
    "name": "Coyote (nation specified per sheet, e.g. Diné Ma'ii)",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources",
     "canonicalAppearance": "coyote, trickster, lean body, alert ears; none",
     "bodyHeadLimbs": "coyote, trickster, lean body, alert ears",
     "clothing": "none",
     "weapons": "trickster grin, desert",
     "symbols": "trickster grin, desert",
     "colours": "coyote tan, grey, desert red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
     "mustNotChange": "Keep exactly: coyote, trickster, lean body, alert ears; signature: trickster grin, desert; palette: coyote tan, grey, desert red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Council of Nations: each named tradition contributes a distinct blessing",
  "arena": "Landscape per card's nation — no generic 'plains' backdrop for all",
  "voice": "Each nation's language only with speaker/consultant; no generic chant SFX",
  "fusion": "Raven (Tlingit) + Coyote (Diné/others specified) = Tricksters, nation-labelled",
  "respect": "CRITICAL: hundreds of nations. Every card nation-labelled, consultation with that nation required, sacred/restricted stories excluded, no generic headdress/tipi stereotypes. Roster is provisional pending tribal consultation.",
  "sources": "Tribal nation sources first; published oral histories with permission; Smithsonian/NMAI resources"
 },
 {
  "id": "inca",
  "name": "Inca — Children of the Sun",
  "region": "Andes (Peru/Bolivia/Ecuador/Chile)",
  "family": "Andes",
  "phase": 2,
  "cards": [
   {
    "slug": "inca-chasqui-runner",
    "name": "Chasqui Runner",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology",
     "canonicalAppearance": "human messenger runner, lean, feather headdress variant; tunic unku with tocapu pattern (checked), sandals",
     "bodyHeadLimbs": "human messenger runner, lean, feather headdress variant",
     "clothing": "tunic unku with tocapu pattern (checked), sandals",
     "weapons": "quipu message cord, conch trumpet pututu",
     "symbols": "quipu message cord, conch trumpet pututu",
     "colours": "red, gold, tocapu colours",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
     "mustNotChange": "Keep exactly: human messenger runner, lean, feather headdress variant; signature: quipu message cord, conch trumpet pututu; palette: red, gold, tocapu colours. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inca-alpaca-guardian",
    "name": "Alpaca Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology",
     "canonicalAppearance": "alpaca, fluffy fleece, gentle face; woven ear tassels variant",
     "bodyHeadLimbs": "alpaca, fluffy fleece, gentle face",
     "clothing": "woven ear tassels variant",
     "weapons": "fleece, terraces",
     "symbols": "fleece, terraces",
     "colours": "white/brown fleece, red tassels",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
     "mustNotChange": "Keep exactly: alpaca, fluffy fleece, gentle face; signature: fleece, terraces; palette: white/brown fleece, red tassels. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inca-mama-quilla",
    "name": "Mama Quilla",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology",
     "canonicalAppearance": "moon goddess, silver disc, dignified; long dress, silver ornaments",
     "bodyHeadLimbs": "moon goddess, silver disc, dignified",
     "clothing": "long dress, silver ornaments",
     "weapons": "silver moon disc",
     "symbols": "silver moon disc",
     "colours": "silver, white, night blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
     "mustNotChange": "Keep exactly: moon goddess, silver disc, dignified; signature: silver moon disc; palette: silver, white, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inca-ayni-offering",
    "name": "Ayni Offering",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology",
     "canonicalAppearance": "coca leaves and chicha offering to Pachamama — respectful framing, consultant-checked; n/a",
     "bodyHeadLimbs": "coca leaves and chicha offering to Pachamama — respectful framing, consultant-checked",
     "clothing": "n/a",
     "weapons": "coca leaves, earth",
     "symbols": "coca leaves, earth",
     "colours": "earth brown, green, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
     "mustNotChange": "Keep exactly: coca leaves and chicha offering to Pachamama — respectful framing, consultant-checked; signature: coca leaves, earth; palette: earth brown, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inca-illapa",
    "name": "Illapa",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology",
     "canonicalAppearance": "thunder/weather god, warrior with sling in chronicles; tunic, ornaments",
     "bodyHeadLimbs": "thunder/weather god, warrior with sling in chronicles",
     "clothing": "tunic, ornaments",
     "weapons": "sling, lightning, rain jar variant",
     "symbols": "sling, lightning, rain jar variant",
     "colours": "storm blue, gold, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
     "mustNotChange": "Keep exactly: thunder/weather god, warrior with sling in chronicles; signature: sling, lightning, rain jar variant; palette: storm blue, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inca-quipu",
    "name": "Quipu",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology",
     "canonicalAppearance": "knotted cords record, coloured strings; n/a",
     "bodyHeadLimbs": "knotted cords record, coloured strings",
     "clothing": "n/a",
     "weapons": "knots, cords",
     "symbols": "knots, cords",
     "colours": "cotton colours, red, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
     "mustNotChange": "Keep exactly: knotted cords record, coloured strings; signature: knots, cords; palette: cotton colours, red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inca-pachamama",
    "name": "Pachamama",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology",
     "canonicalAppearance": "earth mother, mature goddess, mountain/field aspect; Andean dress consultant-checked",
     "bodyHeadLimbs": "earth mother, mature goddess, mountain/field aspect",
     "clothing": "Andean dress consultant-checked",
     "weapons": "earth, potatoes/corn, mountains",
     "symbols": "earth, potatoes/corn, mountains",
     "colours": "earth brown, green, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
     "mustNotChange": "Keep exactly: earth mother, mature goddess, mountain/field aspect; signature: earth, potatoes/corn, mountains; palette: earth brown, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "inca-inti",
    "name": "Inti",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology",
     "canonicalAppearance": "sun god, radiant face in golden disc, ray crown; golden garments, ear spools",
     "bodyHeadLimbs": "sun god, radiant face in golden disc, ray crown",
     "clothing": "golden garments, ear spools",
     "weapons": "sun disc, gold",
     "symbols": "sun disc, gold",
     "colours": "gold, sun yellow, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
     "mustNotChange": "Keep exactly: sun god, radiant face in golden disc, ray crown; signature: sun disc, gold; palette: gold, sun yellow, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Ayni Reciprocity: giving energy to allies returns greater blessing",
  "arena": "Machu Picchu terraces, Andean peaks, golden sun disc",
  "voice": "Quechua names checked, quena and drum, Inti Raymi dignity",
  "fusion": "Inti + Ra (Egyptian) = Sun Fathers",
  "respect": "Living Quechua/Aymara peoples; distinguish Inca state religion from Andean folk practice; no 'lost city' treasure framing.",
  "sources": "Garcilaso de la Vega; Guaman Poma; Cieza de León; Andean archaeology"
 },
 {
  "id": "mapuche",
  "name": "Mapuche — Pillan & Two Serpents",
  "region": "Wallmapu (Chile/Argentina)",
  "family": "Southern Cone",
  "phase": 3,
  "cards": [
   {
    "slug": "mapuche-mapuche-horseman",
    "name": "Mapuche Horseman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship",
     "canonicalAppearance": "human rider, poncho, headband; poncho makuñ (pattern checked), chiripa",
     "bodyHeadLimbs": "human rider, poncho, headband",
     "clothing": "poncho makuñ (pattern checked), chiripa",
     "weapons": "spear lanza, horse",
     "symbols": "spear lanza, horse",
     "colours": "poncho colours checked, leather",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
     "mustNotChange": "Keep exactly: human rider, poncho, headband; signature: spear lanza, horse; palette: poncho colours checked, leather. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mapuche-ngen-guardian",
    "name": "Ngen Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship",
     "canonicalAppearance": "nature spirit guardian of forest/river — form varies, sheet specifies; natural garments consultant-checked",
     "bodyHeadLimbs": "nature spirit guardian of forest/river — form varies, sheet specifies",
     "clothing": "natural garments consultant-checked",
     "weapons": "forest/river protection",
     "symbols": "forest/river protection",
     "colours": "forest green, river blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
     "mustNotChange": "Keep exactly: nature spirit guardian of forest/river — form varies, sheet specifies; signature: forest/river protection; palette: forest green, river blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mapuche-antu",
    "name": "Antü",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship",
     "canonicalAppearance": "sun spirit, masculine celestial aspect; radiant garments consultant-checked",
     "bodyHeadLimbs": "sun spirit, masculine celestial aspect",
     "clothing": "radiant garments consultant-checked",
     "weapons": "sun disc",
     "symbols": "sun disc",
     "colours": "gold, white, sky blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
     "mustNotChange": "Keep exactly: sun spirit, masculine celestial aspect; signature: sun disc; palette: gold, white, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mapuche-kai-kai-flood",
    "name": "Kai Kai Flood",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship",
     "canonicalAppearance": "sea rising, great serpent wave, no full body; n/a",
     "bodyHeadLimbs": "sea rising, great serpent wave, no full body",
     "clothing": "n/a",
     "weapons": "wave, serpent silhouette",
     "symbols": "wave, serpent silhouette",
     "colours": "sea blue, foam white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
     "mustNotChange": "Keep exactly: sea rising, great serpent wave, no full body; signature: wave, serpent silhouette; palette: sea blue, foam white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mapuche-kuyen",
    "name": "Küyen",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship",
     "canonicalAppearance": "moon spirit, feminine celestial aspect, Antü's partner in tradition; silver garments consultant-checked",
     "bodyHeadLimbs": "moon spirit, feminine celestial aspect, Antü's partner in tradition",
     "clothing": "silver garments consultant-checked",
     "weapons": "moon disc",
     "symbols": "moon disc",
     "colours": "silver, night blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
     "mustNotChange": "Keep exactly: moon spirit, feminine celestial aspect, Antü's partner in tradition; signature: moon disc; palette: silver, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mapuche-kultrun-provisional-sacred-drum",
    "name": "Kultrun — PROVISIONAL sacred drum",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship",
     "canonicalAppearance": "ceremonial drum with cosmogram — depiction only with Mapuche permission, otherwise replace; n/a",
     "bodyHeadLimbs": "ceremonial drum with cosmogram — depiction only with Mapuche permission, otherwise replace",
     "clothing": "n/a",
     "weapons": "drum cosmogram if permitted",
     "symbols": "drum cosmogram if permitted",
     "colours": "wood, hide, painted symbols if permitted",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
     "mustNotChange": "Keep exactly: ceremonial drum with cosmogram — depiction only with Mapuche permission, otherwise replace; signature: drum cosmogram if permitted; palette: wood, hide, painted symbols if permitted. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mapuche-tren-tren-vilu",
    "name": "Tren Tren Vilu",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship",
     "canonicalAppearance": "earth serpent, mountain-raising, protective; none",
     "bodyHeadLimbs": "earth serpent, mountain-raising, protective",
     "clothing": "none",
     "weapons": "mountains, earth",
     "symbols": "mountains, earth",
     "colours": "earth brown, green, stone",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
     "mustNotChange": "Keep exactly: earth serpent, mountain-raising, protective; signature: mountains, earth; palette: earth brown, green, stone. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mapuche-ngenechen",
    "name": "Ngenechen",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship",
     "canonicalAppearance": "supreme fourfold being (old/young, man/woman) — depiction consultant-gated, possibly light/four-figure form; garments consultant-checked",
     "bodyHeadLimbs": "supreme fourfold being (old/young, man/woman) — depiction consultant-gated, possibly light/four-figure form",
     "clothing": "garments consultant-checked",
     "weapons": "creation, balance",
     "symbols": "creation, balance",
     "colours": "white, gold, fourfold colours consultant-set",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
     "mustNotChange": "Keep exactly: supreme fourfold being (old/young, man/woman) — depiction consultant-gated, possibly light/four-figure form; signature: creation, balance; palette: white, gold, fourfold colours consultant-set. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Balance of Serpents: flood and mountain alternate each turn",
  "arena": "Araucaria forest, volcano, Pacific coast, rewe (sacred — consultant-checked depiction)",
  "voice": "Mapudungun names checked, kultrun only with Mapuche consultant/musician",
  "fusion": "Tren Tren + Jörmungandr (Norse) = World Serpents of Land & Sea",
  "respect": "LIVING Indigenous people: consultation required; machi/kultrun sacred — no costume imitation; Ngenechen fourfold nature respected.",
  "sources": "Mapuche oral tradition; Rosales early record (flagged); modern Mapuche scholarship"
 },
 {
  "id": "guarani",
  "name": "Guarani — Tupã & Seven Monsters",
  "region": "Paraguay / Brazil / Argentina / Bolivia",
  "family": "South America",
  "phase": 3,
  "cards": [
   {
    "slug": "guarani-yerba-mate-guardian",
    "name": "Yerba Mate Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged",
     "canonicalAppearance": "human gatherer, basket of mate leaves; simple garments consultant-checked",
     "bodyHeadLimbs": "human gatherer, basket of mate leaves",
     "clothing": "simple garments consultant-checked",
     "weapons": "mate gourd, leaves",
     "symbols": "mate gourd, leaves",
     "colours": "mate green, earth",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
     "mustNotChange": "Keep exactly: human gatherer, basket of mate leaves; signature: mate gourd, leaves; palette: mate green, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "guarani-pombero",
    "name": "Pombero",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged",
     "canonicalAppearance": "mischievous forest spirit, small hairy man variant, nocturnal; ragged garments, hat variant",
     "bodyHeadLimbs": "mischievous forest spirit, small hairy man variant, nocturnal",
     "clothing": "ragged garments, hat variant",
     "weapons": "forest mischief, whistle",
     "symbols": "forest mischief, whistle",
     "colours": "dark brown, night green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
     "mustNotChange": "Keep exactly: mischievous forest spirit, small hairy man variant, nocturnal; signature: forest mischief, whistle; palette: dark brown, night green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "guarani-jasy-jatere",
    "name": "Jasy Jatere",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged",
     "canonicalAppearance": "fair child spirit, golden hair in tales, staff; white garments",
     "bodyHeadLimbs": "fair child spirit, golden hair in tales, staff",
     "clothing": "white garments",
     "weapons": "magic staff, siesta sleep, mate protection",
     "symbols": "magic staff, siesta sleep, mate protection",
     "colours": "gold hair, white, mate green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
     "mustNotChange": "Keep exactly: fair child spirit, golden hair in tales, staff; signature: magic staff, siesta sleep, mate protection; palette: gold hair, white, mate green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "guarani-siesta-sleep",
    "name": "Siesta Sleep",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged",
     "canonicalAppearance": "midday heat haze, forest stillness, no body; n/a",
     "bodyHeadLimbs": "midday heat haze, forest stillness, no body",
     "clothing": "n/a",
     "weapons": "sun, hammock motif",
     "symbols": "sun, hammock motif",
     "colours": "heat gold, forest green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
     "mustNotChange": "Keep exactly: midday heat haze, forest stillness, no body; signature: sun, hammock motif; palette: heat gold, forest green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "guarani-teju-jagua",
    "name": "Teju Jagua",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged",
     "canonicalAppearance": "lizard with dog head(s), fiery eyes, cave/fruit guardian; none",
     "bodyHeadLimbs": "lizard with dog head(s), fiery eyes, cave/fruit guardian",
     "clothing": "none",
     "weapons": "flame eyes, cavern",
     "symbols": "flame eyes, cavern",
     "colours": "lizard green, flame orange",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
     "mustNotChange": "Keep exactly: lizard with dog head(s), fiery eyes, cave/fruit guardian; signature: flame eyes, cavern; palette: lizard green, flame orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "guarani-yerba-mate-gourd",
    "name": "Yerba Mate Gourd",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged",
     "canonicalAppearance": "mate gourd with bombilla straw; n/a",
     "bodyHeadLimbs": "mate gourd with bombilla straw",
     "clothing": "n/a",
     "weapons": "gourd, mate leaves",
     "symbols": "gourd, mate leaves",
     "colours": "gourd brown, mate green, silver",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
     "mustNotChange": "Keep exactly: mate gourd with bombilla straw; signature: gourd, mate leaves; palette: gourd brown, mate green, silver. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "guarani-arasy",
    "name": "Arasy",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged",
     "canonicalAppearance": "moon goddess/co-creator in Paraguayan telling, radiant; flowing garments consultant-checked",
     "bodyHeadLimbs": "moon goddess/co-creator in Paraguayan telling, radiant",
     "clothing": "flowing garments consultant-checked",
     "weapons": "moon, creation light",
     "symbols": "moon, creation light",
     "colours": "moon silver, white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
     "mustNotChange": "Keep exactly: moon goddess/co-creator in Paraguayan telling, radiant; signature: moon, creation light; palette: moon silver, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "guarani-tupa",
    "name": "Tupã",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged",
     "canonicalAppearance": "supreme creator, thunder/sun associations — depiction consultant-gated; radiant garments consultant-checked",
     "bodyHeadLimbs": "supreme creator, thunder/sun associations — depiction consultant-gated",
     "clothing": "radiant garments consultant-checked",
     "weapons": "thunder, creation",
     "symbols": "thunder, creation",
     "colours": "gold, white, storm blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
     "mustNotChange": "Keep exactly: supreme creator, thunder/sun associations — depiction consultant-gated; signature: thunder, creation; palette: gold, white, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Land Without Evil: heal and purify a lane each festival turn",
  "arena": "Atlantic forest, yerba mate grove, Iguazu mist",
  "voice": "Guarani names checked, harp and guitar, oral-story cadence",
  "fusion": "Jasy Jatere + Kitsune (Japanese) = Child-Spirits of Forest (dignified)",
  "respect": "Living Guarani peoples; Jesuit-recorded sources flagged; monsters not as horror caricature of Indigenous belief.",
  "sources": "Guarani oral tradition; Ayvu Rapyta (Mbya sacred text — restricted use, consultant); Jesuit records flagged"
 },
 {
  "id": "yoruba",
  "name": "Yoruba — Orisha of Ife",
  "region": "Yorubaland (Nigeria/Benin/Togo) + diaspora",
  "family": "West Africa",
  "phase": 2,
  "cards": [
   {
    "slug": "yoruba-osun-river-maiden",
    "name": "Osun River Maiden",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes",
     "canonicalAppearance": "woman devotee by river, dignified — not orisha herself; yellow/white garments, brass ornaments",
     "bodyHeadLimbs": "woman devotee by river, dignified — not orisha herself",
     "clothing": "yellow/white garments, brass ornaments",
     "weapons": "river calabash, fan abebe variant",
     "symbols": "river calabash, fan abebe variant",
     "colours": "Osun yellow/gold, white, brass",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
     "mustNotChange": "Keep exactly: woman devotee by river, dignified — not orisha herself; signature: river calabash, fan abebe variant; palette: Osun yellow/gold, white, brass. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "yoruba-eshu-messenger",
    "name": "Eshu Messenger",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes",
     "canonicalAppearance": "trickster messenger orisha, youthful/elder variants, curved hair tuft in art; red/black garments variant (checked)",
     "bodyHeadLimbs": "trickster messenger orisha, youthful/elder variants, curved hair tuft in art",
     "clothing": "red/black garments variant (checked)",
     "weapons": "cudgel, cowries, crossroads",
     "symbols": "cudgel, cowries, crossroads",
     "colours": "red, black, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
     "mustNotChange": "Keep exactly: trickster messenger orisha, youthful/elder variants, curved hair tuft in art; signature: cudgel, cowries, crossroads; palette: red, black, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "yoruba-ogun",
    "name": "Ogun",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes",
     "canonicalAppearance": "orisha of iron/war/technology, muscular, smith aspect; iron/leather garments, palm fronds mariwo",
     "bodyHeadLimbs": "orisha of iron/war/technology, muscular, smith aspect",
     "clothing": "iron/leather garments, palm fronds mariwo",
     "weapons": "machete, iron tools, dog companion variant",
     "symbols": "machete, iron tools, dog companion variant",
     "colours": "iron, green palm, red accent",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
     "mustNotChange": "Keep exactly: orisha of iron/war/technology, muscular, smith aspect; signature: machete, iron tools, dog companion variant; palette: iron, green palm, red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "yoruba-thunderstone-of-shango",
    "name": "Thunderstone of Shango",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes",
     "canonicalAppearance": "lightning bolt splitting tree, thunderstones, no body; n/a",
     "bodyHeadLimbs": "lightning bolt splitting tree, thunderstones, no body",
     "clothing": "n/a",
     "weapons": "lightning, double axe motif",
     "symbols": "lightning, double axe motif",
     "colours": "storm red/white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
     "mustNotChange": "Keep exactly: lightning bolt splitting tree, thunderstones, no body; signature: lightning, double axe motif; palette: storm red/white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "yoruba-yemoja",
    "name": "Yemoja",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes",
     "canonicalAppearance": "mother orisha of waters, regal, flowing; blue/white garments, coral beads",
     "bodyHeadLimbs": "mother orisha of waters, regal, flowing",
     "clothing": "blue/white garments, coral beads",
     "weapons": "water, fan, fish variant",
     "symbols": "water, fan, fish variant",
     "colours": "ocean blue, white, coral",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
     "mustNotChange": "Keep exactly: mother orisha of waters, regal, flowing; signature: water, fan, fish variant; palette: ocean blue, white, coral. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "yoruba-opon-ifa-divination-tray",
    "name": "Opon Ifa Divination Tray",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes",
     "canonicalAppearance": "carved wooden divination tray — sacred: depiction consultant-gated; n/a",
     "bodyHeadLimbs": "carved wooden divination tray — sacred: depiction consultant-gated",
     "clothing": "n/a",
     "weapons": "tray carvings if permitted",
     "symbols": "tray carvings if permitted",
     "colours": "wood brown, palm nut",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
     "mustNotChange": "Keep exactly: carved wooden divination tray — sacred: depiction consultant-gated; signature: tray carvings if permitted; palette: wood brown, palm nut. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "yoruba-oshun",
    "name": "Oshun",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes",
     "canonicalAppearance": "orisha of sweet waters/love, radiant, brass jewellery; yellow/gold garments, coral, brass",
     "bodyHeadLimbs": "orisha of sweet waters/love, radiant, brass jewellery",
     "clothing": "yellow/gold garments, coral, brass",
     "weapons": "abebe fan, mirror, river",
     "symbols": "abebe fan, mirror, river",
     "colours": "gold, yellow, coral",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
     "mustNotChange": "Keep exactly: orisha of sweet waters/love, radiant, brass jewellery; signature: abebe fan, mirror, river; palette: gold, yellow, coral. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "yoruba-shango",
    "name": "Shango",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes",
     "canonicalAppearance": "orisha of thunder/kingship, royal, double-axe emblem; red/white royal garments, crown variant",
     "bodyHeadLimbs": "orisha of thunder/kingship, royal, double-axe emblem",
     "clothing": "red/white royal garments, crown variant",
     "weapons": "ose double axe, lightning, bata drum motif",
     "symbols": "ose double axe, lightning, bata drum motif",
     "colours": "red, white, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
     "mustNotChange": "Keep exactly: orisha of thunder/kingship, royal, double-axe emblem; signature: ose double axe, lightning, bata drum motif; palette: red, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Àṣẹ Flow: energy spent returns as blessing to another unit",
  "arena": "Ife bronze court, Osun river grove, thunder hills",
  "voice": "Yoruba names/tones checked, dùndún talking drum by Yoruba musicians/consultant",
  "fusion": "Shango + Thor (Norse) = Thunder Kings",
  "respect": "LIVING religion (Ifa/Orisha + diaspora Candomblé/Santería): priest/consultant review, no sacred ritual imitation, epithets dignified, colour symbolism accurate per orisha.",
  "sources": "Ifa corpus (consultant-mediated); Yoruba oral histories; Ife/Benin bronzes"
 },
 {
  "id": "akan",
  "name": "Akan — Nyame, Asase Yaa & Anansi",
  "region": "Ghana / Côte d'Ivoire",
  "family": "West Africa",
  "phase": 3,
  "cards": [
   {
    "slug": "akan-kente-weaver",
    "name": "Kente Weaver",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship",
     "canonicalAppearance": "human weaver at loom, dignified; kente cloth (pattern meaning checked)",
     "bodyHeadLimbs": "human weaver at loom, dignified",
     "clothing": "kente cloth (pattern meaning checked)",
     "weapons": "loom, shuttle",
     "symbols": "loom, shuttle",
     "colours": "kente gold/green/red checked",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
     "mustNotChange": "Keep exactly: human weaver at loom, dignified; signature: loom, shuttle; palette: kente gold/green/red checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akan-mmoatia",
    "name": "Mmoatia",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship",
     "canonicalAppearance": "forest dwarf spirit, protective, feet turned variant in tales; forest garments",
     "bodyHeadLimbs": "forest dwarf spirit, protective, feet turned variant in tales",
     "clothing": "forest garments",
     "weapons": "forest protection, herbs",
     "symbols": "forest protection, herbs",
     "colours": "forest green, earth",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
     "mustNotChange": "Keep exactly: forest dwarf spirit, protective, feet turned variant in tales; signature: forest protection, herbs; palette: forest green, earth. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akan-bia",
    "name": "Bia",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship",
     "canonicalAppearance": "river/wilderness god, son of Nyame/Asase in tradition; garments consultant-checked",
     "bodyHeadLimbs": "river/wilderness god, son of Nyame/Asase in tradition",
     "clothing": "garments consultant-checked",
     "weapons": "Bia river, wilderness",
     "symbols": "Bia river, wilderness",
     "colours": "river blue, forest green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
     "mustNotChange": "Keep exactly: river/wilderness god, son of Nyame/Asase in tradition; signature: Bia river, wilderness; palette: river blue, forest green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akan-sky-god-s-stories",
    "name": "Sky God's Stories",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship",
     "canonicalAppearance": "stories descending on spider thread from sky, no body; n/a",
     "bodyHeadLimbs": "stories descending on spider thread from sky, no body",
     "clothing": "n/a",
     "weapons": "spider thread, story calabash variant",
     "symbols": "spider thread, story calabash variant",
     "colours": "sky blue, gold thread",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
     "mustNotChange": "Keep exactly: stories descending on spider thread from sky, no body; signature: spider thread, story calabash variant; palette: sky blue, gold thread. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akan-tano",
    "name": "Tano",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship",
     "canonicalAppearance": "river god of war/lightning, royal aspect; garments consultant-checked, gold ornaments",
     "bodyHeadLimbs": "river god of war/lightning, royal aspect",
     "clothing": "garments consultant-checked, gold ornaments",
     "weapons": "Tano river, lightning, sword variant",
     "symbols": "Tano river, lightning, sword variant",
     "colours": "gold, river blue, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
     "mustNotChange": "Keep exactly: river god of war/lightning, royal aspect; signature: Tano river, lightning, sword variant; palette: gold, river blue, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akan-sika-dwa-provisional-sacred",
    "name": "Sika Dwa — PROVISIONAL sacred",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship",
     "canonicalAppearance": "Golden Stool — sacred soul of Asante nation: depiction only with Asante consultation, otherwise replace with brass goldweight; n/a",
     "bodyHeadLimbs": "Golden Stool — sacred soul of Asante nation: depiction only with Asante consultation, otherwise replace with brass goldweight",
     "clothing": "n/a",
     "weapons": "stool if permitted / goldweight",
     "symbols": "stool if permitted / goldweight",
     "colours": "gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
     "mustNotChange": "Keep exactly: Golden Stool — sacred soul of Asante nation: depiction only with Asante consultation, otherwise replace with brass goldweight; signature: stool if permitted / goldweight; palette: gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akan-asase-yaa",
    "name": "Asase Yaa",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship",
     "canonicalAppearance": "earth mother goddess, elder/youthful aspects (Yaa/Afua); garments consultant-checked",
     "bodyHeadLimbs": "earth mother goddess, elder/youthful aspects (Yaa/Afua)",
     "clothing": "garments consultant-checked",
     "weapons": "earth, fertility, truth",
     "symbols": "earth, fertility, truth",
     "colours": "earth brown, green, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
     "mustNotChange": "Keep exactly: earth mother goddess, elder/youthful aspects (Yaa/Afua); signature: earth, fertility, truth; palette: earth brown, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akan-anansi",
    "name": "Anansi",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship",
     "canonicalAppearance": "spider trickster, spider or spider-man form — sheet specifies, wise storyteller; none / garments variant",
     "bodyHeadLimbs": "spider trickster, spider or spider-man form — sheet specifies, wise storyteller",
     "clothing": "none / garments variant",
     "weapons": "web, story calabash",
     "symbols": "web, story calabash",
     "colours": "black/brown spider, gold web",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
     "mustNotChange": "Keep exactly: spider trickster, spider or spider-man form — sheet specifies, wise storyteller; signature: web, story calabash; palette: black/brown spider, gold web. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Anansi's Stories: steal a story — copy opponent's last spell",
  "arena": "Kente courtyard, rainforest, golden stool court (sacred — careful)",
  "voice": "Twi names checked, fontomfrom drums consultant, Anansesem storytelling frame",
  "fusion": "Anansi + Loki (Norse) = Trickster Storytellers",
  "respect": "LIVING Akan religion/culture: Golden Stool sacred — never as loot/seat prop; kente patterns have meanings — checked, not random.",
  "sources": "Akan oral tradition; Rattray (colonial lens flagged); modern Ghanaian scholarship"
 },
 {
  "id": "zulu",
  "name": "Zulu — Creator & Rain Princess",
  "region": "KwaZulu-Natal, South Africa",
  "family": "Southern Africa",
  "phase": 3,
  "cards": [
   {
    "slug": "zulu-reed-bed-emergence",
    "name": "Reed Bed Emergence",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship",
     "canonicalAppearance": "first people emerging from reeds (uThlanga) — dignified origin form; minimal garments consultant-checked",
     "bodyHeadLimbs": "first people emerging from reeds (uThlanga) — dignified origin form",
     "clothing": "minimal garments consultant-checked",
     "weapons": "reeds, dawn light",
     "symbols": "reeds, dawn light",
     "colours": "reed green, dawn gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
     "mustNotChange": "Keep exactly: first people emerging from reeds (uThlanga) — dignified origin form; signature: reeds, dawn light; palette: reed green, dawn gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "zulu-inkanyamba",
    "name": "Inkanyamba",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship",
     "canonicalAppearance": "giant eel/serpent of waterfall pools, horse-like head variant, storm bringer; none",
     "bodyHeadLimbs": "giant eel/serpent of waterfall pools, horse-like head variant, storm bringer",
     "clothing": "none",
     "weapons": "waterfall, tornado storm",
     "symbols": "waterfall, tornado storm",
     "colours": "dark eel, storm grey, foam",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
     "mustNotChange": "Keep exactly: giant eel/serpent of waterfall pools, horse-like head variant, storm bringer; signature: waterfall, tornado storm; palette: dark eel, storm grey, foam. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "zulu-nomhoyi",
    "name": "Nomhoyi",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship",
     "canonicalAppearance": "river goddess aspect in sources — verify variant; garments consultant-checked",
     "bodyHeadLimbs": "river goddess aspect in sources — verify variant",
     "clothing": "garments consultant-checked",
     "weapons": "river, water vessel",
     "symbols": "river, water vessel",
     "colours": "river blue, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
     "mustNotChange": "Keep exactly: river goddess aspect in sources — verify variant; signature: river, water vessel; palette: river blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "zulu-chameleon-message",
    "name": "Chameleon Message",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship",
     "canonicalAppearance": "chameleon carrying message slowly, lizard overtaking — death-origin tale, dignified; n/a",
     "bodyHeadLimbs": "chameleon carrying message slowly, lizard overtaking — death-origin tale, dignified",
     "clothing": "n/a",
     "weapons": "chameleon, lizard, path",
     "symbols": "chameleon, lizard, path",
     "colours": "green, earth, sun gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
     "mustNotChange": "Keep exactly: chameleon carrying message slowly, lizard overtaking — death-origin tale, dignified; signature: chameleon, lizard, path; palette: green, earth, sun gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "zulu-impundulu",
    "name": "Impundulu",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship",
     "canonicalAppearance": "lightning bird, black/white plumage, storm aspect — witchcraft associations handled carefully, consultant; none",
     "bodyHeadLimbs": "lightning bird, black/white plumage, storm aspect — witchcraft associations handled carefully, consultant",
     "clothing": "none",
     "weapons": "lightning, storm",
     "symbols": "lightning, storm",
     "colours": "black, white, lightning",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
     "mustNotChange": "Keep exactly: lightning bird, black/white plumage, storm aspect — witchcraft associations handled carefully, consultant; signature: lightning, storm; palette: black, white, lightning. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "zulu-isihlangu-shield",
    "name": "Isihlangu Shield",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship",
     "canonicalAppearance": "cowhide war shield, Nguni cattle pattern (checked); n/a",
     "bodyHeadLimbs": "cowhide war shield, Nguni cattle pattern (checked)",
     "clothing": "n/a",
     "weapons": "shield, spear motif",
     "symbols": "shield, spear motif",
     "colours": "cowhide brown/white/black",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
     "mustNotChange": "Keep exactly: cowhide war shield, Nguni cattle pattern (checked); signature: shield, spear motif; palette: cowhide brown/white/black. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "zulu-nomkhubulwane",
    "name": "Nomkhubulwane",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship",
     "canonicalAppearance": "rain/rainbow/agriculture goddess, Princess of the Sky; garments consultant-checked, calabash",
     "bodyHeadLimbs": "rain/rainbow/agriculture goddess, Princess of the Sky",
     "clothing": "garments consultant-checked, calabash",
     "weapons": "rainbow, rain, calabash, beer invention motif",
     "symbols": "rainbow, rain, calabash, beer invention motif",
     "colours": "rainbow, green, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
     "mustNotChange": "Keep exactly: rain/rainbow/agriculture goddess, Princess of the Sky; signature: rainbow, rain, calabash, beer invention motif; palette: rainbow, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "zulu-unkulunkulu",
    "name": "Unkulunkulu",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship",
     "canonicalAppearance": "creator/first ancestor, elder dignity — depiction consultant-gated, possibly reed/light form; garments consultant-checked",
     "bodyHeadLimbs": "creator/first ancestor, elder dignity — depiction consultant-gated, possibly reed/light form",
     "clothing": "garments consultant-checked",
     "weapons": "reeds, creation",
     "symbols": "reeds, creation",
     "colours": "white, gold, reed green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
     "mustNotChange": "Keep exactly: creator/first ancestor, elder dignity — depiction consultant-gated, possibly reed/light form; signature: reeds, creation; palette: white, gold, reed green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Rain Princess Blessing: rain heals fields and units",
  "arena": "Drakensberg foothills, waterfall pool, reed bed dawn",
  "voice": "isiZulu names/clicks checked with speakers, maskandi/ingoma only consultant-led",
  "fusion": "Nomkhubulwane + Demeter (Greek) = Rain & Harvest Mothers",
  "respect": "LIVING Zulu culture/religion; ancestor reverence (amadlozi) dignified, no 'witch doctor' stereotype, sangoma depiction consultant-gated.",
  "sources": "Callaway Religious System of the Amazulu (missionary lens flagged); Zulu oral histories; modern scholarship"
 },
 {
  "id": "ethiopian",
  "name": "Ethiopian — Aksum, Sheba & Highland Spirits",
  "region": "Ethiopia / Horn of Africa",
  "family": "East Africa",
  "phase": 3,
  "cards": [
   {
    "slug": "ethiopian-aksumite-spearman",
    "name": "Aksumite Spearman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections",
     "canonicalAppearance": "human warrior, curly hair variant; tunic, cloak, shield",
     "bodyHeadLimbs": "human warrior, curly hair variant",
     "clothing": "tunic, cloak, shield",
     "weapons": "spear, round shield",
     "symbols": "spear, round shield",
     "colours": "white, red, bronze",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
     "mustNotChange": "Keep exactly: human warrior, curly hair variant; signature: spear, round shield; palette: white, red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ethiopian-gelada-guardian",
    "name": "Gelada Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections",
     "canonicalAppearance": "gelada monkey, mane, chest patch; none",
     "bodyHeadLimbs": "gelada monkey, mane, chest patch",
     "clothing": "none",
     "weapons": "mountain grass, chest display",
     "symbols": "mountain grass, chest display",
     "colours": "brown mane, red chest",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
     "mustNotChange": "Keep exactly: gelada monkey, mane, chest patch; signature: mountain grass, chest display; palette: brown mane, red chest. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ethiopian-makeda-queen-of-sheba",
    "name": "Makeda, Queen of Sheba",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections",
     "canonicalAppearance": "regal queen, dignified, Ethiopian tradition form; royal garments, crown, jewellery (checked)",
     "bodyHeadLimbs": "regal queen, dignified, Ethiopian tradition form",
     "clothing": "royal garments, crown, jewellery (checked)",
     "weapons": "sceptre, gifts, caravan motif",
     "symbols": "sceptre, gifts, caravan motif",
     "colours": "gold, white, deep red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
     "mustNotChange": "Keep exactly: regal queen, dignified, Ethiopian tradition form; signature: sceptre, gifts, caravan motif; palette: gold, white, deep red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ethiopian-processional-cross-blessing",
    "name": "Processional Cross Blessing",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections",
     "canonicalAppearance": "processional cross light, incense — Orthodox sacred: consultant-gated, reverent; n/a",
     "bodyHeadLimbs": "processional cross light, incense — Orthodox sacred: consultant-gated, reverent",
     "clothing": "n/a",
     "weapons": "cross, incense",
     "symbols": "cross, incense",
     "colours": "gold, white, incense smoke",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
     "mustNotChange": "Keep exactly: processional cross light, incense — Orthodox sacred: consultant-gated, reverent; signature: cross, incense; palette: gold, white, incense smoke. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ethiopian-zar-spirit-provisional",
    "name": "Zar Spirit — PROVISIONAL",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections",
     "canonicalAppearance": "spirit affliction tradition — depiction only with Ethiopian consultant, avoid exoticising; garments consultant-checked",
     "bodyHeadLimbs": "spirit affliction tradition — depiction only with Ethiopian consultant, avoid exoticising",
     "clothing": "garments consultant-checked",
     "weapons": "drum, incense variant",
     "symbols": "drum, incense variant",
     "colours": "red, white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
     "mustNotChange": "Keep exactly: spirit affliction tradition — depiction only with Ethiopian consultant, avoid exoticising; signature: drum, incense variant; palette: red, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ethiopian-aksum-stela",
    "name": "Aksum Stela",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections",
     "canonicalAppearance": "carved granite stela with false windows/door; n/a",
     "bodyHeadLimbs": "carved granite stela with false windows/door",
     "clothing": "n/a",
     "weapons": "stela carvings",
     "symbols": "stela carvings",
     "colours": "granite grey, gold light",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
     "mustNotChange": "Keep exactly: carved granite stela with false windows/door; signature: stela carvings; palette: granite grey, gold light. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ethiopian-ezana",
    "name": "Ezana",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections",
     "canonicalAppearance": "Aksumite king, historical, coinage portrait variant; royal garments, crown variant",
     "bodyHeadLimbs": "Aksumite king, historical, coinage portrait variant",
     "clothing": "royal garments, crown variant",
     "weapons": "sceptre, coin, cross/ disc transition motif flagged",
     "symbols": "sceptre, coin, cross/ disc transition motif flagged",
     "colours": "gold, white, purple",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
     "mustNotChange": "Keep exactly: Aksumite king, historical, coinage portrait variant; signature: sceptre, coin, cross/ disc transition motif flagged; palette: gold, white, purple. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ethiopian-abba-highland-saint-figure-provisional",
    "name": "Abba / Highland Saint Figure — PROVISIONAL",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections",
     "canonicalAppearance": "saintly elder — only with Orthodox consultant, otherwise replace with King Lalibela historical form; white robes, prayer staff variant",
     "bodyHeadLimbs": "saintly elder — only with Orthodox consultant, otherwise replace with King Lalibela historical form",
     "clothing": "white robes, prayer staff variant",
     "weapons": "prayer staff, cross if permitted",
     "symbols": "prayer staff, cross if permitted",
     "colours": "white, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
     "mustNotChange": "Keep exactly: saintly elder — only with Orthodox consultant, otherwise replace with King Lalibela historical form; signature: prayer staff, cross if permitted; palette: white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Ark Procession: protected advance — units gain Shield while moving",
  "arena": "Aksum stelae, Lalibela rock churches (respectful), Simien peaks",
  "voice": "Amharic/Ge'ez terms checked, masenqo/kebero consultant, Orthodox heritage respected",
  "fusion": "Queen of Sheba + Solomon cross-tradition set (distinct, respectful)",
  "respect": "Ethiopian Orthodox Christianity living: Ark of Covenant never as loot/prop; distinguish Aksumite pre-Christian, Solomonic legend, folk spirits.",
  "sources": "Kebra Nagast; Aksumite inscriptions; Ethiopian chronicles; folk collections"
 },
 {
  "id": "berber",
  "name": "Berber / Amazigh — Anzar & Tanit",
  "region": "North Africa (Morocco/Algeria/Tunisia/Libya)",
  "family": "North Africa",
  "phase": 4,
  "cards": [
   {
    "slug": "berber-atlas-shepherd",
    "name": "Atlas Shepherd",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records",
     "canonicalAppearance": "human shepherd, mountain cloak; wool cloak, headcloth consultant-checked",
     "bodyHeadLimbs": "human shepherd, mountain cloak",
     "clothing": "wool cloak, headcloth consultant-checked",
     "weapons": "staff, sling",
     "symbols": "staff, sling",
     "colours": "wool grey, Atlas green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
     "mustNotChange": "Keep exactly: human shepherd, mountain cloak; signature: staff, sling; palette: wool grey, Atlas green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "berber-izem-lion-guardian",
    "name": "Izem Lion Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records",
     "canonicalAppearance": "Barbary lion, dark mane, spring guardian aspect; none",
     "bodyHeadLimbs": "Barbary lion, dark mane, spring guardian aspect",
     "clothing": "none",
     "weapons": "spring, mountain pass",
     "symbols": "spring, mountain pass",
     "colours": "lion tawny, dark mane",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
     "mustNotChange": "Keep exactly: Barbary lion, dark mane, spring guardian aspect; signature: spring, mountain pass; palette: lion tawny, dark mane. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "berber-ifri-cave-spirit",
    "name": "Ifri Cave Spirit",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records",
     "canonicalAppearance": "cave/spring spirit form — reconstruction flagged; stone/earth garments",
     "bodyHeadLimbs": "cave/spring spirit form — reconstruction flagged",
     "clothing": "stone/earth garments",
     "weapons": "cave, spring basin",
     "symbols": "cave, spring basin",
     "colours": "stone grey, spring blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
     "mustNotChange": "Keep exactly: cave/spring spirit form — reconstruction flagged; signature: cave, spring basin; palette: stone grey, spring blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "berber-rain-of-anzar",
    "name": "Rain of Anzar",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records",
     "canonicalAppearance": "rain returning to dry riverbed, bride-of-rain rite motif dignified, no body; n/a",
     "bodyHeadLimbs": "rain returning to dry riverbed, bride-of-rain rite motif dignified, no body",
     "clothing": "n/a",
     "weapons": "rain, river",
     "symbols": "rain, river",
     "colours": "rain blue, earth green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
     "mustNotChange": "Keep exactly: rain returning to dry riverbed, bride-of-rain rite motif dignified, no body; signature: rain, river; palette: rain blue, earth green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "berber-mastiman",
    "name": "Mastiman",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records",
     "canonicalAppearance": "god of dead in Corippus — sparse source, reconstruction flagged; dark garments",
     "bodyHeadLimbs": "god of dead in Corippus — sparse source, reconstruction flagged",
     "clothing": "dark garments",
     "weapons": "war cry, night motif (no human sacrifice spectacle)",
     "symbols": "war cry, night motif (no human sacrifice spectacle)",
     "colours": "black, silver, sand",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
     "mustNotChange": "Keep exactly: god of dead in Corippus — sparse source, reconstruction flagged; signature: war cry, night motif (no human sacrifice spectacle); palette: black, silver, sand. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "berber-sign-of-tanit-stela",
    "name": "Sign of Tanit Stela",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records",
     "canonicalAppearance": "votive stela with Tanit sign, accurate form; n/a",
     "bodyHeadLimbs": "votive stela with Tanit sign, accurate form",
     "clothing": "n/a",
     "weapons": "Tanit sign, crescent-disc",
     "symbols": "Tanit sign, crescent-disc",
     "colours": "limestone, purple, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
     "mustNotChange": "Keep exactly: votive stela with Tanit sign, accurate form; signature: Tanit sign, crescent-disc; palette: limestone, purple, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "berber-tanit",
    "name": "Tanit",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records",
     "canonicalAppearance": "goddess, crescent/disc crown variant, outstretched arms in stelae; long robe, jewellery",
     "bodyHeadLimbs": "goddess, crescent/disc crown variant, outstretched arms in stelae",
     "clothing": "long robe, jewellery",
     "weapons": "crescent, disc, palm variant",
     "symbols": "crescent, disc, palm variant",
     "colours": "purple, gold, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
     "mustNotChange": "Keep exactly: goddess, crescent/disc crown variant, outstretched arms in stelae; signature: crescent, disc, palm variant; palette: purple, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "berber-anzar",
    "name": "Anzar",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records",
     "canonicalAppearance": "rain god, youthful, cloud/sky aspect; flowing garments consultant-checked",
     "bodyHeadLimbs": "rain god, youthful, cloud/sky aspect",
     "clothing": "flowing garments consultant-checked",
     "weapons": "rain, ring motif in tale, river",
     "symbols": "rain, ring motif in tale, river",
     "colours": "rain blue, white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
     "mustNotChange": "Keep exactly: rain god, youthful, cloud/sky aspect; signature: rain, ring motif in tale, river; palette: rain blue, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Anzar's Rain: drought breaks — heal all, flood enemies",
  "arena": "Atlas mountains, oasis, Carthage stelae, desert edge",
  "voice": "Tamazight names checked, Amazigh identity terms correct (not 'Berber' as slur context), bendir consultant",
  "fusion": "Anzar + Tlaloc (Mexica) = Rain Bringers of Desert & Lake",
  "respect": "Fragmentary ancient sources + living Amazigh culture; Tanit/Baal Hammon are Phoenician-Amazigh contact — labelled as such; Tifinagh script real or omitted.",
  "sources": "Ancient Berber religion inscriptions; Corippus; Herodotus; Kabyle Anzar rite records"
 },
 {
  "id": "korean",
  "name": "Korean — Dangun, Sansin & Dokkaebi",
  "region": "Korea",
  "family": "East Asia",
  "phase": 2,
  "cards": [
   {
    "slug": "korean-hwarang-youth",
    "name": "Hwarang Youth",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship",
     "canonicalAppearance": "youthful warrior-poet, topknot variant; hanbok-inspired uniform checked, headband",
     "bodyHeadLimbs": "youthful warrior-poet, topknot variant",
     "clothing": "hanbok-inspired uniform checked, headband",
     "weapons": "bow, sword",
     "symbols": "bow, sword",
     "colours": "white, blue, red accent",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
     "mustNotChange": "Keep exactly: youthful warrior-poet, topknot variant; signature: bow, sword; palette: white, blue, red accent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "korean-dokkaebi",
    "name": "Dokkaebi",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship",
     "canonicalAppearance": "goblin spirit, horn(s) variant, playful not evil-only; traditional garments variant",
     "bodyHeadLimbs": "goblin spirit, horn(s) variant, playful not evil-only",
     "clothing": "traditional garments variant",
     "weapons": "dokkaebi bangmangi club, magic hat gamtu variant",
     "symbols": "dokkaebi bangmangi club, magic hat gamtu variant",
     "colours": "red/blue skin variants flagged, earth tones",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
     "mustNotChange": "Keep exactly: goblin spirit, horn(s) variant, playful not evil-only; signature: dokkaebi bangmangi club, magic hat gamtu variant; palette: red/blue skin variants flagged, earth tones. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "korean-sansin",
    "name": "Sansin",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship",
     "canonicalAppearance": "mountain spirit elder, white beard, tiger companion; white robes, staff",
     "bodyHeadLimbs": "mountain spirit elder, white beard, tiger companion",
     "clothing": "white robes, staff",
     "weapons": "staff, tiger, pine, gourd",
     "symbols": "staff, tiger, pine, gourd",
     "colours": "white, pine green, tiger orange",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
     "mustNotChange": "Keep exactly: mountain spirit elder, white beard, tiger companion; signature: staff, tiger, pine, gourd; palette: white, pine green, tiger orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "korean-rain-prayer",
    "name": "Rain Prayer",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship",
     "canonicalAppearance": "rain over rice fields, shamanic rite motif consultant-gated, no body; n/a",
     "bodyHeadLimbs": "rain over rice fields, shamanic rite motif consultant-gated, no body",
     "clothing": "n/a",
     "weapons": "rain, rice",
     "symbols": "rain, rice",
     "colours": "rain blue, rice gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
     "mustNotChange": "Keep exactly: rain over rice fields, shamanic rite motif consultant-gated, no body; signature: rain, rice; palette: rain blue, rice gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "korean-haetae",
    "name": "Haetae",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship",
     "canonicalAppearance": "lion-like beast, horn, scales, fire-eating guardian; none",
     "bodyHeadLimbs": "lion-like beast, horn, scales, fire-eating guardian",
     "clothing": "none",
     "weapons": "horn, scales, bells",
     "symbols": "horn, scales, bells",
     "colours": "gold, green scales, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
     "mustNotChange": "Keep exactly: lion-like beast, horn, scales, fire-eating guardian; signature: horn, scales, bells; palette: gold, green scales, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "korean-celadon-vase",
    "name": "Celadon Vase",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship",
     "canonicalAppearance": "Goryeo celadon vase, crane inlay motif; n/a",
     "bodyHeadLimbs": "Goryeo celadon vase, crane inlay motif",
     "clothing": "n/a",
     "weapons": "celadon glaze, cranes",
     "symbols": "celadon glaze, cranes",
     "colours": "celadon green, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
     "mustNotChange": "Keep exactly: Goryeo celadon vase, crane inlay motif; signature: celadon glaze, cranes; palette: celadon green, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "korean-ungnyeo",
    "name": "Ungnyeo",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship",
     "canonicalAppearance": "bear-woman ancestor, dignified woman form with bear association; garments consultant-checked",
     "bodyHeadLimbs": "bear-woman ancestor, dignified woman form with bear association",
     "clothing": "garments consultant-checked",
     "weapons": "mugwort, garlic motif in Dangun tale, cave",
     "symbols": "mugwort, garlic motif in Dangun tale, cave",
     "colours": "earth brown, white, green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
     "mustNotChange": "Keep exactly: bear-woman ancestor, dignified woman form with bear association; signature: mugwort, garlic motif in Dangun tale, cave; palette: earth brown, white, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "korean-dangun",
    "name": "Dangun",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship",
     "canonicalAppearance": "founder king, son of Hwanung in tradition, regal; royal garments checked, crown variant",
     "bodyHeadLimbs": "founder king, son of Hwanung in tradition, regal",
     "clothing": "royal garments checked, crown variant",
     "weapons": "sceptre, altar motif",
     "symbols": "sceptre, altar motif",
     "colours": "white, gold, sky blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
     "mustNotChange": "Keep exactly: founder king, son of Hwanung in tradition, regal; signature: sceptre, altar motif; palette: white, gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Mountain Spirit Blessing: high ground units gain strength",
  "arena": "Baekdu mountain, pine, tiger, hanok shrine",
  "voice": "Korean names checked, gayageum/janggu, shamanic (musok) rites consultant-gated",
  "fusion": "Dokkaebi + Tengu (Japanese) = Mountain Tricksters (distinct traditions)",
  "respect": "Living musok/Buddhist/Confucian heritage; hanbok accurate, no caricature; Dangun as national founder dignified.",
  "sources": "Samguk Yusa; Samguk Sagi; Korean folklore; musok scholarship"
 },
 {
  "id": "mongolian",
  "name": "Mongolian — Eternal Blue Sky",
  "region": "Mongolia / steppe",
  "family": "Central Asia",
  "phase": 3,
  "cards": [
   {
    "slug": "mongolian-steppe-horse-archer",
    "name": "Steppe Horse Archer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated",
     "canonicalAppearance": "human archer on horse, deel robe; deel (pattern checked), hat, boots",
     "bodyHeadLimbs": "human archer on horse, deel robe",
     "clothing": "deel (pattern checked), hat, boots",
     "weapons": "composite bow, sabre",
     "symbols": "composite bow, sabre",
     "colours": "deel blue/red checked, leather",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
     "mustNotChange": "Keep exactly: human archer on horse, deel robe; signature: composite bow, sabre; palette: deel blue/red checked, leather. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mongolian-blue-wolf",
    "name": "Blue Wolf (Börte Chino)",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated",
     "canonicalAppearance": "blue-grey wolf, ancestor in Secret History; none",
     "bodyHeadLimbs": "blue-grey wolf, ancestor in Secret History",
     "clothing": "none",
     "weapons": "steppe, doe companion motif",
     "symbols": "steppe, doe companion motif",
     "colours": "blue-grey, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
     "mustNotChange": "Keep exactly: blue-grey wolf, ancestor in Secret History; signature: steppe, doe companion motif; palette: blue-grey, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mongolian-etugen-eke",
    "name": "Etugen Eke",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated",
     "canonicalAppearance": "earth mother, mature goddess aspect; garments consultant-checked",
     "bodyHeadLimbs": "earth mother, mature goddess aspect",
     "clothing": "garments consultant-checked",
     "weapons": "earth, pasture, mountains",
     "symbols": "earth, pasture, mountains",
     "colours": "earth brown, green, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
     "mustNotChange": "Keep exactly: earth mother, mature goddess aspect; signature: earth, pasture, mountains; palette: earth brown, green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mongolian-wind-horse",
    "name": "Wind Horse (Khiimori)",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated",
     "canonicalAppearance": "wind horse flag spirit, prayer flags — Buddhist/Tengrist: consultant-gated; n/a",
     "bodyHeadLimbs": "wind horse flag spirit, prayer flags — Buddhist/Tengrist: consultant-gated",
     "clothing": "n/a",
     "weapons": "wind horse, flags if permitted",
     "symbols": "wind horse, flags if permitted",
     "colours": "blue, white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
     "mustNotChange": "Keep exactly: wind horse flag spirit, prayer flags — Buddhist/Tengrist: consultant-gated; signature: wind horse, flags if permitted; palette: blue, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mongolian-erlik-khan",
    "name": "Erlik Khan",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated",
     "canonicalAppearance": "underworld ruler, stern, Altai/Mongolian variants distinguished; dark royal garments",
     "bodyHeadLimbs": "underworld ruler, stern, Altai/Mongolian variants distinguished",
     "clothing": "dark royal garments",
     "weapons": "sceptre, underworld gate",
     "symbols": "sceptre, underworld gate",
     "colours": "black, iron, red",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
     "mustNotChange": "Keep exactly: underworld ruler, stern, Altai/Mongolian variants distinguished; signature: sceptre, underworld gate; palette: black, iron, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mongolian-morin-khuur",
    "name": "Morin Khuur",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated",
     "canonicalAppearance": "horsehead fiddle, carved horse head; n/a",
     "bodyHeadLimbs": "horsehead fiddle, carved horse head",
     "clothing": "n/a",
     "weapons": "fiddle, bow",
     "symbols": "fiddle, bow",
     "colours": "wood brown, horsehair white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
     "mustNotChange": "Keep exactly: horsehead fiddle, carved horse head; signature: fiddle, bow; palette: wood brown, horsehair white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mongolian-geser-khan",
    "name": "Geser Khan",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated",
     "canonicalAppearance": "epic hero sent from heaven, youthful warrior; armour/robes variant",
     "bodyHeadLimbs": "epic hero sent from heaven, youthful warrior",
     "clothing": "armour/robes variant",
     "weapons": "sword, bow, horse",
     "symbols": "sword, bow, horse",
     "colours": "gold, blue, steel",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
     "mustNotChange": "Keep exactly: epic hero sent from heaven, youthful warrior; signature: sword, bow, horse; palette: gold, blue, steel. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "mongolian-tengri",
    "name": "Tengri",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated",
     "canonicalAppearance": "Eternal Blue Sky — abstract supreme, depiction as sky/light form preferred over human body; n/a sky form",
     "bodyHeadLimbs": "Eternal Blue Sky — abstract supreme, depiction as sky/light form preferred over human body",
     "clothing": "n/a sky form",
     "weapons": "blue sky, fate light",
     "symbols": "blue sky, fate light",
     "colours": "eternal blue, white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
     "mustNotChange": "Keep exactly: Eternal Blue Sky — abstract supreme, depiction as sky/light form preferred over human body; signature: blue sky, fate light; palette: eternal blue, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Eternal Blue Sky: fate (zaya) favours the bold — first attacker each turn blessed",
  "arena": "Steppe ger, sacred mountain ovoo (respectful), horse herd",
  "voice": "Mongolian names checked, morin khuur and throat singing by Mongolian artists/consultant",
  "fusion": "Tengri + Dievas (Baltic) = Sky Fathers of Steppe & Oak",
  "respect": "Living Tengrism/shamanism/Buddhism; ovoo sacred — no climbing/loot framing; Genghis Khan historical figure dignified, not deity caricature.",
  "sources": "Secret History of the Mongols; Mongolian oral epics (Geser); shamanic records consultant-mediated"
 },
 {
  "id": "tibetan",
  "name": "Tibetan — Protectors & Epic of Gesar",
  "region": "Tibet / Himalayas",
  "family": "Himalayas",
  "phase": 3,
  "cards": [
   {
    "slug": "tibetan-khampa-horseman",
    "name": "Khampa Horseman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished",
     "canonicalAppearance": "human horseman, braided hair variant; chuba robe, boots, coral/turquoise ornaments checked",
     "bodyHeadLimbs": "human horseman, braided hair variant",
     "clothing": "chuba robe, boots, coral/turquoise ornaments checked",
     "weapons": "sword, horse",
     "symbols": "sword, horse",
     "colours": "chuba colours checked, turquoise, coral",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
     "mustNotChange": "Keep exactly: human horseman, braided hair variant; signature: sword, horse; palette: chuba colours checked, turquoise, coral. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "tibetan-snow-lion",
    "name": "Snow Lion",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished",
     "canonicalAppearance": "white lion, turquoise mane, joyful strength; none",
     "bodyHeadLimbs": "white lion, turquoise mane, joyful strength",
     "clothing": "none",
     "weapons": "snow mountains, jewel variant",
     "symbols": "snow mountains, jewel variant",
     "colours": "white, turquoise mane",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
     "mustNotChange": "Keep exactly: white lion, turquoise mane, joyful strength; signature: snow mountains, jewel variant; palette: white, turquoise mane. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "tibetan-palden-lhamo-provisional",
    "name": "Palden Lhamo — PROVISIONAL",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished",
     "canonicalAppearance": "wrathful female protector, dark blue, mule mount — Buddhist consultant required; garments/iconography consultant-checked",
     "bodyHeadLimbs": "wrathful female protector, dark blue, mule mount — Buddhist consultant required",
     "clothing": "garments/iconography consultant-checked",
     "weapons": "skull cup, sword, mule",
     "symbols": "skull cup, sword, mule",
     "colours": "dark blue, gold, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
     "mustNotChange": "Keep exactly: wrathful female protector, dark blue, mule mount — Buddhist consultant required; signature: skull cup, sword, mule; palette: dark blue, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "tibetan-prayer-flag-wind",
    "name": "Prayer Flag Wind",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished",
     "canonicalAppearance": "prayer flags in Himalayan wind — sacred: consultant-gated, mantras not gibberish; n/a",
     "bodyHeadLimbs": "prayer flags in Himalayan wind — sacred: consultant-gated, mantras not gibberish",
     "clothing": "n/a",
     "weapons": "flags five colours if permitted",
     "symbols": "flags five colours if permitted",
     "colours": "blue white red green yellow",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
     "mustNotChange": "Keep exactly: prayer flags in Himalayan wind — sacred: consultant-gated, mantras not gibberish; signature: flags five colours if permitted; palette: blue white red green yellow. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "tibetan-mahakala-provisional",
    "name": "Mahakala — PROVISIONAL",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished",
     "canonicalAppearance": "wrathful protector, dark form, crown of skulls in iconography — consultant required, not demon; iconography consultant-checked",
     "bodyHeadLimbs": "wrathful protector, dark form, crown of skulls in iconography — consultant required, not demon",
     "clothing": "iconography consultant-checked",
     "weapons": "chopper, skull cup",
     "symbols": "chopper, skull cup",
     "colours": "black-blue, gold, flame",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
     "mustNotChange": "Keep exactly: wrathful protector, dark form, crown of skulls in iconography — consultant required, not demon; signature: chopper, skull cup; palette: black-blue, gold, flame. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "tibetan-prayer-wheel-provisional",
    "name": "Prayer Wheel — PROVISIONAL",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished",
     "canonicalAppearance": "mani wheel with mantra — sacred object, consultant-gated; n/a",
     "bodyHeadLimbs": "mani wheel with mantra — sacred object, consultant-gated",
     "clothing": "n/a",
     "weapons": "wheel, mantra if permitted",
     "symbols": "wheel, mantra if permitted",
     "colours": "copper, gold, turquoise",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
     "mustNotChange": "Keep exactly: mani wheel with mantra — sacred object, consultant-gated; signature: wheel, mantra if permitted; palette: copper, gold, turquoise. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "tibetan-green-tara-provisional",
    "name": "Green Tara — PROVISIONAL",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished",
     "canonicalAppearance": "bodhisattva of compassion, green, leg extended in readiness; silk garments, crown, jewellery iconography-checked",
     "bodyHeadLimbs": "bodhisattva of compassion, green, leg extended in readiness",
     "clothing": "silk garments, crown, jewellery iconography-checked",
     "weapons": "lotus, mudra",
     "symbols": "lotus, mudra",
     "colours": "green, gold, lotus pink",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
     "mustNotChange": "Keep exactly: bodhisattva of compassion, green, leg extended in readiness; signature: lotus, mudra; palette: green, gold, lotus pink. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "tibetan-gesar-of-ling",
    "name": "Gesar of Ling",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished",
     "canonicalAppearance": "epic king hero, youthful warrior; armour/robes variant",
     "bodyHeadLimbs": "epic king hero, youthful warrior",
     "clothing": "armour/robes variant",
     "weapons": "sword, bow, horse",
     "symbols": "sword, bow, horse",
     "colours": "gold, white, turquoise",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
     "mustNotChange": "Keep exactly: epic king hero, youthful warrior; signature: sword, bow, horse; palette: gold, white, turquoise. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Wind Horse Blessing: fortune rises — buff weakest units",
  "arena": "Himalayan monastery (respectful exterior), prayer flags, snow peaks",
  "voice": "Tibetan names (Wylie checked), chant only by Tibetan practitioners/consultant, no imitation mantra",
  "fusion": "Gesar + Geser (Mongolian) = Epic Kings, regional forms distinct",
  "respect": "LIVING Tibetan Buddhism: wrathful protectors are enlightened guardians, not demons; sacred mantras/images consultant-gated; no 'exotic monk' stereotype.",
  "sources": "Gesar epic; Tibetan Buddhist iconography (consultant-mediated); Bon traditions distinguished"
 },
 {
  "id": "thai",
  "name": "Thai — Ramakien, Naga & Phi",
  "region": "Thailand",
  "family": "Southeast Asia",
  "phase": 2,
  "cards": [
   {
    "slug": "thai-muay-thai-guardian",
    "name": "Muay Thai Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ramakien; Thai folklore; temple mural iconography",
     "canonicalAppearance": "human fighter, mongkol headband, prajioud armbands; shorts, hand wraps",
     "bodyHeadLimbs": "human fighter, mongkol headband, prajioud armbands",
     "clothing": "shorts, hand wraps",
     "weapons": "stance, knee/elbow",
     "symbols": "stance, knee/elbow",
     "colours": "red/blue, gold mongkol",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
     "mustNotChange": "Keep exactly: human fighter, mongkol headband, prajioud armbands; signature: stance, knee/elbow; palette: red/blue, gold mongkol. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "thai-naga",
    "name": "Naga",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ramakien; Thai folklore; temple mural iconography",
     "canonicalAppearance": "serpent with crest, multiple heads variant, river guardian; none",
     "bodyHeadLimbs": "serpent with crest, multiple heads variant, river guardian",
     "clothing": "none",
     "weapons": "crest, water, temple stairs",
     "symbols": "crest, water, temple stairs",
     "colours": "emerald, gold, ruby",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
     "mustNotChange": "Keep exactly: serpent with crest, multiple heads variant, river guardian; signature: crest, water, temple stairs; palette: emerald, gold, ruby. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "thai-hanuman",
    "name": "Hanuman (Ramakien)",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ramakien; Thai folklore; temple mural iconography",
     "canonicalAppearance": "white vanara, devoted, size-changing in epic; royal ornaments variant",
     "bodyHeadLimbs": "white vanara, devoted, size-changing in epic",
     "clothing": "royal ornaments variant",
     "weapons": "trident/dagger variant in Thai art checked",
     "symbols": "trident/dagger variant in Thai art checked",
     "colours": "white, gold, red",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
     "mustNotChange": "Keep exactly: white vanara, devoted, size-changing in epic; signature: trident/dagger variant in Thai art checked; palette: white, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "thai-songkran-blessing",
    "name": "Songkran Blessing",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ramakien; Thai folklore; temple mural iconography",
     "canonicalAppearance": "water blessing, lotus, temple fair — respectful festival framing; n/a",
     "bodyHeadLimbs": "water blessing, lotus, temple fair — respectful festival framing",
     "clothing": "n/a",
     "weapons": "water bowl, lotus",
     "symbols": "water bowl, lotus",
     "colours": "water blue, lotus pink, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
     "mustNotChange": "Keep exactly: water blessing, lotus, temple fair — respectful festival framing; signature: water bowl, lotus; palette: water blue, lotus pink, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "thai-garuda",
    "name": "Garuda (Thai)",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ramakien; Thai folklore; temple mural iconography",
     "canonicalAppearance": "bird-man, wings, muscular, royal emblem association — use with care; royal ornaments",
     "bodyHeadLimbs": "bird-man, wings, muscular, royal emblem association — use with care",
     "clothing": "royal ornaments",
     "weapons": "wings, talons",
     "symbols": "wings, talons",
     "colours": "red, gold, green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
     "mustNotChange": "Keep exactly: bird-man, wings, muscular, royal emblem association — use with care; signature: wings, talons; palette: red, gold, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "thai-khon-mask",
    "name": "Khon Mask",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ramakien; Thai folklore; temple mural iconography",
     "canonicalAppearance": "Ramakien khon dance mask, Hanuman/Rama variant — accurate craft; n/a",
     "bodyHeadLimbs": "Ramakien khon dance mask, Hanuman/Rama variant — accurate craft",
     "clothing": "n/a",
     "weapons": "mask, gold leaf",
     "symbols": "mask, gold leaf",
     "colours": "gold, white/red variant",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
     "mustNotChange": "Keep exactly: Ramakien khon dance mask, Hanuman/Rama variant — accurate craft; signature: mask, gold leaf; palette: gold, white/red variant. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "thai-phra-mae-thorani",
    "name": "Phra Mae Thorani",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Ramakien; Thai folklore; temple mural iconography",
     "canonicalAppearance": "earth goddess wringing water from hair, witness to Buddha — Buddhist consultant-gated; traditional garments checked",
     "bodyHeadLimbs": "earth goddess wringing water from hair, witness to Buddha — Buddhist consultant-gated",
     "clothing": "traditional garments checked",
     "weapons": "hair water stream, lotus",
     "symbols": "hair water stream, lotus",
     "colours": "gold, earth, water blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
     "mustNotChange": "Keep exactly: earth goddess wringing water from hair, witness to Buddha — Buddhist consultant-gated; signature: hair water stream, lotus; palette: gold, earth, water blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "thai-indra",
    "name": "Indra (Phra In)",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Ramakien; Thai folklore; temple mural iconography",
     "canonicalAppearance": "king of gods in Thai tradition, green skin in Thai art variant; royal garments, crown",
     "bodyHeadLimbs": "king of gods in Thai tradition, green skin in Thai art variant",
     "clothing": "royal garments, crown",
     "weapons": "vajra, Erawan elephant mount variant",
     "symbols": "vajra, Erawan elephant mount variant",
     "colours": "green, gold, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
     "mustNotChange": "Keep exactly: king of gods in Thai tradition, green skin in Thai art variant; signature: vajra, Erawan elephant mount variant; palette: green, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Merit Making: good deeds shield your crystal",
  "arena": "Wat temple spires, Chao Phraya river, lotus, naga stairs",
  "voice": "Thai names checked, ranat/piphat consultant, Ramakien vs folk phi distinguished",
  "fusion": "Hanuman (Thai Ramakien form) + Hanuman (Hindu) as regional forms, distinct sheets",
  "respect": "LIVING Buddhism + folk religion: Buddha images never as game units/loot; monk depiction respectful; naga/phi dignified not horror-only.",
  "sources": "Ramakien; Thai folklore; temple mural iconography"
 },
 {
  "id": "vietnamese",
  "name": "Vietnamese — Dragon & Fairy Ancestors",
  "region": "Vietnam",
  "family": "Southeast Asia",
  "phase": 2,
  "cards": [
   {
    "slug": "vietnamese-red-river-fisher",
    "name": "Red River Fisher",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography",
     "canonicalAppearance": "human fisher, conical hat nón lá; simple garments checked",
     "bodyHeadLimbs": "human fisher, conical hat nón lá",
     "clothing": "simple garments checked",
     "weapons": "net, boat",
     "symbols": "net, boat",
     "colours": "earth, river blue, straw",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
     "mustNotChange": "Keep exactly: human fisher, conical hat nón lá; signature: net, boat; palette: earth, river blue, straw. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "vietnamese-kim-quy",
    "name": "Kim Quy",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography",
     "canonicalAppearance": "golden turtle, divine messenger, sword-return legend; none",
     "bodyHeadLimbs": "golden turtle, divine messenger, sword-return legend",
     "clothing": "none",
     "weapons": "golden shell, sword motif",
     "symbols": "golden shell, sword motif",
     "colours": "gold, emerald",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
     "mustNotChange": "Keep exactly: golden turtle, divine messenger, sword-return legend; signature: golden shell, sword motif; palette: gold, emerald. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "vietnamese-son-tinh",
    "name": "Sơn Tinh",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography",
     "canonicalAppearance": "mountain spirit, youthful, Tản Viên aspect; garments consultant-checked",
     "bodyHeadLimbs": "mountain spirit, youthful, Tản Viên aspect",
     "clothing": "garments consultant-checked",
     "weapons": "mountain, betrothal gifts motif",
     "symbols": "mountain, betrothal gifts motif",
     "colours": "mountain green, gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
     "mustNotChange": "Keep exactly: mountain spirit, youthful, Tản Viên aspect; signature: mountain, betrothal gifts motif; palette: mountain green, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "vietnamese-monsoon-flood",
    "name": "Monsoon Flood",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography",
     "canonicalAppearance": "flood rising against mountain, no body; n/a",
     "bodyHeadLimbs": "flood rising against mountain, no body",
     "clothing": "n/a",
     "weapons": "flood wave, mountain",
     "symbols": "flood wave, mountain",
     "colours": "flood blue, mountain green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
     "mustNotChange": "Keep exactly: flood rising against mountain, no body; signature: flood wave, mountain; palette: flood blue, mountain green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "vietnamese-thuy-tinh",
    "name": "Thủy Tinh",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography",
     "canonicalAppearance": "water spirit, fierce, flood-bringer; garments consultant-checked",
     "bodyHeadLimbs": "water spirit, fierce, flood-bringer",
     "clothing": "garments consultant-checked",
     "weapons": "waves, storm",
     "symbols": "waves, storm",
     "colours": "deep blue, foam white, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
     "mustNotChange": "Keep exactly: water spirit, fierce, flood-bringer; signature: waves, storm; palette: deep blue, foam white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "vietnamese-le-loi-sword",
    "name": "Lê Lợi Sword",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography",
     "canonicalAppearance": "legendary returned sword, lake motif — historical legend, respectful; n/a",
     "bodyHeadLimbs": "legendary returned sword, lake motif — historical legend, respectful",
     "clothing": "n/a",
     "weapons": "sword, turtle",
     "symbols": "sword, turtle",
     "colours": "steel, gold, lake green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
     "mustNotChange": "Keep exactly: legendary returned sword, lake motif — historical legend, respectful; signature: sword, turtle; palette: steel, gold, lake green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "vietnamese-au-co",
    "name": "Âu Cơ",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography",
     "canonicalAppearance": "mountain fairy ancestress, dignified, hundred-egg origin told respectfully; áo dài-inspired ancestral garments consultant-checked",
     "bodyHeadLimbs": "mountain fairy ancestress, dignified, hundred-egg origin told respectfully",
     "clothing": "áo dài-inspired ancestral garments consultant-checked",
     "weapons": "mountain, eggs/children motif dignified",
     "symbols": "mountain, eggs/children motif dignified",
     "colours": "white, gold, mountain green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
     "mustNotChange": "Keep exactly: mountain fairy ancestress, dignified, hundred-egg origin told respectfully; signature: mountain, eggs/children motif dignified; palette: white, gold, mountain green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "vietnamese-lac-long-quan",
    "name": "Lạc Long Quân",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography",
     "canonicalAppearance": "dragon lord ancestress/father, dragon-human form variant; royal garments consultant-checked, dragon motifs",
     "bodyHeadLimbs": "dragon lord ancestress/father, dragon-human form variant",
     "clothing": "royal garments consultant-checked, dragon motifs",
     "weapons": "dragon, sea, sword variant",
     "symbols": "dragon, sea, sword variant",
     "colours": "sea blue, gold, red",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
     "mustNotChange": "Keep exactly: dragon lord ancestress/father, dragon-human form variant; signature: dragon, sea, sword variant; palette: sea blue, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Children of Dragon & Fairy: mountain and sea units empower each other",
  "arena": "Ha Long Bay karsts, Red River delta, mountain temple",
  "voice": "Vietnamese diacritics exact, dan bau/trong consultant, folk religion respectful",
  "fusion": "Lạc Long Quân + Ryujin (Japanese) = Dragon Lords",
  "respect": "Living folk religion/ancestor veneration; Four Immortals sacred — dignified; diacritics mandatory.",
  "sources": "Lĩnh Nam Chích Quái; Vietnamese folk religion; temple iconography"
 },
 {
  "id": "filipino",
  "name": "Filipino — Bathala, Diwata & Anito",
  "region": "Philippines (Tagalog focus, labelled)",
  "family": "Southeast Asia",
  "phase": 3,
  "cards": [
   {
    "slug": "filipino-rice-terrace-farmer",
    "name": "Rice Terrace Farmer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions",
     "canonicalAppearance": "human farmer, salakot hat variant; simple garments checked",
     "bodyHeadLimbs": "human farmer, salakot hat variant",
     "clothing": "simple garments checked",
     "weapons": "bolo, rice sheaf",
     "symbols": "bolo, rice sheaf",
     "colours": "earth, rice gold, green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
     "mustNotChange": "Keep exactly: human farmer, salakot hat variant; signature: bolo, rice sheaf; palette: earth, rice gold, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "filipino-tikbalang",
    "name": "Tikbalang",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions",
     "canonicalAppearance": "horse-headed humanoid, long limbs, forest trickster; minimal garments",
     "bodyHeadLimbs": "horse-headed humanoid, long limbs, forest trickster",
     "clothing": "minimal garments",
     "weapons": "forest, misleading paths",
     "symbols": "forest, misleading paths",
     "colours": "brown horse head, dark skin",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
     "mustNotChange": "Keep exactly: horse-headed humanoid, long limbs, forest trickster; signature: forest, misleading paths; palette: brown horse head, dark skin. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "filipino-maria-makiling",
    "name": "Maria Makiling",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions",
     "canonicalAppearance": "diwata of Mount Makiling, youthful woman, forest guardian; white garments variant",
     "bodyHeadLimbs": "diwata of Mount Makiling, youthful woman, forest guardian",
     "clothing": "white garments variant",
     "weapons": "forest, healing herbs",
     "symbols": "forest, healing herbs",
     "colours": "white, forest green, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
     "mustNotChange": "Keep exactly: diwata of Mount Makiling, youthful woman, forest guardian; signature: forest, healing herbs; palette: white, forest green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "filipino-amihan-wind",
    "name": "Amihan Wind",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions",
     "canonicalAppearance": "northeast wind, bird form variant, peace-bringer in creation tale; n/a",
     "bodyHeadLimbs": "northeast wind, bird form variant, peace-bringer in creation tale",
     "clothing": "n/a",
     "weapons": "wind, bird",
     "symbols": "wind, bird",
     "colours": "wind blue, white, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
     "mustNotChange": "Keep exactly: northeast wind, bird form variant, peace-bringer in creation tale; signature: wind, bird; palette: wind blue, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "filipino-apolaki",
    "name": "Apolaki",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions",
     "canonicalAppearance": "sun/warrior god in Pangasinan/Kapampangan traditions — labelled, not purely Tagalog; warrior garments consultant-checked",
     "bodyHeadLimbs": "sun/warrior god in Pangasinan/Kapampangan traditions — labelled, not purely Tagalog",
     "clothing": "warrior garments consultant-checked",
     "weapons": "sun, spear/shield variant",
     "symbols": "sun, spear/shield variant",
     "colours": "sun gold, red, bronze",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
     "mustNotChange": "Keep exactly: sun/warrior god in Pangasinan/Kapampangan traditions — labelled, not purely Tagalog; signature: sun, spear/shield variant; palette: sun gold, red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "filipino-bulul-figure-provisional",
    "name": "Bulul Figure — PROVISIONAL",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions",
     "canonicalAppearance": "Ifugao rice guardian carving — Indigenous sacred: depiction only with Ifugao consultation, otherwise replace; n/a",
     "bodyHeadLimbs": "Ifugao rice guardian carving — Indigenous sacred: depiction only with Ifugao consultation, otherwise replace",
     "clothing": "n/a",
     "weapons": "carved figure if permitted",
     "symbols": "carved figure if permitted",
     "colours": "wood brown",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
     "mustNotChange": "Keep exactly: Ifugao rice guardian carving — Indigenous sacred: depiction only with Ifugao consultation, otherwise replace; signature: carved figure if permitted; palette: wood brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "filipino-mayari",
    "name": "Mayari",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions",
     "canonicalAppearance": "moon goddess in Tagalog/Zambal traditions — variants labelled, one-eyed variant in some tales flagged; garments consultant-checked",
     "bodyHeadLimbs": "moon goddess in Tagalog/Zambal traditions — variants labelled, one-eyed variant in some tales flagged",
     "clothing": "garments consultant-checked",
     "weapons": "moon, light",
     "symbols": "moon, light",
     "colours": "moon silver, white, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
     "mustNotChange": "Keep exactly: moon goddess in Tagalog/Zambal traditions — variants labelled, one-eyed variant in some tales flagged; signature: moon, light; palette: moon silver, white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "filipino-bathala",
    "name": "Bathala",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions",
     "canonicalAppearance": "supreme creator in Tagalog tradition — depiction consultant-gated, possibly light form; radiant garments consultant-checked",
     "bodyHeadLimbs": "supreme creator in Tagalog tradition — depiction consultant-gated, possibly light form",
     "clothing": "radiant garments consultant-checked",
     "weapons": "creation light, sky",
     "symbols": "creation light, sky",
     "colours": "white, gold, sky blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
     "mustNotChange": "Keep exactly: supreme creator in Tagalog tradition — depiction consultant-gated, possibly light form; signature: creation light, sky; palette: white, gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Anito Blessing: ancestors shield descendants",
  "arena": "Rice terraces, balete tree, island sea dawn",
  "voice": "Filipino/Tagalog names checked, kulintang consultant; ethnolinguistic group labelled per card",
  "fusion": "Mayari + Artemis (Greek) = Moon Goddesses",
  "respect": "Many ethnolinguistic groups — Tagalog focus labelled, not 'all Filipino'; living Indigenous peoples (e.g. Igorot, Lumad) not costume sources; Bathala/Christian syncretism noted.",
  "sources": "Boxer Codex; Spanish chronicles (flagged); Filipino folklore scholarship; regional oral traditions"
 },
 {
  "id": "nusantara",
  "name": "Nusantara — Dewata, Wayang & Archipelago Spirits",
  "region": "Indonesia / Malay Archipelago",
  "family": "Southeast Asia",
  "phase": 2,
  "cards": [
   {
    "slug": "nusantara-wayang-puppet-scout",
    "name": "Wayang Puppet Scout",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore",
     "canonicalAppearance": "wayang kulit shadow puppet form, articulated arms, profile face; puppet costume painted checked",
     "bodyHeadLimbs": "wayang kulit shadow puppet form, articulated arms, profile face",
     "clothing": "puppet costume painted checked",
     "weapons": "kayon motif, shadow screen",
     "symbols": "kayon motif, shadow screen",
     "colours": "shadow brown/black, gold paint",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
     "mustNotChange": "Keep exactly: wayang kulit shadow puppet form, articulated arms, profile face; signature: kayon motif, shadow screen; palette: shadow brown/black, gold paint. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "nusantara-barong",
    "name": "Barong (Bali)",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore",
     "canonicalAppearance": "lion-like guardian, shaggy mane, ornate mask, benevolent; ornate costume, mirrors/gold checked",
     "bodyHeadLimbs": "lion-like guardian, shaggy mane, ornate mask, benevolent",
     "clothing": "ornate costume, mirrors/gold checked",
     "weapons": "dance, protection",
     "symbols": "dance, protection",
     "colours": "white shag, gold, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
     "mustNotChange": "Keep exactly: lion-like guardian, shaggy mane, ornate mask, benevolent; signature: dance, protection; palette: white shag, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "nusantara-rangda",
    "name": "Rangda (Bali)",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore",
     "canonicalAppearance": "witch queen, long nails, wild hair, mask form — sacred performance, consultant-gated; checkered cloth poleng, mask",
     "bodyHeadLimbs": "witch queen, long nails, wild hair, mask form — sacred performance, consultant-gated",
     "clothing": "checkered cloth poleng, mask",
     "weapons": "magic cloth, nails",
     "symbols": "magic cloth, nails",
     "colours": "white/black poleng, red, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
     "mustNotChange": "Keep exactly: witch queen, long nails, wild hair, mask form — sacred performance, consultant-gated; signature: magic cloth, nails; palette: white/black poleng, red, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "nusantara-gamelan-resonance",
    "name": "Gamelan Resonance",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore",
     "canonicalAppearance": "gong resonance waves over temple courtyard, no body; n/a",
     "bodyHeadLimbs": "gong resonance waves over temple courtyard, no body",
     "clothing": "n/a",
     "weapons": "gong, metallophone",
     "symbols": "gong, metallophone",
     "colours": "bronze, gold, night blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
     "mustNotChange": "Keep exactly: gong resonance waves over temple courtyard, no body; signature: gong, metallophone; palette: bronze, gold, night blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "nusantara-nyai-roro-kidul",
    "name": "Nyai Roro Kidul (Java)",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore",
     "canonicalAppearance": "queen of southern sea, dignified woman, green garments in tradition; green kebaya-inspired garments consultant-checked",
     "bodyHeadLimbs": "queen of southern sea, dignified woman, green garments in tradition",
     "clothing": "green kebaya-inspired garments consultant-checked",
     "weapons": "sea waves, crown variant",
     "symbols": "sea waves, crown variant",
     "colours": "sea green, gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
     "mustNotChange": "Keep exactly: queen of southern sea, dignified woman, green garments in tradition; signature: sea waves, crown variant; palette: sea green, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "nusantara-keris",
    "name": "Keris",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore",
     "canonicalAppearance": "wavy-bladed dagger, pamor pattern, carved hilt — pusaka respect, not loot; n/a",
     "bodyHeadLimbs": "wavy-bladed dagger, pamor pattern, carved hilt — pusaka respect, not loot",
     "clothing": "n/a",
     "weapons": "keris blade, sheath",
     "symbols": "keris blade, sheath",
     "colours": "steel pamor, wood, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
     "mustNotChange": "Keep exactly: wavy-bladed dagger, pamor pattern, carved hilt — pusaka respect, not loot; signature: keris blade, sheath; palette: steel pamor, wood, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "nusantara-semar",
    "name": "Semar (Java)",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore",
     "canonicalAppearance": "punakawan guardian, round belly, wise clown-servant, dignified humour; checkered cloth, topknot variant",
     "bodyHeadLimbs": "punakawan guardian, round belly, wise clown-servant, dignified humour",
     "clothing": "checkered cloth, topknot variant",
     "weapons": "wisdom, wayang kayon motif",
     "symbols": "wisdom, wayang kayon motif",
     "colours": "earth, black/white, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
     "mustNotChange": "Keep exactly: punakawan guardian, round belly, wise clown-servant, dignified humour; signature: wisdom, wayang kayon motif; palette: earth, black/white, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "nusantara-garuda",
    "name": "Garuda (Nusantara)",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore",
     "canonicalAppearance": "eagle-man, vast wings, muscular, national emblem association — use dignified; royal ornaments checked",
     "bodyHeadLimbs": "eagle-man, vast wings, muscular, national emblem association — use dignified",
     "clothing": "royal ornaments checked",
     "weapons": "wings, talons, Vishnu mount aspect",
     "symbols": "wings, talons, Vishnu mount aspect",
     "colours": "gold, red, green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
     "mustNotChange": "Keep exactly: eagle-man, vast wings, muscular, national emblem association — use dignified; signature: wings, talons, Vishnu mount aspect; palette: gold, red, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Gotong Royong: units sharing a lane share strength",
  "arena": "Borobudur/Prambanan silhouette (respectful), volcano, rice terraces, sea",
  "voice": "Bahasa/regional names checked, gamelan consultant; Javanese/Balinese/Sundanese etc labelled per card",
  "fusion": "Garuda (Nusantara) + Garuda (Thai/Hindu) regional forms distinct; Barong + Lion Dance cross-set festival",
  "respect": "LIVING Hindu Bali, Islam-majority, Indigenous adat: wayang sacred stories dignified, no Prophet depiction, temple as loot never; regional label every card.",
  "sources": "Wayang purwa; Nagarakretagama; Balinese/Javanese lontar; regional folklore"
 },
 {
  "id": "aboriginal-australian",
  "name": "Aboriginal Australian — Dreaming (Consultation-Gated)",
  "region": "Australia — specific nations per card",
  "family": "Oceania",
  "phase": 4,
  "cards": [
   {
    "slug": "aboriginal-australian-bunjil-provisional",
    "name": "Bunjil (Kulin nations) — PROVISIONAL",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission",
     "canonicalAppearance": "wedge-tailed eagle creator in Kulin tradition — depiction with Kulin consultation only; none",
     "bodyHeadLimbs": "wedge-tailed eagle creator in Kulin tradition — depiction with Kulin consultation only",
     "clothing": "none",
     "weapons": "eagle wings, creation",
     "symbols": "eagle wings, creation",
     "colours": "dark brown/black eagle, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
     "mustNotChange": "Keep exactly: wedge-tailed eagle creator in Kulin tradition — depiction with Kulin consultation only; signature: eagle wings, creation; palette: dark brown/black eagle, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aboriginal-australian-waa-crow-provisional",
    "name": "Waa Crow (Kulin) — PROVISIONAL",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission",
     "canonicalAppearance": "crow trickster/companion in Kulin tradition — consultation only; none",
     "bodyHeadLimbs": "crow trickster/companion in Kulin tradition — consultation only",
     "clothing": "none",
     "weapons": "crow feathers",
     "symbols": "crow feathers",
     "colours": "black, iridescent",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
     "mustNotChange": "Keep exactly: crow trickster/companion in Kulin tradition — consultation only; signature: crow feathers; palette: black, iridescent. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aboriginal-australian-baiame-provisional",
    "name": "Baiame (Wiradjuri/Gamilaraay) — PROVISIONAL",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission",
     "canonicalAppearance": "creator sky father in Wiradjuri/Gamilaraay traditions — consultation only, possibly light form; garments consultant-set",
     "bodyHeadLimbs": "creator sky father in Wiradjuri/Gamilaraay traditions — consultation only, possibly light form",
     "clothing": "garments consultant-set",
     "weapons": "creation light, sky",
     "symbols": "creation light, sky",
     "colours": "white, gold, sky blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
     "mustNotChange": "Keep exactly: creator sky father in Wiradjuri/Gamilaraay traditions — consultation only, possibly light form; signature: creation light, sky; palette: white, gold, sky blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aboriginal-australian-rainbow-serpent-provisional",
    "name": "Rainbow Serpent — PROVISIONAL",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission",
     "canonicalAppearance": "rainbow serpent over waterholes — many nations, specific version only with permission; n/a",
     "bodyHeadLimbs": "rainbow serpent over waterholes — many nations, specific version only with permission",
     "clothing": "n/a",
     "weapons": "rainbow, water",
     "symbols": "rainbow, water",
     "colours": "rainbow, water blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
     "mustNotChange": "Keep exactly: rainbow serpent over waterholes — many nations, specific version only with permission; signature: rainbow, water; palette: rainbow, water blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aboriginal-australian-yowie-folklore-low-priority",
    "name": "Yowie — folklore, low priority",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission",
     "canonicalAppearance": "hairy wild man in settler/Aboriginal folklore mix — flagged, may replace; hair-covered body",
     "bodyHeadLimbs": "hairy wild man in settler/Aboriginal folklore mix — flagged, may replace",
     "clothing": "hair-covered body",
     "weapons": "forest",
     "symbols": "forest",
     "colours": "dark brown",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
     "mustNotChange": "Keep exactly: hairy wild man in settler/Aboriginal folklore mix — flagged, may replace; signature: forest; palette: dark brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aboriginal-australian-message-stick-provisional",
    "name": "Message Stick — PROVISIONAL",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission",
     "canonicalAppearance": "carved message stick — diplomatic object, nation-specific markings only with permission; n/a",
     "bodyHeadLimbs": "carved message stick — diplomatic object, nation-specific markings only with permission",
     "clothing": "n/a",
     "weapons": "carved stick if permitted",
     "symbols": "carved stick if permitted",
     "colours": "wood brown",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
     "mustNotChange": "Keep exactly: carved message stick — diplomatic object, nation-specific markings only with permission; signature: carved stick if permitted; palette: wood brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aboriginal-australian-mimi-spirits-provisional",
    "name": "Mimi Spirits (Arnhem Land) — PROVISIONAL",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission",
     "canonicalAppearance": "thin rock spirits in Kunwinjku tradition — consultation only, rock art not copied; thin elongated body",
     "bodyHeadLimbs": "thin rock spirits in Kunwinjku tradition — consultation only, rock art not copied",
     "clothing": "thin elongated body",
     "weapons": "rock shelter, wind",
     "symbols": "rock shelter, wind",
     "colours": "ochre red/yellow, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
     "mustNotChange": "Keep exactly: thin rock spirits in Kunwinjku tradition — consultation only, rock art not copied; signature: rock shelter, wind; palette: ochre red/yellow, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "aboriginal-australian-wandjina-excluded-pending-worrorra-permission",
    "name": "Wandjina — EXCLUDED pending Worrorra permission",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission",
     "canonicalAppearance": "rain/cloud spirits, halo headdress in Worrorra rock art — sacred images, do NOT depict without Worrorra permission; placeholder to be replaced if not granted; halo form only if permitted",
     "bodyHeadLimbs": "rain/cloud spirits, halo headdress in Worrorra rock art — sacred images, do NOT depict without Worrorra permission; placeholder to be replaced if not granted",
     "clothing": "halo form only if permitted",
     "weapons": "rain, clouds",
     "symbols": "rain, clouds",
     "colours": "white, ochre, rain blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
     "mustNotChange": "Keep exactly: rain/cloud spirits, halo headdress in Worrorra rock art — sacred images, do NOT depict without Worrorra permission; placeholder to be replaced if not granted; signature: rain, clouds; palette: white, ochre, rain blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Country Cares: units on home ground heal — only with nation consultation",
  "arena": "Landscape of specific nation only, no generic outback for all",
  "voice": "Aboriginal languages only with speakers; Dreaming stories restricted — public stories only with permission",
  "fusion": "Rainbow Serpent + Jörmungandr (Norse) only if Aboriginal consultants approve fusion",
  "respect": "CRITICAL: oldest living cultures, hundreds of nations, restricted/sacred knowledge, dot painting styles are nation-specific art — never copy. Roster PROVISIONAL, production only with relevant Aboriginal nation consultation/permission; some cards may be withdrawn.",
  "sources": "Aboriginal nation sources first; AIATSIS; published public stories with permission"
 },
 {
  "id": "maori",
  "name": "Māori — Atua & Tāne",
  "region": "Aotearoa New Zealand",
  "family": "Polynesian (family)",
  "phase": 2,
  "cards": [
   {
    "slug": "maori-waka-navigator",
    "name": "Waka Navigator",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance",
     "canonicalAppearance": "human navigator, dignified, no copied tā moko; korowai cloak variant consultant-checked",
     "bodyHeadLimbs": "human navigator, dignified, no copied tā moko",
     "clothing": "korowai cloak variant consultant-checked",
     "weapons": "waka paddle, star compass",
     "symbols": "waka paddle, star compass",
     "colours": "flax tan, red/black/white checked",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
     "mustNotChange": "Keep exactly: human navigator, dignified, no copied tā moko; signature: waka paddle, star compass; palette: flax tan, red/black/white checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "maori-kereru-messenger",
    "name": "Kererū Messenger",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance",
     "canonicalAppearance": "NZ pigeon, iridescent green/purple, white belly; none",
     "bodyHeadLimbs": "NZ pigeon, iridescent green/purple, white belly",
     "clothing": "none",
     "weapons": "forest fruit, flight",
     "symbols": "forest fruit, flight",
     "colours": "iridescent green, purple, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
     "mustNotChange": "Keep exactly: NZ pigeon, iridescent green/purple, white belly; signature: forest fruit, flight; palette: iridescent green, purple, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "maori-tumatauenga",
    "name": "Tūmatauenga",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance",
     "canonicalAppearance": "atua of war/human activities, fierce dignity; garments consultant-checked",
     "bodyHeadLimbs": "atua of war/human activities, fierce dignity",
     "clothing": "garments consultant-checked",
     "weapons": "taiaha, mere variant",
     "symbols": "taiaha, mere variant",
     "colours": "red, black, white checked",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
     "mustNotChange": "Keep exactly: atua of war/human activities, fierce dignity; signature: taiaha, mere variant; palette: red, black, white checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "maori-separation-of-rangi-papa",
    "name": "Separation of Rangi & Papa",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance",
     "canonicalAppearance": "sky father and earth mother separated, light entering, no bodies or consultant-approved forms; n/a",
     "bodyHeadLimbs": "sky father and earth mother separated, light entering, no bodies or consultant-approved forms",
     "clothing": "n/a",
     "weapons": "light, forest growth",
     "symbols": "light, forest growth",
     "colours": "sky blue, earth green, light gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
     "mustNotChange": "Keep exactly: sky father and earth mother separated, light entering, no bodies or consultant-approved forms; signature: light, forest growth; palette: sky blue, earth green, light gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "maori-maui-s-fishhook-local-form",
    "name": "Maui's Fishhook — local form",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance",
     "canonicalAppearance": "ancestor hero with jawbone fishhook — Māui local telling, distinct from Polynesian hub card by epithet/art; garments consultant-checked",
     "bodyHeadLimbs": "ancestor hero with jawbone fishhook — Māui local telling, distinct from Polynesian hub card by epithet/art",
     "clothing": "garments consultant-checked",
     "weapons": "hei matau fishhook",
     "symbols": "hei matau fishhook",
     "colours": "bone white, flax, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
     "mustNotChange": "Keep exactly: ancestor hero with jawbone fishhook — Māui local telling, distinct from Polynesian hub card by epithet/art; signature: hei matau fishhook; palette: bone white, flax, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "maori-pounamu-mere",
    "name": "Pounamu Mere",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance",
     "canonicalAppearance": "greenstone mere club, polished pounamu — taonga respect; n/a",
     "bodyHeadLimbs": "greenstone mere club, polished pounamu — taonga respect",
     "clothing": "n/a",
     "weapons": "mere",
     "symbols": "mere",
     "colours": "pounamu green, flax cord",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
     "mustNotChange": "Keep exactly: greenstone mere club, polished pounamu — taonga respect; signature: mere; palette: pounamu green, flax cord. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "maori-papatuanuku",
    "name": "Papatūānuku",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance",
     "canonicalAppearance": "earth mother, dignified, possibly landscape form consultant-set; garments consultant-checked",
     "bodyHeadLimbs": "earth mother, dignified, possibly landscape form consultant-set",
     "clothing": "garments consultant-checked",
     "weapons": "earth, forest, children atua motif",
     "symbols": "earth, forest, children atua motif",
     "colours": "earth green/brown, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
     "mustNotChange": "Keep exactly: earth mother, dignified, possibly landscape form consultant-set; signature: earth, forest, children atua motif; palette: earth green/brown, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "maori-tane-mahuta",
    "name": "Tāne Mahuta",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance",
     "canonicalAppearance": "atua of forest/birds, immense tree-man form variant consultant-set; forest garments consultant-checked",
     "bodyHeadLimbs": "atua of forest/birds, immense tree-man form variant consultant-set",
     "clothing": "forest garments consultant-checked",
     "weapons": "kauri, birds, light baskets motif",
     "symbols": "kauri, birds, light baskets motif",
     "colours": "forest green, gold, brown",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
     "mustNotChange": "Keep exactly: atua of forest/birds, immense tree-man form variant consultant-set; signature: kauri, birds, light baskets motif; palette: forest green, gold, brown. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Whakapapa: units gain strength from ancestors played before them",
  "arena": "Wharenui carvings (consultant-checked, not copied), kauri forest, waka",
  "voice": "Te reo Māori macrons exact, haka/waiata only Māori-led/consultant, no imitation",
  "fusion": "Tāne Mahuta + Gaia (Greek) = Forest & Earth (consultation-gated)",
  "respect": "LIVING Māori culture: iwi/hapū consultation, tā moko sacred — never copy designs, atua dignified, macrons mandatory.",
  "sources": "Māori oral traditions (iwi-specific); Te Ara Encyclopedia; museum collections with iwi provenance"
 },
 {
  "id": "hawaiian",
  "name": "Hawaiian — Akua of Fire, Sea & Hula",
  "region": "Hawaiʻi",
  "family": "Polynesian (family)",
  "phase": 2,
  "cards": [
   {
    "slug": "hawaiian-hula-dancer-guardian",
    "name": "Hula Dancer Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship",
     "canonicalAppearance": "human dancer, dignified hula posture — consultant choreography reference; pāʻū skirt, lei consultant-checked",
     "bodyHeadLimbs": "human dancer, dignified hula posture — consultant choreography reference",
     "clothing": "pāʻū skirt, lei consultant-checked",
     "weapons": "ipu gourd, lei",
     "symbols": "ipu gourd, lei",
     "colours": "lehua red, green, natural fibres",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
     "mustNotChange": "Keep exactly: human dancer, dignified hula posture — consultant choreography reference; signature: ipu gourd, lei; palette: lehua red, green, natural fibres. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hawaiian-nene-guardian",
    "name": "Nēnē Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship",
     "canonicalAppearance": "Hawaiian goose, striped neck, lava fields; none",
     "bodyHeadLimbs": "Hawaiian goose, striped neck, lava fields",
     "clothing": "none",
     "weapons": "lava, ʻōhiʻa",
     "symbols": "lava, ʻōhiʻa",
     "colours": "grey-brown, black face, red lehua",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
     "mustNotChange": "Keep exactly: Hawaiian goose, striped neck, lava fields; signature: lava, ʻōhiʻa; palette: grey-brown, black face, red lehua. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hawaiian-hiiaka",
    "name": "Hiʻiaka",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship",
     "canonicalAppearance": "goddess, Pele's sister, hula/forest/healing aspect, youthful; garments consultant-checked, lei lehua",
     "bodyHeadLimbs": "goddess, Pele's sister, hula/forest/healing aspect, youthful",
     "clothing": "garments consultant-checked, lei lehua",
     "weapons": "hula, healing herbs, forest",
     "symbols": "hula, healing herbs, forest",
     "colours": "lehua red, green, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
     "mustNotChange": "Keep exactly: goddess, Pele's sister, hula/forest/healing aspect, youthful; signature: hula, healing herbs, forest; palette: lehua red, green, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hawaiian-lava-flow",
    "name": "Lava Flow",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship",
     "canonicalAppearance": "lava river to sea, steam, new land, no body; n/a",
     "bodyHeadLimbs": "lava river to sea, steam, new land, no body",
     "clothing": "n/a",
     "weapons": "lava, steam",
     "symbols": "lava, steam",
     "colours": "lava orange/black, steam white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
     "mustNotChange": "Keep exactly: lava river to sea, steam, new land, no body; signature: lava, steam; palette: lava orange/black, steam white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hawaiian-kane",
    "name": "Kāne",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship",
     "canonicalAppearance": "akua of creation/fresh water, dignified; garments consultant-checked",
     "bodyHeadLimbs": "akua of creation/fresh water, dignified",
     "clothing": "garments consultant-checked",
     "weapons": "fresh water, sunlight, taro",
     "symbols": "fresh water, sunlight, taro",
     "colours": "gold, green, water blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
     "mustNotChange": "Keep exactly: akua of creation/fresh water, dignified; signature: fresh water, sunlight, taro; palette: gold, green, water blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hawaiian-lei-niho-palaoa",
    "name": "Lei Niho Palaoa",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship",
     "canonicalAppearance": "whale-tooth pendant necklace, chiefly — taonga respect; n/a",
     "bodyHeadLimbs": "whale-tooth pendant necklace, chiefly — taonga respect",
     "clothing": "n/a",
     "weapons": "pendant, braided cord",
     "symbols": "pendant, braided cord",
     "colours": "ivory, dark cord",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
     "mustNotChange": "Keep exactly: whale-tooth pendant necklace, chiefly — taonga respect; signature: pendant, braided cord; palette: ivory, dark cord. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hawaiian-lono",
    "name": "Lono",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship",
     "canonicalAppearance": "akua of agriculture/rain/peace, Makahiki aspect; garments consultant-checked, white kapa variant",
     "bodyHeadLimbs": "akua of agriculture/rain/peace, Makahiki aspect",
     "clothing": "garments consultant-checked, white kapa variant",
     "weapons": "rain, taro, Makahiki standard motif consultant-checked",
     "symbols": "rain, taro, Makahiki standard motif consultant-checked",
     "colours": "white, green, rain blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
     "mustNotChange": "Keep exactly: akua of agriculture/rain/peace, Makahiki aspect; signature: rain, taro, Makahiki standard motif consultant-checked; palette: white, green, rain blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hawaiian-pele",
    "name": "Pele",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship",
     "canonicalAppearance": "goddess of volcano/fire, woman form with lava hair variant, dignified fury; red garments consultant-checked, lei",
     "bodyHeadLimbs": "goddess of volcano/fire, woman form with lava hair variant, dignified fury",
     "clothing": "red garments consultant-checked, lei",
     "weapons": "lava, fire, ʻōhiʻa lehua",
     "symbols": "lava, fire, ʻōhiʻa lehua",
     "colours": "lava red/black, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
     "mustNotChange": "Keep exactly: goddess of volcano/fire, woman form with lava hair variant, dignified fury; signature: lava, fire, ʻōhiʻa lehua; palette: lava red/black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Pele's Lava: ground burns enemies, heals fire units",
  "arena": "Kīlauea caldera, ʻōhiʻa lehua forest, ocean cliffs",
  "voice": "ʻŌlelo Hawaiʻi ʻokina/kahakō exact, hula/oli only Native Hawaiian consultant-led",
  "fusion": "Pele + Surtr (Norse) = Fire of Island & Ragnarök (consultation-gated)",
  "respect": "LIVING Native Hawaiian culture: akua dignified, hula sacred, no tiki caricature, land/aloha ʻāina respect, consultation required.",
  "sources": "Hawaiian moʻolelo; Kumulipo (consultant-mediated); Bishop Museum; Native Hawaiian scholarship"
 },
 {
  "id": "samoan-tongan",
  "name": "Samoan & Tongan — Tagaloa & Nafanua",
  "region": "Samoa / Tonga",
  "family": "Polynesian (family)",
  "phase": 3,
  "cards": [
   {
    "slug": "samoan-tongan-samoan-navigator",
    "name": "Samoan Navigator",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship",
     "canonicalAppearance": "human navigator, dignified, no copied peʻa; lavalava, woven mat variant consultant-checked",
     "bodyHeadLimbs": "human navigator, dignified, no copied peʻa",
     "clothing": "lavalava, woven mat variant consultant-checked",
     "weapons": "paddle, star path",
     "symbols": "paddle, star path",
     "colours": "woven tan, red/black checked",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
     "mustNotChange": "Keep exactly: human navigator, dignified, no copied peʻa; signature: paddle, star path; palette: woven tan, red/black checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "samoan-tongan-tongan-turtle-guardian",
    "name": "Tongan Turtle Guardian",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship",
     "canonicalAppearance": "sea turtle, reef guardian; none",
     "bodyHeadLimbs": "sea turtle, reef guardian",
     "clothing": "none",
     "weapons": "reef, ocean",
     "symbols": "reef, ocean",
     "colours": "turtle green/brown, reef blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
     "mustNotChange": "Keep exactly: sea turtle, reef guardian; signature: reef, ocean; palette: turtle green/brown, reef blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "samoan-tongan-mafuie",
    "name": "Mafuiʻe",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship",
     "canonicalAppearance": "earthquake/fire god in Samoan/Tongan traditions, underworld aspect; garments consultant-checked",
     "bodyHeadLimbs": "earthquake/fire god in Samoan/Tongan traditions, underworld aspect",
     "clothing": "garments consultant-checked",
     "weapons": "earthquake, fire",
     "symbols": "earthquake, fire",
     "colours": "earth brown, fire orange",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
     "mustNotChange": "Keep exactly: earthquake/fire god in Samoan/Tongan traditions, underworld aspect; signature: earthquake, fire; palette: earth brown, fire orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "samoan-tongan-tapa-blessing",
    "name": "Tapa Blessing",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship",
     "canonicalAppearance": "siapo/tapa cloth patterns unfolding — patterns consultant-checked, no copied sacred designs; n/a",
     "bodyHeadLimbs": "siapo/tapa cloth patterns unfolding — patterns consultant-checked, no copied sacred designs",
     "clothing": "n/a",
     "weapons": "tapa cloth",
     "symbols": "tapa cloth",
     "colours": "tapa tan, brown/black patterns checked",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
     "mustNotChange": "Keep exactly: siapo/tapa cloth patterns unfolding — patterns consultant-checked, no copied sacred designs; signature: tapa cloth; palette: tapa tan, brown/black patterns checked. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "samoan-tongan-hikuleo",
    "name": "Hikuleʻo",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship",
     "canonicalAppearance": "Tongan underworld/sea god aspect in traditions — verify variant; garments consultant-checked",
     "bodyHeadLimbs": "Tongan underworld/sea god aspect in traditions — verify variant",
     "clothing": "garments consultant-checked",
     "weapons": "sea, underworld gate",
     "symbols": "sea, underworld gate",
     "colours": "deep blue, black, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
     "mustNotChange": "Keep exactly: Tongan underworld/sea god aspect in traditions — verify variant; signature: sea, underworld gate; palette: deep blue, black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "samoan-tongan-ie-toga-fine-mat",
    "name": "ʻIe Toga Fine Mat",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship",
     "canonicalAppearance": "Samoan fine mat, chiefly treasure — taonga respect; n/a",
     "bodyHeadLimbs": "Samoan fine mat, chiefly treasure — taonga respect",
     "clothing": "n/a",
     "weapons": "woven mat",
     "symbols": "woven mat",
     "colours": "natural fibre, red feathers variant",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
     "mustNotChange": "Keep exactly: Samoan fine mat, chiefly treasure — taonga respect; signature: woven mat; palette: natural fibre, red feathers variant. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "samoan-tongan-nafanua",
    "name": "Nafanua",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship",
     "canonicalAppearance": "Samoan war goddess, female warrior, village protector; garments consultant-checked",
     "bodyHeadLimbs": "Samoan war goddess, female warrior, village protector",
     "clothing": "garments consultant-checked",
     "weapons": "war club, shield variant",
     "symbols": "war club, shield variant",
     "colours": "red, black, natural fibre",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
     "mustNotChange": "Keep exactly: Samoan war goddess, female warrior, village protector; signature: war club, shield variant; palette: red, black, natural fibre. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "samoan-tongan-tagaloa",
    "name": "Tagaloa",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship",
     "canonicalAppearance": "supreme creator in Samoan/Tongan traditions, sky aspect; garments consultant-checked",
     "bodyHeadLimbs": "supreme creator in Samoan/Tongan traditions, sky aspect",
     "clothing": "garments consultant-checked",
     "weapons": "creation, sky, islands",
     "symbols": "creation, sky, islands",
     "colours": "sky blue, gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
     "mustNotChange": "Keep exactly: supreme creator in Samoan/Tongan traditions, sky aspect; signature: creation, sky, islands; palette: sky blue, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Va Relationships: units protect adjacent allies",
  "arena": "Fale, reef, volcanic island, tapa cloth",
  "voice": "Samoan/Tongan languages distinguished, siva/lakalaka consultant-led, tattoo peʻa/malu sacred — never copy",
  "fusion": "Nafanua + Athena (Greek) = War Goddesses of Strategy",
  "respect": "LIVING Samoan/Tongan cultures: faʻa Samoa / anga fakatonga respect, chiefly titles correct, consultation required.",
  "sources": "Samoan/Tongan oral traditions; missionary records flagged; Pacific scholarship"
 },
 {
  "id": "papuan-melanesian",
  "name": "Papuan & Melanesian — Culture Heroes of Many Peoples",
  "region": "New Guinea / Solomon Islands / Vanuatu / Fiji",
  "family": "Melanesia",
  "phase": 4,
  "cards": [
   {
    "slug": "papuan-melanesian-sepik-river-guardian-people-specified-at-production",
    "name": "Sepik River Guardian — people specified at production",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship",
     "canonicalAppearance": "river spirit form specific to named Sepik people, consultant-set; garments consultant-set",
     "bodyHeadLimbs": "river spirit form specific to named Sepik people, consultant-set",
     "clothing": "garments consultant-set",
     "weapons": "river, crocodile motif if permitted",
     "symbols": "river, crocodile motif if permitted",
     "colours": "river brown/green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
     "mustNotChange": "Keep exactly: river spirit form specific to named Sepik people, consultant-set; signature: river, crocodile motif if permitted; palette: river brown/green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "papuan-melanesian-to-kabinana",
    "name": "To-Kabinana (Tolai, New Britain)",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship",
     "canonicalAppearance": "wise culture hero brother in Tolai tradition; garments Tolai-consultant-checked",
     "bodyHeadLimbs": "wise culture hero brother in Tolai tradition",
     "clothing": "garments Tolai-consultant-checked",
     "weapons": "creation, land fishing motif",
     "symbols": "creation, land fishing motif",
     "colours": "earth, sea blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
     "mustNotChange": "Keep exactly: wise culture hero brother in Tolai tradition; signature: creation, land fishing motif; palette: earth, sea blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "papuan-melanesian-to-karvuvu",
    "name": "To-Karvuvu (Tolai, New Britain)",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship",
     "canonicalAppearance": "foolish brother counterpart, comic but dignified; garments Tolai-consultant-checked",
     "bodyHeadLimbs": "foolish brother counterpart, comic but dignified",
     "clothing": "garments Tolai-consultant-checked",
     "weapons": "mistakes, volcano motif",
     "symbols": "mistakes, volcano motif",
     "colours": "earth, ash grey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
     "mustNotChange": "Keep exactly: foolish brother counterpart, comic but dignified; signature: mistakes, volcano motif; palette: earth, ash grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "papuan-melanesian-release-of-the-sea",
    "name": "Release of the Sea",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship",
     "canonicalAppearance": "sea bursting from waterhole, Baining tradition variant labelled, no body; n/a",
     "bodyHeadLimbs": "sea bursting from waterhole, Baining tradition variant labelled, no body",
     "clothing": "n/a",
     "weapons": "sea, tapa cloth motif",
     "symbols": "sea, tapa cloth motif",
     "colours": "sea blue, tapa tan",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
     "mustNotChange": "Keep exactly: sea bursting from waterhole, Baining tradition variant labelled, no body; signature: sea, tapa cloth motif; palette: sea blue, tapa tan. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "papuan-melanesian-qat",
    "name": "Qat (Banks Islands, Vanuatu)",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship",
     "canonicalAppearance": "culture hero, creator of people from dracaena wood in tradition, bringer of night; garments Banks-consultant-checked",
     "bodyHeadLimbs": "culture hero, creator of people from dracaena wood in tradition, bringer of night",
     "clothing": "garments Banks-consultant-checked",
     "weapons": "dracaena wood, night",
     "symbols": "dracaena wood, night",
     "colours": "wood brown, night blue, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
     "mustNotChange": "Keep exactly: culture hero, creator of people from dracaena wood in tradition, bringer of night; signature: dracaena wood, night; palette: wood brown, night blue, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "papuan-melanesian-kundu-drum-people-specified",
    "name": "Kundu Drum — people specified",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship",
     "canonicalAppearance": "hourglass drum, specific people's design only with permission; n/a",
     "bodyHeadLimbs": "hourglass drum, specific people's design only with permission",
     "clothing": "n/a",
     "weapons": "drum",
     "symbols": "drum",
     "colours": "wood, lizard skin variant",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
     "mustNotChange": "Keep exactly: hourglass drum, specific people's design only with permission; signature: drum; palette: wood, lizard skin variant. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "papuan-melanesian-kahausibware",
    "name": "Kahausibware (Mono-Alu, Solomon Islands)",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship",
     "canonicalAppearance": "creator goddess in Mono-Alu tradition — verify with consultants; garments consultant-checked",
     "bodyHeadLimbs": "creator goddess in Mono-Alu tradition — verify with consultants",
     "clothing": "garments consultant-checked",
     "weapons": "creation, sea",
     "symbols": "creation, sea",
     "colours": "sea blue, gold, white",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
     "mustNotChange": "Keep exactly: creator goddess in Mono-Alu tradition — verify with consultants; signature: creation, sea; palette: sea blue, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "papuan-melanesian-fumiripits-provisional",
    "name": "Fumiripits (Asmat) — PROVISIONAL",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "consultation-gated — DO NOT BUILD until permission/consultant sign-off recorded",
     "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship",
     "canonicalAppearance": "culture hero carver in Asmat tradition — Asmat consultation required, mbis carvings sacred; garments Asmat-consultant-checked",
     "bodyHeadLimbs": "culture hero carver in Asmat tradition — Asmat consultation required, mbis carvings sacred",
     "clothing": "garments Asmat-consultant-checked",
     "weapons": "carving, sago motif",
     "symbols": "carving, sago motif",
     "colours": "wood brown, sago green",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
     "mustNotChange": "Keep exactly: culture hero carver in Asmat tradition — Asmat consultation required, mbis carvings sacred; signature: carving, sago motif; palette: wood brown, sago green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Culture Hero Twins: wise twin buffs, foolish twin randomises",
  "arena": "Sepik river, highlands, reef islands — specific people per card",
  "voice": "Languages per people labelled; Tok Pisin/Bislama not as caricature; sacred masks/flutes restricted",
  "fusion": "Qat + Maui (Polynesian) = Culture Heroes of Banks Islands & Voyaging",
  "respect": "CRITICAL diversity: 800+ languages in PNG alone. Every card people-labelled, consultation required, sacred/secret society content excluded, art styles nation-specific — never generic 'tribal'.",
  "sources": "Melanesian oral traditions per people; ethnographies flagged; Pacific scholarship"
 },
 {
  "id": "sumerian",
  "name": "Sumerian — First Cities & Inanna",
  "region": "Sumer (southern Iraq)",
  "family": "Ancient Near East (family)",
  "phase": 2,
  "cards": [
   {
    "slug": "sumerian-uruk-spearman",
    "name": "Uruk Spearman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals",
     "canonicalAppearance": "human warrior, beard, helmet variant; kilt, cloak, armour variant",
     "bodyHeadLimbs": "human warrior, beard, helmet variant",
     "clothing": "kilt, cloak, armour variant",
     "weapons": "spear, shield",
     "symbols": "spear, shield",
     "colours": "bronze, white, lapis",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
     "mustNotChange": "Keep exactly: human warrior, beard, helmet variant; signature: spear, shield; palette: bronze, white, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sumerian-anzu-bird",
    "name": "Anzu Bird",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals",
     "canonicalAppearance": "lion-headed eagle, vast wings, storm aspect; none",
     "bodyHeadLimbs": "lion-headed eagle, vast wings, storm aspect",
     "clothing": "none",
     "weapons": "wings, Tablet of Destinies motif",
     "symbols": "wings, Tablet of Destinies motif",
     "colours": "gold, lion tawny, storm grey",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
     "mustNotChange": "Keep exactly: lion-headed eagle, vast wings, storm aspect; signature: wings, Tablet of Destinies motif; palette: gold, lion tawny, storm grey. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sumerian-enki",
    "name": "Enki",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals",
     "canonicalAppearance": "god of fresh water/wisdom, bearded, streams with fish from shoulders in art; flounced robe, horned crown",
     "bodyHeadLimbs": "god of fresh water/wisdom, bearded, streams with fish from shoulders in art",
     "clothing": "flounced robe, horned crown",
     "weapons": "water streams, goat-fish symbol",
     "symbols": "water streams, goat-fish symbol",
     "colours": "water blue, gold, lapis",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
     "mustNotChange": "Keep exactly: god of fresh water/wisdom, bearded, streams with fish from shoulders in art; signature: water streams, goat-fish symbol; palette: water blue, gold, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sumerian-descent-to-kur",
    "name": "Descent to Kur",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals",
     "canonicalAppearance": "gates of underworld opening, lapis light, no body; n/a",
     "bodyHeadLimbs": "gates of underworld opening, lapis light, no body",
     "clothing": "n/a",
     "weapons": "seven gates motif",
     "symbols": "seven gates motif",
     "colours": "dark earth, lapis",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
     "mustNotChange": "Keep exactly: gates of underworld opening, lapis light, no body; signature: seven gates motif; palette: dark earth, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sumerian-ereshkigal",
    "name": "Ereshkigal",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals",
     "canonicalAppearance": "queen of dead, regal, stern dignity; long robe, horned crown variant",
     "bodyHeadLimbs": "queen of dead, regal, stern dignity",
     "clothing": "long robe, horned crown variant",
     "weapons": "underworld throne, sceptre",
     "symbols": "underworld throne, sceptre",
     "colours": "black, lapis, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
     "mustNotChange": "Keep exactly: queen of dead, regal, stern dignity; signature: underworld throne, sceptre; palette: black, lapis, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sumerian-lyre-of-ur",
    "name": "Lyre of Ur",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals",
     "canonicalAppearance": "golden lyre with bull head, lapis beard inlay; n/a",
     "bodyHeadLimbs": "golden lyre with bull head, lapis beard inlay",
     "clothing": "n/a",
     "weapons": "lyre, bull head",
     "symbols": "lyre, bull head",
     "colours": "gold, lapis, shell",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
     "mustNotChange": "Keep exactly: golden lyre with bull head, lapis beard inlay; signature: lyre, bull head; palette: gold, lapis, shell. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sumerian-ninhursag",
    "name": "Ninhursag",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals",
     "canonicalAppearance": "mother goddess, mountain/earth aspect, omega symbol variant; flounced robe, horned crown",
     "bodyHeadLimbs": "mother goddess, mountain/earth aspect, omega symbol variant",
     "clothing": "flounced robe, horned crown",
     "weapons": "mountain, birth motif dignified",
     "symbols": "mountain, birth motif dignified",
     "colours": "earth, gold, green",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
     "mustNotChange": "Keep exactly: mother goddess, mountain/earth aspect, omega symbol variant; signature: mountain, birth motif dignified; palette: earth, gold, green. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "sumerian-inanna",
    "name": "Inanna",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals",
     "canonicalAppearance": "goddess of love/war, winged variant, weapons on back, lion companion; flounced dress, horned crown, jewellery",
     "bodyHeadLimbs": "goddess of love/war, winged variant, weapons on back, lion companion",
     "clothing": "flounced dress, horned crown, jewellery",
     "weapons": "bow, quiver, eight-pointed star, lion",
     "symbols": "bow, quiver, eight-pointed star, lion",
     "colours": "lapis, gold, red",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
     "mustNotChange": "Keep exactly: goddess of love/war, winged variant, weapons on back, lion companion; signature: bow, quiver, eight-pointed star, lion; palette: lapis, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Me Decrees: steal a divine power — copy a keyword",
  "arena": "Eridu/Uruk ziggurat, marsh reeds, lapis and gold",
  "voice": "Sumerian epithets checked, lyre (Ur lyre form), hymn cadence",
  "fusion": "Inanna + Ishtar as historical forms — one card only here, Akkadian set uses different aspect/name to avoid duplicate",
  "respect": "Family: earliest layer; Inanna here, Ishtar allocated to Akkadian set as later form — cross-reference, not duplicate summon.",
  "sources": "Sumerian hymns (ETCSL); Inanna's Descent; Standard of Ur; cylinder seals"
 },
 {
  "id": "akkadian-babylonian",
  "name": "Akkadian / Babylonian — Marduk & Ishtar",
  "region": "Babylon / Akkad (Iraq)",
  "family": "Ancient Near East (family)",
  "phase": 2,
  "cards": [
   {
    "slug": "akkadian-babylonian-babylonian-guard",
    "name": "Babylonian Guard",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns",
     "canonicalAppearance": "human guard, beard, pointed helmet variant; patterned robe (checked), armour",
     "bodyHeadLimbs": "human guard, beard, pointed helmet variant",
     "clothing": "patterned robe (checked), armour",
     "weapons": "spear, shield",
     "symbols": "spear, shield",
     "colours": "Ishtar Gate blue, gold, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
     "mustNotChange": "Keep exactly: human guard, beard, pointed helmet variant; signature: spear, shield; palette: Ishtar Gate blue, gold, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akkadian-babylonian-mushussu",
    "name": "Mušḫuššu",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns",
     "canonicalAppearance": "dragon of Marduk, serpent head/neck, lion forelegs, eagle hind talons, scorpion tail; none",
     "bodyHeadLimbs": "dragon of Marduk, serpent head/neck, lion forelegs, eagle hind talons, scorpion tail",
     "clothing": "none",
     "weapons": "dragon body, gate bricks",
     "symbols": "dragon body, gate bricks",
     "colours": "blue scales, gold, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
     "mustNotChange": "Keep exactly: dragon of Marduk, serpent head/neck, lion forelegs, eagle hind talons, scorpion tail; signature: dragon body, gate bricks; palette: blue scales, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akkadian-babylonian-shamash",
    "name": "Shamash",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns",
     "canonicalAppearance": "sun/justice god, bearded, rays from shoulders in art; flounced robe, horned crown",
     "bodyHeadLimbs": "sun/justice god, bearded, rays from shoulders in art",
     "clothing": "flounced robe, horned crown",
     "weapons": "saw-knife, sun disc, rays",
     "symbols": "saw-knife, sun disc, rays",
     "colours": "gold, white, lapis",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
     "mustNotChange": "Keep exactly: sun/justice god, bearded, rays from shoulders in art; signature: saw-knife, sun disc, rays; palette: gold, white, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akkadian-babylonian-creation-from-tiamat",
    "name": "Creation from Tiamat",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns",
     "canonicalAppearance": "chaos sea split into heaven/earth, stars set, no gore body; n/a",
     "bodyHeadLimbs": "chaos sea split into heaven/earth, stars set, no gore body",
     "clothing": "n/a",
     "weapons": "sea, stars, wind",
     "symbols": "sea, stars, wind",
     "colours": "chaos blue, star gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
     "mustNotChange": "Keep exactly: chaos sea split into heaven/earth, stars set, no gore body; signature: sea, stars, wind; palette: chaos blue, star gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akkadian-babylonian-tiamat",
    "name": "Tiamat",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns",
     "canonicalAppearance": "primordial sea mother, dragon/serpent form variant — sources vary, sheet flags; none",
     "bodyHeadLimbs": "primordial sea mother, dragon/serpent form variant — sources vary, sheet flags",
     "clothing": "none",
     "weapons": "sea, chaos monsters motif",
     "symbols": "sea, chaos monsters motif",
     "colours": "deep sea blue/green, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
     "mustNotChange": "Keep exactly: primordial sea mother, dragon/serpent form variant — sources vary, sheet flags; signature: sea, chaos monsters motif; palette: deep sea blue/green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akkadian-babylonian-code-stele",
    "name": "Code Stele",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns",
     "canonicalAppearance": "diorite stele with relief and cuneiform (real or omitted); n/a",
     "bodyHeadLimbs": "diorite stele with relief and cuneiform (real or omitted)",
     "clothing": "n/a",
     "weapons": "stele, sun disc relief",
     "symbols": "stele, sun disc relief",
     "colours": "black diorite, gold light",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
     "mustNotChange": "Keep exactly: diorite stele with relief and cuneiform (real or omitted); signature: stele, sun disc relief; palette: black diorite, gold light. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akkadian-babylonian-ishtar",
    "name": "Ishtar",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns",
     "canonicalAppearance": "Akkadian goddess of love/war, weapons, lion, star — distinct sheet from Sumerian Inanna; flounced dress, horned crown",
     "bodyHeadLimbs": "Akkadian goddess of love/war, weapons, lion, star — distinct sheet from Sumerian Inanna",
     "clothing": "flounced dress, horned crown",
     "weapons": "bow, quiver, eight-pointed star",
     "symbols": "bow, quiver, eight-pointed star",
     "colours": "lapis, gold, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
     "mustNotChange": "Keep exactly: Akkadian goddess of love/war, weapons, lion, star — distinct sheet from Sumerian Inanna; signature: bow, quiver, eight-pointed star; palette: lapis, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "akkadian-babylonian-marduk",
    "name": "Marduk",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns",
     "canonicalAppearance": "king of gods, bearded, four eyes/ears in hymn description variant flagged; royal robe, horned crown",
     "bodyHeadLimbs": "king of gods, bearded, four eyes/ears in hymn description variant flagged",
     "clothing": "royal robe, horned crown",
     "weapons": "bow, net, winds, Mušḫuššu companion",
     "symbols": "bow, net, winds, Mušḫuššu companion",
     "colours": "gold, lapis, storm blue",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
     "mustNotChange": "Keep exactly: king of gods, bearded, four eyes/ears in hymn description variant flagged; signature: bow, net, winds, Mušḫuššu companion; palette: gold, lapis, storm blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Enuma Elish Order: chaos units weaken, ordered units strengthen",
  "arena": "Ishtar Gate blue bricks, Babylon processional way, Euphrates",
  "voice": "Akkadian epithets checked, lyre and drum, creation epic cadence",
  "fusion": "Marduk + Zeus (Greek) = Chaos-Slayer Kings",
  "respect": "Family: Babylonian state set; Ishtar here as Akkadian form, Inanna in Sumerian set — linked, not duplicate.",
  "sources": "Enuma Elish; Code of Hammurabi stele; Ishtar Gate; Babylonian hymns"
 },
 {
  "id": "assyrian",
  "name": "Assyrian — Ashur & Empire of Nineveh",
  "region": "Assyria (northern Iraq)",
  "family": "Ancient Near East (family)",
  "phase": 3,
  "cards": [
   {
    "slug": "assyrian-assyrian-archer",
    "name": "Assyrian Archer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library",
     "canonicalAppearance": "human archer, beard, pointed helmet; scale armour, tunic",
     "bodyHeadLimbs": "human archer, beard, pointed helmet",
     "clothing": "scale armour, tunic",
     "weapons": "composite bow, shield-bearer pair variant",
     "symbols": "composite bow, shield-bearer pair variant",
     "colours": "iron, red, bronze",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
     "mustNotChange": "Keep exactly: human archer, beard, pointed helmet; signature: composite bow, shield-bearer pair variant; palette: iron, red, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "assyrian-lamassu",
    "name": "Lamassu",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library",
     "canonicalAppearance": "human head, bull/lion body, eagle wings, five legs in gate sculpture variant; horned crown, curled beard",
     "bodyHeadLimbs": "human head, bull/lion body, eagle wings, five legs in gate sculpture variant",
     "clothing": "horned crown, curled beard",
     "weapons": "wings, gate guardian stance",
     "symbols": "wings, gate guardian stance",
     "colours": "stone, lapis, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
     "mustNotChange": "Keep exactly: human head, bull/lion body, eagle wings, five legs in gate sculpture variant; signature: wings, gate guardian stance; palette: stone, lapis, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "assyrian-ninurta",
    "name": "Ninurta",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library",
     "canonicalAppearance": "warrior/agriculture god, bearded, lion-dragon slayer aspect; armour/robe, horned crown",
     "bodyHeadLimbs": "warrior/agriculture god, bearded, lion-dragon slayer aspect",
     "clothing": "armour/robe, horned crown",
     "weapons": "bow, mace, lion motif",
     "symbols": "bow, mace, lion motif",
     "colours": "iron, gold, lapis",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
     "mustNotChange": "Keep exactly: warrior/agriculture god, bearded, lion-dragon slayer aspect; signature: bow, mace, lion motif; palette: iron, gold, lapis. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "assyrian-siege-of-the-walls",
    "name": "Siege of the Walls",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library",
     "canonicalAppearance": "siege ramp and engines against city wall, no gore, no body; n/a",
     "bodyHeadLimbs": "siege ramp and engines against city wall, no gore, no body",
     "clothing": "n/a",
     "weapons": "siege engine, walls",
     "symbols": "siege engine, walls",
     "colours": "stone, bronze, dust",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
     "mustNotChange": "Keep exactly: siege ramp and engines against city wall, no gore, no body; signature: siege engine, walls; palette: stone, bronze, dust. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "assyrian-pazuzu",
    "name": "Pazuzu",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library",
     "canonicalAppearance": "demon of wind, lion/dog head, wings, scorpion tail in amulets — protective aspect noted; none",
     "bodyHeadLimbs": "demon of wind, lion/dog head, wings, scorpion tail in amulets — protective aspect noted",
     "clothing": "none",
     "weapons": "wings, amulet form",
     "symbols": "wings, amulet form",
     "colours": "bronze, black, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
     "mustNotChange": "Keep exactly: demon of wind, lion/dog head, wings, scorpion tail in amulets — protective aspect noted; signature: wings, amulet form; palette: bronze, black, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "assyrian-winged-disc-of-ashur",
    "name": "Winged Disc of Ashur",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library",
     "canonicalAppearance": "winged sun disc with archer figure variant; n/a",
     "bodyHeadLimbs": "winged sun disc with archer figure variant",
     "clothing": "n/a",
     "weapons": "winged disc",
     "symbols": "winged disc",
     "colours": "gold, lapis, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
     "mustNotChange": "Keep exactly: winged sun disc with archer figure variant; signature: winged disc; palette: gold, lapis, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "assyrian-ishtar-of-nineveh-aspect-card",
    "name": "Ishtar of Nineveh — aspect card",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library",
     "canonicalAppearance": "local aspect of Ishtar at Nineveh — cross-ref Akkadian Ishtar, not duplicate summon in same deck rules; flounced dress, weapons",
     "bodyHeadLimbs": "local aspect of Ishtar at Nineveh — cross-ref Akkadian Ishtar, not duplicate summon in same deck rules",
     "clothing": "flounced dress, weapons",
     "weapons": "bow, star, lion",
     "symbols": "bow, star, lion",
     "colours": "lapis, gold, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
     "mustNotChange": "Keep exactly: local aspect of Ishtar at Nineveh — cross-ref Akkadian Ishtar, not duplicate summon in same deck rules; signature: bow, star, lion; palette: lapis, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "assyrian-ashur",
    "name": "Ashur",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library",
     "canonicalAppearance": "national god, bearded archer in winged disc variant; royal robe, horned crown",
     "bodyHeadLimbs": "national god, bearded archer in winged disc variant",
     "clothing": "royal robe, horned crown",
     "weapons": "bow, winged disc, sceptre",
     "symbols": "bow, winged disc, sceptre",
     "colours": "gold, lapis, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
     "mustNotChange": "Keep exactly: national god, bearded archer in winged disc variant; signature: bow, winged disc, sceptre; palette: gold, lapis, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Siege Engine: structures/artifacts empower assault units",
  "arena": "Nineveh walls, lamassu gate, Tigris, relief panels",
  "voice": "Assyrian epithets checked, war drum and lyre, royal inscription formality",
  "fusion": "Ashur + Mars (Roman) = War Gods of Empire",
  "respect": "Family: imperial Assyrian set distinct from Babylonian; empire violence not glorified as gore.",
  "sources": "Assyrian royal inscriptions; Nineveh/Nimrud reliefs; Ashurbanipal library"
 },
 {
  "id": "hurrian",
  "name": "Hurrian — Kumarbi Cycle",
  "region": "Mitanni / northern Syria-Iraq",
  "family": "Ancient Near East (family)",
  "phase": 4,
  "cards": [
   {
    "slug": "hurrian-mitanni-charioteer",
    "name": "Mitanni Charioteer",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records",
     "canonicalAppearance": "human maryannu warrior in chariot; tunic, armour, cap variant",
     "bodyHeadLimbs": "human maryannu warrior in chariot",
     "clothing": "tunic, armour, cap variant",
     "weapons": "bow, spear, chariot",
     "symbols": "bow, spear, chariot",
     "colours": "bronze, red, leather",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
     "mustNotChange": "Keep exactly: human maryannu warrior in chariot; signature: bow, spear, chariot; palette: bronze, red, leather. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hurrian-ullikummi",
    "name": "Ullikummi",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records",
     "canonicalAppearance": "stone giant growing from sea on Upelluri's shoulder, immense; none stone body",
     "bodyHeadLimbs": "stone giant growing from sea on Upelluri's shoulder, immense",
     "clothing": "none stone body",
     "weapons": "stone body, sea, sky reach",
     "symbols": "stone body, sea, sky reach",
     "colours": "basalt grey, sea blue",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
     "mustNotChange": "Keep exactly: stone giant growing from sea on Upelluri's shoulder, immense; signature: stone body, sea, sky reach; palette: basalt grey, sea blue. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hurrian-shaushka",
    "name": "Shaushka",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records",
     "canonicalAppearance": "goddess of love/war, winged variant, sister of Teshub; flounced dress, horned crown, wings variant",
     "bodyHeadLimbs": "goddess of love/war, winged variant, sister of Teshub",
     "clothing": "flounced dress, horned crown, wings variant",
     "weapons": "weapons, lion variant",
     "symbols": "weapons, lion variant",
     "colours": "lapis, gold, red",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
     "mustNotChange": "Keep exactly: goddess of love/war, winged variant, sister of Teshub; signature: weapons, lion variant; palette: lapis, gold, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hurrian-song-of-emergence",
    "name": "Song of Emergence",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records",
     "canonicalAppearance": "kingship passing Alalu-Anu-Kumarbi, heavens shifting, no body — violent origin told non-graphically; n/a",
     "bodyHeadLimbs": "kingship passing Alalu-Anu-Kumarbi, heavens shifting, no body — violent origin told non-graphically",
     "clothing": "n/a",
     "weapons": "throne, heavens",
     "symbols": "throne, heavens",
     "colours": "sky blue, gold, storm",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
     "mustNotChange": "Keep exactly: kingship passing Alalu-Anu-Kumarbi, heavens shifting, no body — violent origin told non-graphically; signature: throne, heavens; palette: sky blue, gold, storm. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hurrian-upelluri",
    "name": "Upelluri",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records",
     "canonicalAppearance": "giant supporting heaven/earth on shoulder, Atlas-like; minimal garments",
     "bodyHeadLimbs": "giant supporting heaven/earth on shoulder, Atlas-like",
     "clothing": "minimal garments",
     "weapons": "world on shoulder",
     "symbols": "world on shoulder",
     "colours": "stone, earth, sky",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
     "mustNotChange": "Keep exactly: giant supporting heaven/earth on shoulder, Atlas-like; signature: world on shoulder; palette: stone, earth, sky. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hurrian-copper-cutting-tool",
    "name": "Copper Cutting Tool",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records",
     "canonicalAppearance": "ancient copper tool that cut heaven from earth in Ullikummi song; n/a",
     "bodyHeadLimbs": "ancient copper tool that cut heaven from earth in Ullikummi song",
     "clothing": "n/a",
     "weapons": "copper blade",
     "symbols": "copper blade",
     "colours": "copper, bronze",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
     "mustNotChange": "Keep exactly: ancient copper tool that cut heaven from earth in Ullikummi song; signature: copper blade; palette: copper, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hurrian-hebat",
    "name": "Hebat",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records",
     "canonicalAppearance": "queen of heaven, Teshub's consort, lion mount in reliefs; long robe, horned crown, jewellery",
     "bodyHeadLimbs": "queen of heaven, Teshub's consort, lion mount in reliefs",
     "clothing": "long robe, horned crown, jewellery",
     "weapons": "lion, sceptre",
     "symbols": "lion, sceptre",
     "colours": "gold, white, red",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
     "mustNotChange": "Keep exactly: queen of heaven, Teshub's consort, lion mount in reliefs; signature: lion, sceptre; palette: gold, white, red. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "hurrian-teshub",
    "name": "Teshub",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records",
     "canonicalAppearance": "storm king, bearded, bull chariot, mountain gods under feet in reliefs; short tunic, cloak, pointed cap variant",
     "bodyHeadLimbs": "storm king, bearded, bull chariot, mountain gods under feet in reliefs",
     "clothing": "short tunic, cloak, pointed cap variant",
     "weapons": "triple lightning, mace, bulls Sheri/Hurri",
     "symbols": "triple lightning, mace, bulls Sheri/Hurri",
     "colours": "storm blue, bronze, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
     "mustNotChange": "Keep exactly: storm king, bearded, bull chariot, mountain gods under feet in reliefs; signature: triple lightning, mace, bulls Sheri/Hurri; palette: storm blue, bronze, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Kingship in Heaven: throne changes — strongest unit swaps allegiance briefly",
  "arena": "Yazilikaya procession, mountain Kumme, storm clouds",
  "voice": "Hurrian names checked (fragmentary), lyre, succession-song cadence",
  "fusion": "Kumarbi + Kronos (Greek) = Deposed Sky Fathers (historical parallel noted)",
  "respect": "Family: Kumarbi cycle source layer; Teshub here, Tarhunna in Hittite set — linked forms, distinct cards.",
  "sources": "Kumarbi Cycle CTH 344/345 (Hittite versions of Hurrian songs); Yazilikaya; Mitanni records"
 },
 {
  "id": "ugaritic",
  "name": "Ugaritic — Baal Cycle of Ras Shamra",
  "region": "Ugarit (Syrian coast)",
  "family": "Ancient Near East (family)",
  "phase": 3,
  "cards": [
   {
    "slug": "ugaritic-ugaritic-spearman",
    "name": "Ugaritic Spearman",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets",
     "canonicalAppearance": "human warrior, beard, helmet variant; tunic, armour, cloak",
     "bodyHeadLimbs": "human warrior, beard, helmet variant",
     "clothing": "tunic, armour, cloak",
     "weapons": "spear, shield",
     "symbols": "spear, shield",
     "colours": "bronze, sea blue, white",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
     "mustNotChange": "Keep exactly: human warrior, beard, helmet variant; signature: spear, shield; palette: bronze, sea blue, white. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ugaritic-yam",
    "name": "Yam",
    "rarity": "Common",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets",
     "canonicalAppearance": "sea god/prince, serpentine sea form variant, Judge Nahar aspect; none / royal garments variant",
     "bodyHeadLimbs": "sea god/prince, serpentine sea form variant, Judge Nahar aspect",
     "clothing": "none / royal garments variant",
     "weapons": "sea, river, throne claim",
     "symbols": "sea, river, throne claim",
     "colours": "sea blue/green, foam, gold",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
     "mustNotChange": "Keep exactly: sea god/prince, serpentine sea form variant, Judge Nahar aspect; signature: sea, river, throne claim; palette: sea blue/green, foam, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ugaritic-kothar-wa-khasis",
    "name": "Kothar-wa-Khasis",
    "rarity": "Rare",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets",
     "canonicalAppearance": "craftsman god, smith, wise hands; smith garments, cap variant",
     "bodyHeadLimbs": "craftsman god, smith, wise hands",
     "clothing": "smith garments, cap variant",
     "weapons": "hammer, Driver/Chaser clubs he forged",
     "symbols": "hammer, Driver/Chaser clubs he forged",
     "colours": "bronze, forge orange",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
     "mustNotChange": "Keep exactly: craftsman god, smith, wise hands; signature: hammer, Driver/Chaser clubs he forged; palette: bronze, forge orange. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ugaritic-rain-of-baal",
    "name": "Rain of Baal",
    "rarity": "Rare",
    "type": "Spell",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets",
     "canonicalAppearance": "rain from Zaphon palace window, fields greening, no body; n/a",
     "bodyHeadLimbs": "rain from Zaphon palace window, fields greening, no body",
     "clothing": "n/a",
     "weapons": "rain, cedar palace",
     "symbols": "rain, cedar palace",
     "colours": "rain blue, cedar green, gold",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
     "mustNotChange": "Keep exactly: rain from Zaphon palace window, fields greening, no body; signature: rain, cedar palace; palette: rain blue, cedar green, gold. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ugaritic-mot",
    "name": "Mot",
    "rarity": "Epic",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets",
     "canonicalAppearance": "death god, vast throat/mouth aspect, drought — dignified, not horror gore; dark garments",
     "bodyHeadLimbs": "death god, vast throat/mouth aspect, drought — dignified, not horror gore",
     "clothing": "dark garments",
     "weapons": "throat, drought, underworld",
     "symbols": "throat, drought, underworld",
     "colours": "dry earth, black, bone",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
     "mustNotChange": "Keep exactly: death god, vast throat/mouth aspect, drought — dignified, not horror gore; signature: throat, drought, underworld; palette: dry earth, black, bone. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ugaritic-driver-chaser-clubs",
    "name": "Driver & Chaser Clubs",
    "rarity": "Epic",
    "type": "Artefact",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets",
     "canonicalAppearance": "pair of magic clubs forged by Kothar, eagle-leaping in tale; n/a",
     "bodyHeadLimbs": "pair of magic clubs forged by Kothar, eagle-leaping in tale",
     "clothing": "n/a",
     "weapons": "two clubs",
     "symbols": "two clubs",
     "colours": "bronze, gold, cedar",
     "variants": "Regional/period variants may exist — builder records chosen variant + source before modelling; do not mix variants.",
     "sacredLimits": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
     "mustNotChange": "Keep exactly: pair of magic clubs forged by Kothar, eagle-leaping in tale; signature: two clubs; palette: bronze, gold, cedar. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ugaritic-anat",
    "name": "Anat",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets",
     "canonicalAppearance": "warrior goddess, youthful, fierce, Baal's sister/ally; garments, weapons, jewellery variant",
     "bodyHeadLimbs": "warrior goddess, youthful, fierce, Baal's sister/ally",
     "clothing": "garments, weapons, jewellery variant",
     "weapons": "bow, spear, shield",
     "symbols": "bow, spear, shield",
     "colours": "red, gold, bronze",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
     "mustNotChange": "Keep exactly: warrior goddess, youthful, fierce, Baal's sister/ally; signature: bow, spear, shield; palette: red, gold, bronze. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   },
   {
    "slug": "ugaritic-baal-hadad",
    "name": "Baal Hadad",
    "rarity": "Legendary",
    "type": "Unit",
    "research": {
     "status": "sheet-seeded — builder MUST verify close-up against sources and complete sheet before modelling (Gun research rule)",
     "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets",
     "canonicalAppearance": "storm god, bearded, rider of clouds, palace on Zaphon; short tunic, cloak, horned helmet variant",
     "bodyHeadLimbs": "storm god, bearded, rider of clouds, palace on Zaphon",
     "clothing": "short tunic, cloak, horned helmet variant",
     "weapons": "lightning spear, club, bull horns motif",
     "symbols": "lightning spear, club, bull horns motif",
     "colours": "storm blue, gold, cedar",
     "variants": "Variant noted in form/clothing — builder picks ONE documented variant, records it, never mixes variants in one 2D/3D model.",
     "sacredLimits": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
     "mustNotChange": "Keep exactly: storm god, bearded, rider of clouds, palace on Zaphon; signature: lightning spear, club, bull horns motif; palette: storm blue, gold, cedar. 2D art and 3D model must match each other AND this sheet (same body/head/limbs, clothing, weapon, symbols, colours).",
     "qaGate": "Phase builder QA: close-up screenshots (front/side/face/weapon) side-by-side vs research sheet + source images; fail = remodel, not recolour-only. No build starts before sheet is verified."
    }
   }
  ],
  "heroPower": "Baal's Rain: after drought turn, rain surge empowers all",
  "arena": "Mount Zaphon palace, cedar, Mediterranean storm",
  "voice": "Ugaritic epithets checked, lyre, Baal Cycle poetic parallelism",
  "fusion": "Baal + Thor (Norse) = Storm Riders; Anat + Athena (Greek) = War Goddesses",
  "respect": "Family: Baal Cycle set distinct from Phoenician Canaanite set; El/Asherah here, Baal Hammon/Tanit in Canaanite set.",
  "sources": "Baal Cycle KTU 1.1-1.6; Aqhat/Kirta epics; Ras Shamra tablets"
 }
];
export function validateMythologyRegistry(list = MYTHOLOGIES) {
  const errors = [];
  const slugs = new Set();
  const rarities = ["Common", "Rare", "Epic", "Legendary"];
  if (!Array.isArray(list) || list.length === 0) errors.push("registry empty");
  for (const m of list || []) {
    for (const k of ["id","name","region","family","phase","cards","heroPower","arena","voice","fusion"])
      if (m[k] === undefined || m[k] === "") errors.push(`${m.id||"?"}: missing ${k}`);
    if (![1,2,3,4].includes(m.phase)) errors.push(`${m.id}: bad phase ${m.phase}`);
    if (!Array.isArray(m.cards) || m.cards.length !== 8) { errors.push(`${m.id}: cards != 8`); continue; }
    for (const r of rarities)
      if (m.cards.filter(c => c.rarity === r).length !== 2) errors.push(`${m.id}: rarity ${r} != 2`);
    if (!m.cards.some(c => c.type === "Spell")) errors.push(`${m.id}: no Spell`);
    if (!m.cards.some(c => c.type === "Artefact")) errors.push(`${m.id}: no Artefact`);
    for (const c of m.cards) {
      if (slugs.has(c.slug)) errors.push(`duplicate slug ${c.slug}`);
      slugs.add(c.slug);
      const rs = c.research || {};
      for (const k of ["status","sources","canonicalAppearance","bodyHeadLimbs","clothing","weapons","symbols","colours","variants","sacredLimits","mustNotChange","qaGate"])
        if (!rs[k]) errors.push(`${c.slug}: research.${k} missing`);
    }
  }
  return errors;
}
export const MYTHOLOGY_COUNT = MYTHOLOGIES.length;
export const ROSTER_CARD_COUNT = MYTHOLOGIES.reduce((n,m)=>n+m.cards.length,0);
export default MYTHOLOGIES;
