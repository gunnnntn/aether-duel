# Aether Duel — Samoan/Tongan expansion

Module: `game/src/myth-samoan-tongan.js` (`window.AD.MYTH_ST` / Node
`module.exports`, same contract as `myth-norse-egypt-japan.js`). Coordinator
wires it in; no existing file was modified. Art paths follow convention
(`assets/art/<id>.jpg`, `assets/cards/<id>.jpg`) — **art not yet generated**;
`MODEL_SPECS[id].art2d` is the prompt-ready 2D spec and `buildModel(id, THREE)`
is the matching procedural 3D (ellipsoid/lathe-style/tube/cone, no boxes,
base y=0, faces +Z, `userData.idle/parts/meta`).

## Roster (8: Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Unit + 1 Spell + 1 Artefact)

| id | Card | Rarity/Type | Cost ATK/HP | Effect (fx) | Ratio |
|---|---|---|---|---|---|
| tautai-vaa | Tautai Va'a | Common Unit | 2 · 1/4 | draw 1 (`drawOnPlay`) | 1.000 |
| toa-pantai | Toa Pantai | Common Unit | 2 · 2/3 | shield (`shield`) | 1.042 |
| sina | Sina | Rare Unit | 3 · 2/4 | heal crystal 2 (`healCrystal`) | 0.957 |
| gerbang-pulotu | Gerbang Pulotu | Rare **Spell** | 4 · – | revive cheap (`reviveCheap`) | 0.911 |
| nafanua | Nafanua | Epic Unit | 6 · 5/6 | lane +1 ATK (`laneAura`) | 0.939 |
| nifo-oti | Nifo'oti | Epic **Artefact** | 4 · – | faction +1 ATK (`artNifoOti`*) | 0.944 |
| tagaloa | Tagaloa | Legendary Unit | 8 · 6/7 | 2 dmg all lanes (`tagaloaCreate`*) | 0.931 |
| maui-kisikisi | Maui Kisikisi | Legendary Unit | 7 · 5/6 | double attack once (`doubleOnce`) | 0.915 |

Balance: `value = atk + hp×0.8 + effectValue`, `budget = cost×2.1 + 0.6`.
All ratios 0.911–1.042, inside 0.90–1.10; `validate()` returns `[]`
(verified in Node). Commons at top of band, legendaries/spell lower,
matching catalogue convention. \*New fx keys need engine support; nearest
existing fallbacks: `artNifoOti`→`artTrisula`, `tagaloaCreate`→`poseidonWave`.

Hero power (cost 2): **Arus Pulotu** — move an enemy unit to an adjacent
lane; if none, heal weakest crystal 3 (benchmarked vs Polynesian
Arus Tangaroa / Poseidon wave; no strictly-better swing).
Arena: **Laguna Karang & Fale** (palette fields match `arenas.js`; plain
basalt pillars on existing rim, fale + double-hull canoe silhouettes, no
copied carving/cloth motifs). Voices: Tagaloa 98 Hz sine, Maui Kisikisi
185 Hz triangle, Nafanua 196 Hz, Sina 262 Hz, faction 155 Hz.
Fusion recipes (into existing pool, roster stays 8): Leviathan Es =
Sina + Hippocampus; Naga Aether = Maui Kisikisi + Pegasus (+1 energy each).

## Research first — canonical forms & respectful limits

Samoan and Tongan cultures are **living**; most people today are Christian
and these figures are ancestral heritage, not costume. There are **no
canonical portraits** of Tagaloa, Nafanua, Sina or Maui — every human form
here is a dignified generic interpretation, and the module's `RESEARCH`
sheet separates tradition from artistry per card. Hard limits applied:
**no pe'a/malu or any tattoo pattern** (earned/sacred, never decoration),
**no copied siapo/ngatu motifs** (plain cloth only), no kava ceremony, no
chiefly titles/regalia, no sexualised forms, no Disney Maui likeness.

- **Tagaloa** (Samoa): supreme creator who made the islands and people;
  cognate of Tongan Tangaloa (sky) and Māori Tangaroa, but the Samoan role
  is creator — hence a distinct card from the Polynesian Tangaroa, shown
  weaponless with open hands over a rising island. Creation accounts vary.
- **Nafanua** (Samoa): war goddess, daughter of Saveasi'uleo of Pulotu and
  Tilafaiga, associated with Falealupo (west Savai'i, entrance to Pulotu);
  she ended Savai'i's wars — **peace-bringer framing is mandatory**, club
  lowered, never pin-up or monster.
- **Sina ma le Tuna** (Samoa): origin of the first coconut; the eel
  (*tuna*) Tui Fiti dies, his planted head grows into the coconut with
  face-like marks. Depicted modestly with coconut + sapling at a pool;
  **no bathing scene, no romanticising the pursuit**.
- **Gerbang Pulotu** (spell): Pulotu is the spirit world — Samoan entrance
  at Falealupo; Tongan Pulotu is ruled by Hikule'o and reached by sea.
  Empty sunset sea-road, no ghost/monster figures, neither ruler depicted
  (Hikule'o omitted from roster only because the 8 slots must include
  spell + artefact; he is the first candidate for a future wave).
- **Maui Kisikisi** (Tonga): youngest Tongan Maui generation — fished up
  the Tongan islands with a magic hook obtained from Tongafusifonua of
  Manuka, brought fire from the underworld and hid sparks in trees.
  Genealogy varies by telling (brothers vs father–son); the Tongan hook
  has no proper name in sources, so it is a plain large hook, **not** the
  Māori jawbone hook. Distinct id from the Polynesian generic `maui`.
- **Nifo'oti** (artefact): uniquely Samoan; common form is a wooden club
  with long teeth along one side and a curved hook (*lave*) at the other
  tip (Te Papa; Auckland Museum pieces in toa ironwood). Honest limit: it
  is a **post-contact development** (steel billhook forms also exist), not
  an ancient mythic weapon — labelled as such; generic form only, no
  copied *mamanu* motifs (real pieces carry cultural permissions).
- **Tautai Va'a / Toa Pantai** (commons): invented individuals in generic
  roles (voyaging navigator on double-hull *alia/kalia*-type canoe with
  plain triangular sail; reef-guard warrior with plain hardwood club).
  Navigation is a living revival tradition — role only, no named ancestor.

## Sources

- Samoan mythology overview (Tagaloa creator; Nafanua, Falealupo, Pulotu,
  Saveasi'uleo): https://en.wikipedia.org/wiki/Samoan_mythology
- Saveasi'uleo / Pulotu entrance: https://en.wikipedia.org/wiki/Saveasi%CA%BBuleo
- Turner, *Samoa, a Hundred Years Ago and Long Before* (1884), Nafanua
  account: https://www.ancientwisdomatlas.com/read/samoan-project-gutenberg-samoa-a-hundred-years-ago-turner/
- Tongan narrative / tala-ē-fonua (Hikule'o–Pulotu, Tangaloa sky, Maui
  islands): https://en.wikipedia.org/wiki/Tongan_narrative
- Maui in Tonga (Kisikisi fire, island-fishing, generations):
  https://en.wikipedia.org/wiki/Maui_(mythology)
- Sina and Her Eel, National Park of American Samoa:
  http://www.nps.gov/npsa/historyculture/sinatuna.htm
- Nifo'oti, Te Papa: https://collections.tepapa.govt.nz/object/169917
- Nifo'oti, Auckland Museum: https://www.aucklandmuseum.com/collection/object/598787
- Nifo'oti, Pitt Rivers Museum:
  https://web.prm.ox.ac.uk/weapons/index.php/tour-by-region/oceania/oceania/arms-and-armour-oceania-201/index.html

Secondary/tertiary sources only — no Samoan/Tongan cultural consultant
review; recommend one before public release, especially for Nafanua,
Tagaloa and any future Hikule'o card.
