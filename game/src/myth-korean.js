// Aether Duel — Korean mythology expansion (8 cards).
// Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Units + 1 Spell + 1 Artefact.
// Plain script like data.js/myth-*.js: window.AD.MYTH_KOREAN in browser,
// module.exports under Node. Coordinator integration (no other file touched):
//   CARDS -> catalogue (cards.js field shape; art assets/art/<slug>.jpg,
//            cardArt assets/cards/<slug>.jpg — art NOT generated here,
//            2D spec in RESEARCH[id].art2d + docs/myth-korean.md)
//   FACTIONS/HERO_POWERS -> merge into FACTIONS; VOICES -> audio.js VOICES
//   ARENAS -> arenas.js palette shape + props/pillars notes
//   FUSIONS -> recipes into existing fusion pool (no new fusion card)
//   buildModel(id, THREE) -> living procedural 3D form matching art2d spec:
//            Group base y=0, faces +Z, userData {idle(t),parts,meta}.
// Balance: value=atk+hp*0.8+effectValue, budget=cost*2.1+0.6, ratio
// 0.90-1.10 for all 8 (validate() recomputes; table in docs).
// Research first (Gun): RESEARCH records canonical form per figure.
// Key corrections vs pop imagery: Dokkaebi is NOT a horned oni (horned
// tiger-skin ogre is a disputed colonial-textbook import) — tall bearded
// human-like trickster, paeraengi hat, smooth wooden bangmangi, blue
// dokkaebibul flame, born from worn household objects. Haechi/Haetae:
// lion-like scaled body, ONE forehead horn, neck bell, curly mane,
// dragon tail, judges right/wrong, wards fire. Gumiho: nine tails +
// yeou guseul fox bead in mouth (Korean-specific), modest hanbok form.
// Hwanin/Hwanung/Dangun: Samguk Yusa founding myth — Hwanin lord of
// heaven, son Hwanung descends Mt Taebaek under Sindansu with 3 heavenly
// seals (cheonbuin), bear Ungnyeo endures mugwort+garlic 21 days, their
// son Dangun Wanggeom founds Gojoseon. No canonical portrait of Hwanin
// exists; dignified elder sky-ruler is labelled artistic invention.
// Living shamanic/Buddhist reverence: no caricature, no sacred text or
// ritual scene baked into art, no sexualised Gumiho.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_KOREAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Korean: { name: 'Korea', god: 'Hwanin', color: '#3e7cb1',
    hero: { name: 'Meterai Hwanung', cost: 2,
      desc: 'Sembuhkan kristalmu terlemah 2 dan unitmu terlemah +1 ATK. Tanpa unit: tarik 1 kartu.' } }
};
var HERO_POWERS = { Korean: FACTIONS.Korean.hero };

var VOICES = {
  hwanin:  { f: 82,  t: 'sine',     timbre: 'vast calm sky bass, slow, distant bell overtone' },
  dangun:  { f: 110, t: 'triangle', timbre: 'young founder-king baritone, clear and warm' },
  sansin:  { f: 98,  t: 'triangle', timbre: 'elder mountain calm, pine-wind breath' },
  gumiho:  { f: 294, t: 'sine',     timbre: 'soft alluring alto, never shrill; bead chime' },
  dokkaebi:{ f: 147, t: 'square',   timbre: 'mischievous gruff tenor, ssireum laugh' },
  haechi:  { f: 87,  t: 'sawtooth', timbre: 'low judicial rumble, neck-bell ring on summon' },
  Korean:  { f: 165, t: 'triangle', timbre: 'mountain-clear, measured' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// New fx (spellUngnyeo, sansinBless, artCheonbuin, dangunFound,
// hwaninMandate) need engine hooks; nearest existing fallback in docs.
var RAW = [
  ['dokkaebi','Dokkaebi','Penipu dari Benda Tua','Korean','Common','Unit',2,2,3,0.4,
    'Tipu daya: pindah jalur sekali','moveOnce',['move'],'dokkaebi',0.36,
    'Sapu tua pun bisa bangun dan menantangmu gulat.'],
  ['haechi','Haechi','Hakim Bertanduk Satu','Korean','Common','Unit',2,1,4,0.6,
    'Sisik penjaga: -1 damage pertama','shield',['shield'],'haechi',0.44,
    'Ia tahu siapa yang berbohong sebelum kau selesai bicara.'],
  ['gumiho','Gumiho','Rubah Ekor Sembilan','Korean','Rare','Unit',3,2,4,1.4,
    'Manik rubah: hisap, sembuh sebesar damage','lifesteal',['lifesteal','heal'],'gumiho',0.40,
    'Sembilan ekor terlihat. Manik di mulutnya yang berbahaya.'],
  ['sumpah-ungnyeo','Sumpah Ungnyeo','Mugwort, Bawang, 21 Hari','Korean','Rare','Spell',3,0,0,6.6,
    'Sembuhkan kristal 3, unitmu terlemah +2 HP','spellUngnyeo',['heal','buff'],'spell-ungnyeo-cave',0.46,
    'Harimau menyerah. Beruang menunggu. Sejarah berubah.'],
  ['sansin','Sansin','Dewa Gunung','Korean','Epic','Unit',5,3,6,2.6,
    'Berkat gunung: sembuhkan kristal 2, unit segaris +1 HP','sansinBless',['heal','buff'],'sansin-tiger',0.36,
    'Setiap gunung ada penjaganya. Harimaunya yang menyampaikan.'],
  ['cheonbuin','Cheonbuin','Tiga Meterai Langit','Korean','Epic','Artefact',4,0,0,8.5,
    'Unit Korea +1 HP','artCheonbuin',['buff'],'artefact-cheonbuin',0.48,
    'Tiga meterai dari langit, satu mandat untuk turun ke bumi.'],
  ['dangun','Dangun Wanggeom','Pendiri Gojoseon','Korean','Legendary','Unit',8,5,8,4.6,
    'Dirikan negeri: unit segaris +1 ATK, sembuhkan kristal 2','dangunFound',['buff','heal'],'dangun',0.34,
    'Anak langit dan beruang yang sabar. Negeri pertama pun berdiri.'],
  ['hwanin','Hwanin','Penguasa Langit','Korean','Legendary','Unit',8,6,7,4.4,
    'Mandat langit: tarik 2 kartu, unit segaris +1 ATK','hwaninMandate',['draw','buff'],'hwanin',0.32,
    'Ia tidak turun. Ia mengizinkan langit menyentuh bumi.']
];

var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: r[3],
    rarity: r[4], type: r[5], cost: r[6], atk: r[7], hp: r[8],
    effectValue: r[9], effect: r[10], fx: r[11], keywords: r[12],
    model: r[13], artFocus: { x: 0.5, y: r[14] }, flavour: r[15],
    art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[4] === 'Legendary' };
});
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// Cross-mythology fusion recipes into existing pool (invented combos).
var FUSIONS = [
  { id: 'hydra-api', recipe: ['haechi', 'cerberus'], minCombinedCost: 9, energyCost: 1,
    note: 'Korean x Underworld: two gate-guardian beasts, judge + hound' },
  { id: 'titan-aether', recipe: ['dokkaebi', 'oni'], minCombinedCost: 8, energyCost: 1,
    note: 'Korean x Japanese: club tricksters fused (distinct in lore, merged only as game fusion)' },
  { id: 'naga-aether', recipe: ['gumiho', 'kitsune'], minCombinedCost: 6, energyCost: 1,
    note: 'Korean x Japanese: nine-tail + three-tail foxes, bead-lit aether dragon' }
];

var ARENAS = {
  taebaek: {
    id: 'taebaek', name: 'Puncak Taebaek & Sindansu', unlock: 'Menang melawan kubu Korea',
    sky: { low: [0.22,0.32,0.48], mid: [0.55,0.68,0.82], top: [0.92,0.90,0.78],
           sunDir: [-0.45,0.42,-0.79], sunCol: [1.0,0.92,0.72] },
    fog: { color: 0x5a708c, near: 42, far: 132 },
    hemi: [0xd8e8f8, 0x2c3a34, 1.05],
    sun: [0xfff0d0, 3.0, -22, 26, -26], fill: [0xa8c8e8, 0.5],
    stone: { h: 215, s: 10, l: 44 }, marble: '#54626e', rock: { h: 210, s: 12, l: 30 },
    trim: 0x2e6e5e, trimEmissive: 0x0a2e24, rune: '170,220,255',
    heart: 0x7fc8ff, heartEmissive: 0x2a7fd8, flame: 0x6fb8ff, flameLight: 0x8fc8ff,
    clouds: 0xeef2f8, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.06, lintel: true,
    props: ['great Sindansu sacred tree behind opponent crystals (gnarled trunk, layered pine-like canopy, no text/ribbons with writing)',
            'dancheong-painted pillar capitals: abstract red/green/blue bands, no readable characters',
            'stone altar platform + distant layered Taebaek ridges in fog',
            'small stone haechi statues flanking far rim, blue dokkaebibul wisps as ambient'],
    pillars: 'grey granite, dancheong abstract band capital, two-step plinths sunk into floor on rim following lanes, never in lane/before crystal; blue-flame braziers'
  }
};
var ARENA_LIST = [{ id: 'taebaek', name: ARENAS.taebaek.name, unlock: ARENAS.taebaek.unlock }];

// Research sheet + 2D art spec. art2d = painterly flat card panel brief
// (anti-AI-slop: one subject, correct anatomy/limbs, one light source,
// restrained glow, UI-typeset text only, inspect full + hand size).
var RESEARCH = {
 dokkaebi:{form:'Folk trickster born from worn household objects (broom, poker, pestle, sieve); challenges travellers to ssireum wrestling, rewards kind, punishes greedy; blue dokkaebibul flame heralds it',head:'tall bearded human-like head, paeraengi bamboo hat; NO horns (horned ogre = disputed oni import)',body:'tall sturdy humanoid in rustic hanbok',limbs:'two human arms/legs (one-leg variant in some tales; two-leg base for readability)',clothing:'tattered earth-tone hanbok, straw sandals',weapons:'smooth wooden bangmangi club (summons gold/food when struck), gamtu invisibility hat as variant not shown',symbols:'blue flame wisps, old broom at feet, night road',colours:'indigo night, hemp beige, blue flame',variants:'giant as village post, child, one-legged, pure blue fireball',limits:'mischievous not evil demon; no oni tiger-skin/spiked kanabo',mustNotChange:'no horns, wooden smooth club, hat, blue flame',
   art2d:'Night road, dokkaebi mid-ssireum stance grinning, bangmangi raised, blue flames curling, worn broom leaning nearby; warm lantern key light vs blue rim.'},
 haechi:{form:'Haetae/Haechi, justice beast of Joseon palaces + Saheonbu inspectorate; discerns right/wrong, rams guilty with horn, wards fire/disaster',head:'large lion-like head, bulging round eyes, tightly curled mane, ONE short forehead horn, blunt muzzle, small fangs',body:'muscular lion body covered in sharp scales, dragon-like tail with tuft',limbs:'four lion legs, clawed paws',clothing:'none; bell at neck',symbols:'neck bell (fire alarm), palace gate stone statue pose',colours:'stone grey-gold scales, dark mane, brass bell',variants:'Chinese xiezhi goat/ox form is ancestor, not Korean palace form; Seoul mascot is cute modern, not used',limits:'guardian/judge, dignified not cute mascot',mustNotChange:'one horn, scales, curly mane, bell, lion body',
   art2d:'Stone-gate guardian come alive, three-quarter prowl, horn lowered toward viewer-left, bell catching dawn light, palace roof silhouette behind.'},
 gumiho:{form:'Nine-tailed fox (gu-mi-ho), shape-shifts to woman, drains energy via yeou guseul bead passed mouth-to-mouth; fox sister + bead tales; early texts say old/white fox without tail count',head:'fox head in base form, alert ears, bead glowing in mouth; human form variant only as modest hanbok woman with fox ears/tails hint',body:'elegant fox body',limbs:'four fox legs, NINE full tails fanned (count them)',clothing:'none in fox form; white/pale hanbok in human variant',weapons:'fox bead, bewitchment',symbols:'glowing yeou guseul, moonlit pine forest, graveyard mist distant',colours:'white-silver fur, pale gold bead glow, indigo night',variants:'tragic heroine in modern drama; liver-eating horror in older tales (not shown)',limits:'modest, no sexualised seductress pin-up, no gore',mustNotChange:'exactly nine tails, bead in mouth, fox form primary',
   art2d:'White fox in profile turning to viewer, nine tails fanned like a screen, bead glowing between teeth, pine + full moon, restrained silver-gold palette.'},
 'sumpah-ungnyeo':{form:'Spell = Ungnyeo ordeal: bear + tiger pray to Hwanung, given mugwort bundle + 20 garlic, 100-day sunlight taboo; bear endures 21 days (three sevens) becomes woman, tiger fails',head:'none (spell); bear silhouette in cave mouth',body:'dark cave, shaft of dawn light',limbs:'none',clothing:'none',weapons:'none',symbols:'mugwort bundle, garlic bulbs, cave, first sunlight, tiger pawprints leaving',colours:'cave umber, mugwort grey-green, dawn gold',variants:'Jewang ungi version differs (no bear ordeal); Samguk Yusa used',limits:'endurance/patience, no mockery of founding myth',mustNotChange:'cave + mugwort + garlic + dawn, bear not tiger triumphant',
   art2d:'Cave interior, bear silhouette rising toward dawn shaft, mugwort+garlic in foreground still life, tiger tracks exiting frame right.'},
 sansin:{form:'Mountain god/spirit of a specific mountain, shrines at temples; elder white-bearded man with tiger messenger/companion',head:'elder man, long white beard + hair, serene',body:'seated robed elder on rock',limbs:'human arms, staff in hand; tiger seated beside',clothing:'flowing pale robe (artistic), no ritual regalia copied',weapons:'walking staff',symbols:'tiger, ancient pine, mountain peaks, waterfall mist',colours:'pine green, rock grey, white beard, tiger amber',variants:'female Sansin in some regions; Dangun later becomes mountain god',limits:'living reverence; dignified elder, no shamanic ritual scene',mustNotChange:'white beard + tiger beside + pine/mountain',
   art2d:'Seated elder on mossy rock under leaning pine, tiger lying at his side looking at viewer, layered misty ridges behind.'},
 cheonbuin:{form:'Artefact = three heavenly seals Hwanin gave Hwanung to rule earth (Samguk Yusa); form not described in text',head:'none (artefact)',body:'three seal stones/pendants on dark cloth/stand (artistic invention, labelled)',limbs:'none',clothing:'none',weapons:'none',symbols:'three seals, soft heaven light, Sindansu branch above',colours:'jade, bronze, ivory seals; deep indigo cloth',variants:'sometimes read as mirror/sword/bell regalia in later interpretation — not asserted as text',limits:'no fake readable hanja/hangul carved on seals; abstract grooves only',mustNotChange:'exactly three seals, no readable text',
   art2d:'Still life: three seals (jade/bronze/ivory) on indigo cloth, single heaven light shaft, pine branch shadow; abstract groove marks only.'},
 dangun:{form:'Dangun Wanggeom, son of Hwanung + Ungnyeo, legendary founder/first king of Gojoseon, capital Pyongyang in text; later mountain god; Gaecheonjeol commemorates founding',head:'young dignified king, dark hair in topknot (artistic; no canonical portrait)',body:'standing young ruler',limbs:'human arms, one raised toward Sindansu/city below',clothing:'deep blue + white early Korean royal robe (artistic, pre-Joseon simplicity, no Joseon crown copied)',weapons:'none drawn; sheathed bronze sword at belt optional',symbols:'Sindansu tree, mountain summit, first city walls distant, bear + tiger small at base',colours:'sky blue, white, bronze, pine green',variants:'2333 BCE date is later calculation, not in earliest text',limits:'national founding figure — dignified, no caricature, no modern flag',mustNotChange:'young founder-king + sacred tree + mountain, bear/tiger motif small',
   art2d:'Summit beneath Sindansu, Dangun standing looking over dawn valley/city, bear and tiger as small stone-like figures at tree base, cinematic scale.'},
 hwanin:{form:'Lord of Heaven, father of Hwanung; Samguk Yusa note identifies with Buddhist Sakra/Indra (Jeseok); grants descent + three seals',head:'elder sky ruler, white hair/beard (artistic invention, no canonical portrait)',body:'majestic seated/standing elder above clouds',limbs:'human arms, open palm granting mandate',clothing:'white + pale gold heavenly robe, no copied Buddhist iconography',weapons:'none',symbols:'cloud sea, three seal lights descending, Taebaek peak far below',colours:'white, pale gold, dawn blue',variants:'Haneullim/Cheonjiwang overlaps in folk/shamanic tradition — not merged here',limits:'supreme deity in living traditions; serene, never mocked, no throne-room caricature',mustNotChange:'elder in clouds + three descending lights + mountain below',
   art2d:'Vast cloud sea, Hwanin upper frame in white/gold, three small seal-lights descending toward tiny Taebaek peak; huge negative space, restrained glow.'}
};

var MODEL_SPECS = {
  dokkaebi:{plan:'humanoid',skin:0xd8a878,cloth:0x8a7a5e,hair:0x2a2018,beard:true,hat:'paeraengi',weapon:'bangmangi',flame:0x4a9aff,aura:0x6fb8ff},
  haechi:{plan:'haechi',body:0x9a8a6a,mane:0x5e4a34,scale:0xb8a878,bell:0xd9a83f,aura:0xffd890},
  gumiho:{plan:'fox9',fur:0xf2f0ea,accent:0xd8c8a8,bead:0xffd98a,aura:0xffe8b8},
  'sumpah-ungnyeo':{plan:'spell',kind:'cave',aura:0xffd98a},
  sansin:{plan:'humanoid',skin:0xe0b898,cloth:0xe8e4da,hair:0xf0f0ea,beard:true,weapon:'staff',tiger:true,aura:0xa8e8c8},
  cheonbuin:{plan:'artefact',kind:'seals',aura:0xffe8a8},
  dangun:{plan:'humanoid',skin:0xe0b898,cloth:0x2e5a8a,cloak:0xf0ead8,hair:0x1e1a18,topknot:true,aura:0x8fc8ff},
  hwanin:{plan:'humanoid',skin:0xe8c8a8,cloth:0xf6f0e2,cloak:0xd9b86a,hair:0xf4f4f0,beard:true,float:true,sealLights:true,aura:0xfff0c8}
};
var RARITY_SCALE = { Common:0.82, Rare:0.98, Epic:1.2, Legendary:1.48 };

function cardValue(c){return c.atk+c.hp*0.8+c.effectValue;}
function cardBudget(c){return c.cost*2.1+0.6;}
function balanceRatio(c){return cardValue(c)/cardBudget(c);}
function emergenceFor(card){
  if(card.rarity==='Legendary')return{scale:1.6,arrival:'cinematic',particles:'large',camera:'zoom-shake'};
  if(card.rarity==='Epic')return{scale:1.3,arrival:'dramatic',particles:'medium',camera:'push-in'};
  if(card.rarity==='Rare')return{scale:1.1,arrival:'clear',particles:'small',camera:'none'};
  return{scale:0.85,arrival:'simple',particles:'tiny',camera:'none'};
}
function validate(){
  var p=[],seen={},counts={Common:0,Rare:0,Epic:0,Legendary:0,Unit:0,Spell:0,Artefact:0};
  CARDS.forEach(function(c){
    if(seen[c.id])p.push('duplicate '+c.id); seen[c.id]=1;
    var r=balanceRatio(c);
    if(r<0.9||r>1.1)p.push(c.id+' ratio '+r.toFixed(3));
    if(!MODEL_SPECS[c.id])p.push(c.id+' missing model spec');
    if(!RESEARCH[c.id])p.push(c.id+' missing research');
    counts[c.rarity]++; counts[c.type]++;
  });
  if(counts.Common!==2||counts.Rare!==2||counts.Epic!==2||counts.Legendary!==2)p.push('rarity split wrong');
  if(counts.Unit!==6||counts.Spell!==1||counts.Artefact!==1)p.push('type split wrong');
  return p;
}

// ---- procedural 3D builders (ellipsoid/lathe/tube/segment, no boxes) ----
function buildModel(id, THREE){
  var card=byId[id], spec=MODEL_SPECS[id];
  if(!card||!spec)throw new Error('unknown Korean card '+id);
  var anim=[],parts={},meshes=0,root=new THREE.Group(); root.name='model-'+id;
  function mat(c,o){o=o||{};return new THREE.MeshStandardMaterial({color:c,
    roughness:o.rough!=null?o.rough:0.65,metalness:o.metal||0,
    emissive:o.emissive||0x000000,emissiveIntensity:o.ei||0,
    transparent:!!o.opacity,opacity:o.opacity||1,
    side:o.side?THREE.DoubleSide:THREE.FrontSide});}
  function add(p,geo,m,x,y,z,sx,sy,sz,rx,ry,rz){var q=new THREE.Mesh(geo,m);
    q.position.set(x||0,y||0,z||0);q.scale.set(sx!=null?sx:1,sy!=null?sy:1,sz!=null?sz:1);
    q.rotation.set(rx||0,ry||0,rz||0);q.castShadow=true;q.receiveShadow=true;
    p.add(q);meshes++;return q;}
  var SPH=new THREE.SphereGeometry(1,18,13),CYL=new THREE.CylinderGeometry(1,1,1,14),
      CONE=new THREE.ConeGeometry(1,1,14),TOR=new THREE.TorusGeometry(1,0.1,10,36);
  function ell(p,m,x,y,z,sx,sy,sz,rx,ry,rz){return add(p,SPH,m,x,y,z,sx,sy,sz,rx,ry,rz);}
  function seg(p,a,b,r1,r2,m){var va=new THREE.Vector3(a[0],a[1],a[2]),vb=new THREE.Vector3(b[0],b[1],b[2]);
    var d=vb.clone().sub(va),len=d.length();
    var q=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,len,10),m);
    q.position.copy(va).add(vb).multiplyScalar(0.5);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
    q.castShadow=true;p.add(q);meshes++;return q;}
  function tube(p,pts,r,m){var curve=new THREE.CatmullRomCurve3(pts.map(function(q){
      return new THREE.Vector3(q[0],q[1],q[2]);}));
    var q=new THREE.Mesh(new THREE.TubeGeometry(curve,28,r,9,false),m);
    q.castShadow=true;p.add(q);meshes++;return q;}
  function lathe(p,prof,m,x,y,z,sx,sy,sz){var g=new THREE.LatheGeometry(
      prof.map(function(q){return new THREE.Vector2(q[0],q[1]);}),26);
    return add(p,g,m,x,y,z,sx,sy,sz);}
  function grp(p,x,y,z){var g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g;}
  function eyes(p,y,z,dx,c){[-1,1].forEach(function(s){
    ell(p,mat(c||0x181410,{rough:0.3}),s*dx,y,z,0.035,0.045,0.03);});}
  function robe(p,cloth,cloak){ // lathe robe + torso + sash
    lathe(p,[[0.02,0],[0.42,0.02],[0.36,0.5],[0.24,0.95],[0.2,1.15]],mat(cloth,{rough:0.85}),0,0,0);
    ell(p,mat(cloth,{rough:0.85}),0,1.22,0,0.27,0.34,0.2);
    if(cloak)ell(p,mat(cloak,{rough:0.9}),0,1.05,-0.2,0.34,0.62,0.1,0.15,0,0);
    add(p,TOR,mat(0x8a6a3a,{rough:0.7}),0,1.02,0,0.24,0.24,0.24,Math.PI/2,0,0);}
  function headHuman(p,spec,y){
    var g=grp(p,0,y||1.68,0);
    ell(g,mat(spec.skin,{rough:0.6}),0,0,0,0.21,0.25,0.2);
    ell(g,mat(spec.hair,{rough:0.9}),0,0.13,-0.05,0.22,0.16,0.21); // hair cap
    if(spec.topknot)ell(g,mat(spec.hair),0,0.3,-0.02,0.09,0.1,0.09);
    if(spec.beard){ell(g,mat(spec.hair,{rough:0.95}),0,-0.24,0.1,0.16,0.3,0.12);
      anim.push(function(t){g.rotation.x=Math.sin(t*1.4)*0.04;});}
    eyes(g,0.02,0.19,0.08);
    ell(g,mat(spec.skin),0,-0.05,0.2,0.04,0.06,0.04); // nose
    parts.head=g; return g;}
  function arms(p,spec,raiseR){
    [-1,1].forEach(function(s){
      var up=(s>0&&raiseR);
      var sh=[s*0.28,1.38,0],el=up?[s*0.52,1.62,0.12]:[s*0.46,1.05,0.08],
          ha=up?[s*0.58,1.95,0.2]:[s*0.42,0.78,0.16];
      seg(p,sh,el,0.11,0.085,mat(spec.cloth,{rough:0.85})); // wide sleeve
      seg(p,el,ha,0.07,0.05,mat(spec.cloth,{rough:0.85}));
      ell(p,mat(spec.skin),ha[0],ha[1],ha[2],0.07,0.09,0.07);
      if(s>0)parts.handR=ha;});}
  function quadruped(p,bodyC,headFn,bulk){
    var g=grp(p,0,0,0),m=mat(bodyC,{rough:0.85});
    ell(g,m,0,0.72,0,0.42*bulk,0.4*bulk,0.72*bulk);
    ell(g,m,0,0.82,0.55*bulk,0.36*bulk,0.36*bulk,0.34*bulk); // chest
    [[-0.24,0.42],[0.24,0.42],[-0.24,-0.45],[0.24,-0.45]].forEach(function(l){
      seg(g,[l[0]*bulk,0.62,l[1]*bulk],[l[0]*bulk,0.08,l[1]*bulk],0.13*bulk,0.09*bulk,m);
      ell(g,m,l[0]*bulk,0.06,l[1]*bulk+0.06,0.11*bulk,0.07,0.15*bulk);});
    headFn(g); return g;}

  if(spec.plan==='humanoid'){
    var base=grp(root,0,spec.float?0.35:0,0);
    robe(base,spec.cloth,spec.cloak); arms(base,spec,id==='hwanin'||id==='dangun');
    var hd=headHuman(base,spec);
    if(spec.hat==='paeraengi'){ // wide bamboo hat, no horns
      add(hd,CONE,mat(0xc8b088,{rough:0.9}),0,0.24,0,0.42,0.2,0.42);
      add(hd,TOR,mat(0xa8905e),0,0.16,0,0.4,0.4,0.4,Math.PI/2,0,0);}
    if(spec.weapon==='bangmangi'){var h=parts.handR;
      seg(base,[h[0],h[1]-0.25,h[2]],[h[0]+0.12,h[1]+0.55,h[2]],0.045,0.085,mat(0x7a5a38,{rough:0.8}));
      ell(base,mat(0x8a6a42),h[0]+0.13,h[1]+0.6,h[2],0.11,0.16,0.11);}
    if(spec.weapon==='staff'){var h2=parts.handR;
      seg(base,[h2[0],0.05,h2[2]],[h2[0],1.85,h2[2]],0.04,0.03,mat(0x5e4630,{rough:0.9}));
      tube(base,[[h2[0],1.85,h2[2]],[h2[0]+0.14,2.0,h2[2]],[h2[0]+0.3,1.95,h2[2]]],0.025,mat(0x5e4630));}
    if(spec.flame)for(var i=0;i<5;i++){var a=i/5*Math.PI*2;
      var f=ell(root,mat(spec.flame,{emissive:spec.flame,ei:1.2,opacity:0.75}),
        Math.cos(a)*0.75,0.5+((i*37)%40)/60,Math.sin(a)*0.75,0.09,0.16,0.09);
      (function(f,a,i){anim.push(function(t){f.position.y=0.65+Math.sin(t*2.4+i*1.7)*0.18;
        f.position.x=Math.cos(a+t*0.5)*0.75;f.position.z=Math.sin(a+t*0.5)*0.75;});})(f,a,i);}
    if(spec.tiger){ // Sansin tiger companion, seated at side
      var tg=grp(root,0.78,0,0.25),tm=mat(0xd88a3c,{rough:0.85});
      ell(tg,tm,0,0.42,0,0.3,0.42,0.36); ell(tg,tm,0,0.95,0.12,0.26,0.24,0.24);
      [-1,1].forEach(function(s){add(tg,CONE,tm,s*0.16,1.18,0.05,0.09,0.14,0.09);
        seg(tg,[s*0.18,0.45,0.28],[s*0.18,0.06,0.34],0.09,0.07,tm);
        for(var k=0;k<3;k++)ell(tg,mat(0x2a2018),s*0.29,0.55+k*0.22,-0.05,0.03,0.09,0.14,0,0,s*0.4);});
      eyes(tg,0.98,0.34,0.1,0x2a1a08);
      ell(tg,mat(0xf0e0cc),0,0.82,0.3,0.14,0.1,0.08);
      tube(tg,[[0,0.25,-0.35],[0.35,0.12,-0.55],[0.55,0.3,-0.4]],0.05,tm);
      anim.push(function(t){tg.rotation.y=Math.sin(t*0.9)*0.12;}); parts.tiger=tg;}
    if(spec.sealLights)for(var j=0;j<3;j++){
      var sl=ell(root,mat(0xffe8a8,{emissive:0xffd98a,ei:1.6}),(j-1)*0.55,2.5-j*0.28,0.35,0.09,0.13,0.09);
      (function(sl,j){anim.push(function(t){sl.position.y=2.5-j*0.28+Math.sin(t*1.8+j)*0.09;});})(sl,j);}
    if(spec.float){ // cloud base
      for(var c2=0;c2<6;c2++)ell(root,mat(0xf4f6fa,{rough:1,opacity:0.92}),
        Math.cos(c2)*0.55,0.28,Math.sin(c2)*0.4,0.42,0.18,0.34);
      anim.push(function(t){base.position.y=0.35+Math.sin(t*1.2)*0.06;});}
  }
  else if(spec.plan==='haechi'){
    var g2=quadruped(root,spec.body,function(g){
      var hd2=grp(g,0,1.12,0.82);
      ell(hd2,mat(spec.body,{rough:0.8}),0,0,0,0.34,0.32,0.32);
      ell(hd2,mat(spec.scale,{rough:0.75}),0,-0.12,0.26,0.24,0.17,0.18); // blunt muzzle
      for(var i=0;i<14;i++){var a=i/14*Math.PI*2; // curly mane
        ell(hd2,mat(spec.mane,{rough:0.95}),Math.cos(a)*0.36,Math.sin(a)*0.34,-0.08,0.13,0.13,0.13);}
      add(hd2,CONE,mat(0xe8dcc0,{rough:0.5}),0,0.38,0.1,0.09,0.34,0.09,0.35,0,0); // ONE horn
      eyes(hd2,0.1,0.3,0.15); parts.head=hd2;
      [-1,1].forEach(function(s){add(hd2,CONE,mat(0xf4ecd8),s*0.13,-0.26,0.34,0.035,0.13,0.035,Math.PI,0,0);});
      var bell=ell(g,mat(spec.bell,{metal:0.7,rough:0.35,emissive:0x6a4a08,ei:0.4}),0,0.62,0.78,0.11,0.13,0.11);
      anim.push(function(t){bell.rotation.z=Math.sin(t*3.2)*0.25;}); parts.bell=bell;
    },1.15);
    for(var s2=0;s2<16;s2++){var aa=s2/16*Math.PI*2; // scale plates on flanks
      ell(g2,mat(spec.scale,{rough:0.6,metal:0.15}),Math.cos(aa)*0.46,0.72+Math.sin(aa)*0.3,-0.15+((s2*29)%50)/60-0.4,0.1,0.08,0.12);}
    tube(g2,[[0,0.85,-0.8],[0.2,1.15,-1.05],[0.05,1.45,-0.95]],0.07,mat(spec.mane)); // dragon tail
    ell(g2,mat(spec.mane),0.05,1.52,-0.95,0.13,0.18,0.13);
    anim.push(function(t){g2.rotation.y=Math.sin(t*0.8)*0.06;});
  }
  else if(spec.plan==='fox9'){
    var g3=quadruped(root,spec.fur,function(g){
      var hd3=grp(g,0,1.02,0.78);
      ell(hd3,mat(spec.fur,{rough:0.9}),0,0,0,0.24,0.22,0.24);
      add(hd3,CONE,mat(spec.fur,{rough:0.9}),0,-0.06,0.3,0.13,0.34,0.13,Math.PI/2.15,0,0); // snout
      [-1,1].forEach(function(s){add(hd3,CONE,mat(spec.fur),s*0.15,0.28,-0.02,0.09,0.26,0.06,0,0,s*-0.18);
        ell(hd3,mat(0xe8b8c8),s*0.15,0.27,0.02,0.045,0.15,0.03,0,0,s*-0.18);});
      eyes(hd3,0.06,0.21,0.1,0x3a2a4a);
      var bead=ell(hd3,mat(spec.bead,{emissive:0xffc860,ei:1.5,rough:0.25}),0,-0.16,0.42,0.09,0.09,0.09);
      anim.push(function(t){bead.scale.setScalar(1+Math.sin(t*2.6)*0.12);}); parts.bead=bead;
      parts.head=hd3;
    },0.88);
    for(var ti=0;ti<9;ti++){var ta=(ti-4)/4; // exactly nine tails
      var tail=tube(g3,[[ta*0.18,0.78,-0.62],[ta*0.75,1.15,-1.05],[ta*1.05,1.75-Math.abs(ta)*0.35,-0.85]],
        0.11-Math.abs(ta)*0.02,mat(ti%2?spec.accent:spec.fur,{rough:0.95}));
      (function(tail,ti){anim.push(function(t){tail.rotation.x=Math.sin(t*1.9+ti*0.7)*0.07;});})(tail,ti);}
    parts.tailCount=9;
  }
  else if(spec.plan==='spell'){ // Ungnyeo cave + dawn + mugwort/garlic
    lathe(root,[[0.02,0],[0.95,0.02],[0.9,0.5],[0.62,1.25],[0.3,1.7],[0.02,1.85]],
      mat(0x5e5248,{rough:0.95}),0,0,-0.25,1,1,0.8);
    ell(root,mat(0x181410,{rough:1}),0,0.72,0.42,0.42,0.62,0.22); // cave mouth
    ell(root,mat(0x3a2e26,{rough:0.95}),0,0.55,0.55,0.3,0.4,0.24); // bear silhouette
    ell(root,mat(0x3a2e26),0,1.02,0.58,0.2,0.18,0.18);
    [-1,1].forEach(function(s){ell(root,mat(0x3a2e26),s*0.15,1.2,0.55,0.08,0.08,0.06);});
    var shaft=add(root,CONE,mat(0xffe0a8,{emissive:0xffd98a,ei:0.9,opacity:0.32}),
      0.45,1.55,0.75,0.5,1.9,0.5,0.5,0,-0.35);
    anim.push(function(t){shaft.material.opacity=0.26+Math.sin(t*1.6)*0.08;});
    for(var mi=0;mi<7;mi++)seg(root,[-0.55,0.05,0.75],[-0.55+(mi-3)*0.09,0.5,0.75],0.025,0.012,mat(0x7a8a6a,{rough:0.9}));
    for(var gi=0;gi<5;gi++)ell(root,mat(0xf0ead8,{rough:0.7}),0.45+(gi%3)*0.16,0.1,0.8+Math.floor(gi/3)*0.16,0.09,0.12,0.09);
  }
  else if(spec.plan==='artefact'){ // three seals, abstract grooves only
    lathe(root,[[0.02,0],[0.72,0.02],[0.6,0.22],[0.42,0.34]],mat(0x2a3a5e,{rough:0.9}),0,0,0);
    var cols=[0x3e8a6a,0xb88a4a,0xf0ead8],names=['jade','bronze','ivory'];
    cols.forEach(function(c,i){var x=(i-1)*0.42,y=0.62+(i===1?0.22:0);
      var seal=lathe(root,[[0.02,0],[0.17,0.02],[0.15,0.24],[0.09,0.36],[0.02,0.42]],
        mat(c,{rough:0.4,metal:i===1?0.65:0.05,emissive:0x443308,ei:0.35}),x,y-0.2,0.05);
      add(root,TOR,mat(0x8a6a3a,{metal:0.5,rough:0.4}),x,y+0.02,0.05,0.15,0.15,0.15,Math.PI/2,0,0);
      (function(seal,i,y){anim.push(function(t){seal.position.y=y-0.2+Math.sin(t*1.7+i*2.1)*0.045;
        seal.rotation.y=t*0.35+i;});})(seal,i,y);
      parts['seal_'+names[i]]=seal;});
    parts.sealCount=3;
  }

  // aura ring + rarity scale + living idle
  var ring=add(root,TOR,mat(spec.aura,{emissive:spec.aura,ei:0.9,opacity:0.65}),
    0,0.06,0,0.78,0.78,0.78,Math.PI/2,0,0);
  anim.push(function(t){ring.rotation.z=t*0.6;});
  var sc=RARITY_SCALE[card.rarity]||1; root.scale.setScalar(sc);
  root.userData={parts:parts,
    meta:{id:id,plan:spec.plan,rarity:card.rarity,meshes:meshes,
          emergence:emergenceFor(card),research:RESEARCH[id].mustNotChange},
    idle:function(t){root.position.y=Math.sin(t*1.8)*0.035;
      anim.forEach(function(f){f(t);});}};
  return root;
}
function registerModels(registry){
  CARDS.forEach(function(c){registry[c.id]=function(THREE){return buildModel(c.id,THREE);};});
  return registry;
}

return { FACTIONS:FACTIONS, HERO_POWERS:HERO_POWERS, VOICES:VOICES,
  CARDS:CARDS, byId:byId, FUSIONS:FUSIONS, ARENAS:ARENAS, ARENA_LIST:ARENA_LIST,
  RESEARCH:RESEARCH, MODEL_SPECS:MODEL_SPECS,
  cardValue:cardValue, cardBudget:cardBudget, balanceRatio:balanceRatio,
  emergenceFor:emergenceFor, validate:validate,
  buildModel:buildModel, registerModels:registerModels };
});
