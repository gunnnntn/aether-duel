// AETHER DUEL — hud.js (Agent 4: UI/HUD + flat 2D hand cards)
// Requires hud.css. Plain script, repo convention: attaches to window.AD.
//
//   const hud = AD.createHUD(document.body, {
//     onCardClick: (index, card) => {},   // hand card clicked (select/play logic is caller's)
//     onEndTurn:   () => {},
//     onFusion:    () => {},
//     onHeroPower: () => {},
//     artPath: slug => 'assets/art/' + slug + '.jpg'   // optional override
//   });
//   hud.update(state, {
//     opponentName, opponentLine, arenaName,
//     selectedIndex,                 // -1 / null = none
//     playable,                      // bool[] or Set of indices; default: cost<=energy on your turn
//     fusionAvailable, fusionLabel,  // e.g. 'Ksatria Naga + Pemanah Api → Naga Aether'
//     fusionBanner,                  // optional {title, sub} centre-top banner; null hides
//     endTurnEnabled,                // default: state.turn === 0
//     heroPower: {name, cost, enabled} | null
//   });
//   hud.log('Naga Aether muncul di jalur Es.');  // newest first, keeps last 4
//   hud.setHand(cards, {energy, selectedIndex, playable}); // cards = slugs or card objects
//   hud.destroy();
//
// `state` is the engine shape (engine.js): {round, turn, sides:[player, opponent]}
// with side = {life, energy, maxEnergy, deck[], hand[slug], crystals[hp,hp,hp], faction}.
// Card data resolves via AD.DATA.bySlug (data.js) unless full card objects are passed.
// Hand cards are flat DOM cards facing the screen: art image + UI-typeset
// name/epithet/rarity/cost/ATK/HP/effect. Rarity = frame colour + corner
// shape + cost-gem shape + printed rarity label (never colour alone).
(function () {
'use strict';

var LANES = [
  { id: 'api', name: 'API' }, { id: 'es', name: 'ES' }, { id: 'badai', name: 'BADAI' }
];

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function resolveCard(c) {
  if (!c) return null;
  if (typeof c === 'object') return c;
  var data = (typeof window !== 'undefined' && window.AD && window.AD.DATA) || null;
  return (data && data.bySlug && data.bySlug[c]) || { slug: c, name: c, rarity: 'Common', type: 'Unit', cost: 0, atk: 0, hp: 0, effect: '' };
}

function createHUD(root, callbacks) {
  callbacks = callbacks || {};
  var artPath = callbacks.artPath || function (slug) { return 'assets/art/' + slug + '.jpg'; };

  var el = document.createElement('div');
  el.className = 'ad-hud';
  el.innerHTML =
    '<div class="ad-top">' +
      '<div class="ad-panel ad-title"><h1>AETHER DUEL</h1>' +
        '<div class="ad-round"></div><div class="ad-arena-name"></div></div>' +
      '<div class="ad-fusion-banner"><b></b><span></span></div>' +
      '<div class="ad-panel ad-opp"><div class="ad-opp-name"></div>' +
        '<div class="ad-opp-line"></div><div class="ad-opp-stats"></div>' +
        '<div class="ad-crystals ad-opp-crystals"></div></div>' +
    '</div>' +
    '<div class="ad-panel ad-log ad-empty"><ul></ul></div>' +
    '<div class="ad-bottom">' +
      '<div class="ad-panel ad-hero">' +
        '<div class="ad-hero-main"><span class="ad-hero-life"></span>' +
        '<span class="ad-hero-energy"></span></div>' +
        '<div class="ad-energy-pips"></div>' +
        '<div class="ad-hero-sub"></div>' +
        '<div class="ad-crystals ad-hero-crystals"></div>' +
        '<button type="button" class="ad-hero-power" style="display:none"></button>' +
      '</div>' +
      '<div class="ad-hand" role="listbox" aria-label="Kartu di tangan"></div>' +
      '<div class="ad-actions">' +
        '<button type="button" class="ad-fusion-btn" disabled>FUSION<small></small></button>' +
        '<button type="button" class="ad-end-btn">SELESAI GILIRAN ▸</button>' +
      '</div>' +
    '</div>';
  (root || document.body).appendChild(el);

  var q = function (sel) { return el.querySelector(sel); };
  var els = {
    round: q('.ad-round'), arenaName: q('.ad-arena-name'),
    banner: q('.ad-fusion-banner'), bannerTitle: q('.ad-fusion-banner b'),
    bannerSub: q('.ad-fusion-banner span'),
    oppName: q('.ad-opp-name'), oppLine: q('.ad-opp-line'), oppStats: q('.ad-opp-stats'),
    oppCrystals: q('.ad-opp-crystals'), heroCrystals: q('.ad-hero-crystals'),
    log: q('.ad-log'), logList: q('.ad-log ul'),
    heroLife: q('.ad-hero-life'), heroEnergy: q('.ad-hero-energy'),
    heroSub: q('.ad-hero-sub'), pips: q('.ad-energy-pips'),
    heroPower: q('.ad-hero-power'), hand: q('.ad-hand'),
    fusionBtn: q('.ad-fusion-btn'), fusionSub: q('.ad-fusion-btn small'),
    endBtn: q('.ad-end-btn')
  };

  var handKey = null, handCards = [], logLines = [];

  function crystalChips(container, crystals) {
    container.innerHTML = LANES.map(function (lane, i) {
      var hp = crystals && crystals[i] != null ? Math.max(0, crystals[i]) : 30;
      return '<div class="ad-crystal-chip ad-' + lane.id + (hp <= 0 ? ' ad-dead' : '') + '">' +
        '<small>' + lane.name + '</small>♥ ' + hp + '</div>';
    }).join('');
  }

  function cardHTML(card) {
    var rarity = String(card.rarity || 'Common').toLowerCase();
    var faction = String(card.faction || '').toLowerCase();
    var isUnit = (card.type === 'Unit' || card.type === 'Fusion');
    var sub = (card.epithet ? esc(card.epithet) + '<br>' : '') +
      esc([card.rarity, card.type].filter(Boolean).join(' · '));
    return '<img class="ad-card-art" alt="" draggable="false" src="' + esc(artPath(card.slug)) + '">' +
      '<span class="ad-card-head"><span class="ad-card-name">' + esc(card.name) + '</span>' +
      '<span class="ad-card-sub">' + sub + '</span></span>' +
      '<span class="ad-card-cost"><span>' + esc(card.cost) + '</span></span>' +
      '<span class="ad-card-effect">' + esc(card.effect || '') + '</span>' +
      (isUnit
        ? '<span class="ad-card-atk">' + esc(card.atk) + '<small>ATK</small></span>' +
          '<span class="ad-card-hp">' + esc(card.hp) + '<small>HP</small></span>'
        : '');
  }

  function setHand(cards, opts) {
    opts = opts || {};
    handCards = (cards || []).map(resolveCard).filter(Boolean);
    var key = handCards.map(function (c) { return c.slug; }).join('|');
    if (key !== handKey) { // rebuild DOM only when the hand itself changes
      handKey = key;
      els.hand.innerHTML = '';
      handCards.forEach(function (card, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'ad-card ad-rarity-' + String(card.rarity || 'Common').toLowerCase() +
          ' ad-faction-' + String(card.faction || '').toLowerCase() +
          ((card.type === 'Unit' || card.type === 'Fusion') ? '' : ' ad-spell');
        b.setAttribute('role', 'option');
        b.setAttribute('aria-label', card.name + ', biaya ' + card.cost +
          (card.atk != null && (card.type === 'Unit' || card.type === 'Fusion')
            ? ', serangan ' + card.atk + ', nyawa ' + card.hp : '') +
          (card.effect ? '. ' + card.effect : ''));
        b.innerHTML = cardHTML(card);
        b.addEventListener('click', function () {
          if (callbacks.onCardClick) callbacks.onCardClick(i, handCards[i]);
        });
        els.hand.appendChild(b);
      });
    }
    var playable = opts.playable;
    var isPlayable = function (i, card) {
      if (playable) return playable instanceof Set ? playable.has(i) : !!playable[i];
      return opts.energy == null ? true : card.cost <= opts.energy;
    };
    Array.prototype.forEach.call(els.hand.children, function (node, i) {
      var ok = isPlayable(i, handCards[i]);
      node.classList.toggle('ad-playable', ok && i !== opts.selectedIndex);
      node.classList.toggle('ad-unplayable', !ok);
      node.classList.toggle('ad-selected', i === opts.selectedIndex);
      node.setAttribute('aria-selected', i === opts.selectedIndex ? 'true' : 'false');
      node.disabled = !!opts.disabled;
    });
  }

  function update(state, opts) {
    opts = opts || {};
    state = state || {};
    var me = (state.sides && state.sides[0]) || {};
    var opp = (state.sides && state.sides[1]) || {};
    var myTurn = state.turn == null ? true : state.turn === 0;

    els.round.textContent = 'RONDE ' + (state.round || 1) + '  •  ' +
      (state.winner != null ? 'SELESAI' : myTurn ? 'GILIRANMU' : 'GILIRAN LAWAN');
    els.arenaName.textContent = opts.arenaName || '';
    els.arenaName.style.display = opts.arenaName ? '' : 'none';

    if (opts.fusionBanner) {
      els.bannerTitle.textContent = opts.fusionBanner.title || 'FUSION LEGENDARIS';
      els.bannerSub.textContent = opts.fusionBanner.sub || '';
      els.banner.classList.add('ad-show');
    } else {
      els.banner.classList.remove('ad-show');
    }

    els.oppName.textContent = opts.opponentName || 'Lawan';
    els.oppLine.textContent = opts.opponentLine || '';
    els.oppLine.style.display = opts.opponentLine ? '' : 'none';
    els.oppStats.innerHTML = '♥ <b>' + esc(opp.life != null ? opp.life : 20) + '</b>' +
      ' · Tangan ' + esc(opp.hand ? opp.hand.length : 0) +
      ' · Dek ' + esc(opp.deck ? opp.deck.length : 0) +
      (opp.faction ? ' · ' + esc(opp.faction) : '');
    crystalChips(els.oppCrystals, opp.crystals);

    els.heroLife.textContent = '♥ ' + (me.life != null ? me.life : 20);
    els.heroEnergy.textContent = '⚡ ' + (me.energy != null ? me.energy : 0) +
      '/' + (me.maxEnergy != null ? me.maxEnergy : 0);
    els.heroSub.textContent = 'Dek ' + (me.deck ? me.deck.length : 0) +
      (me.faction ? ' · ' + me.faction : '') +
      (me.artefact ? ' · Artefak aktif' : '');
    var pips = '';
    for (var i = 0; i < (me.maxEnergy || 0); i++) {
      pips += '<span class="ad-pip' + (i < (me.energy || 0) ? ' ad-on' : '') + '"></span>';
    }
    els.pips.innerHTML = pips;
    crystalChips(els.heroCrystals, me.crystals);

    if (opts.heroPower) {
      els.heroPower.style.display = '';
      els.heroPower.textContent = '✦ ' + opts.heroPower.name + ' (⚡' + opts.heroPower.cost + ')';
      els.heroPower.disabled = !opts.heroPower.enabled;
    } else {
      els.heroPower.style.display = 'none';
    }

    els.fusionBtn.disabled = !opts.fusionAvailable;
    els.fusionBtn.classList.toggle('ad-ready', !!opts.fusionAvailable);
    els.fusionSub.textContent = opts.fusionLabel || 'gabungkan 2 kartu segaris';
    els.endBtn.disabled = opts.endTurnEnabled != null ? !opts.endTurnEnabled : !myTurn;
    els.endBtn.textContent = myTurn ? 'SELESAI GILIRAN ▸' : 'GILIRAN LAWAN…';

    setHand(me.hand || [], {
      energy: me.energy,
      selectedIndex: opts.selectedIndex == null ? -1 : opts.selectedIndex,
      playable: opts.playable,
      disabled: !myTurn
    });
  }

  function log(msg) {
    if (!msg) return;
    logLines.unshift(String(msg));
    logLines = logLines.slice(0, 4);
    els.logList.innerHTML = logLines.map(function (l) {
      return '<li>' + esc(l) + '</li>';
    }).join('');
    els.log.classList.remove('ad-empty');
  }

  els.endBtn.addEventListener('click', function () {
    if (callbacks.onEndTurn) callbacks.onEndTurn();
  });
  els.fusionBtn.addEventListener('click', function () {
    if (callbacks.onFusion) callbacks.onFusion();
  });
  els.heroPower.addEventListener('click', function () {
    if (callbacks.onHeroPower) callbacks.onHeroPower();
  });

  return {
    root: el,
    update: update,
    setHand: setHand,
    log: log,
    clearLog: function () {
      logLines = []; els.logList.innerHTML = ''; els.log.classList.add('ad-empty');
    },
    destroy: function () { if (el.parentNode) el.parentNode.removeChild(el); }
  };
}

var api = { createHUD: createHUD };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else {
  var AD = (window.AD = window.AD || {});
  AD.createHUD = createHUD;
}
})();
